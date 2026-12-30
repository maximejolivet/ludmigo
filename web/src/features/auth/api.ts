// Appels à l'API d'authentification (/api/auth/*) et gestion de la session dans le navigateur
// Calls to the authentication API (/api/auth/*) and session handling in the browser
import type { PasswordResetConfirm, PasswordResetRequest } from '@ludmigo/shared';

export const API_URL = import.meta.env.VITE_API_URL ?? '/api';

const TOKEN_KEY = 'ludmigo_token';
const REFRESH_KEY = 'ludmigo_refresh_token';

// Erreur de validation renvoyée par l'API (422) : champ et message
// Validation error returned by the API (422): field and message
export interface Violation {
  propertyPath: string;
  message: string;
}

export class AuthError extends Error {
  constructor(
    readonly status: number,
    readonly violations: Violation[] = [],
  ) {
    super(`HTTP ${status}`);
  }
}

async function post<T>(path: string, body: unknown): Promise<T | null> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const data = response.status === 204 ? null : await response.json().catch(() => null);
    throw new AuthError(response.status, (data as { violations?: Violation[] } | null)?.violations ?? []);
  }
  return response.status === 204 ? null : ((await response.json()) as T);
}

export interface RegisterInput {
  email: string;
  password: string;
  pseudo: string;
  acceptTerms: boolean;
  acceptAge: boolean;
  acceptNewsletter: boolean;
}

export const register = (input: RegisterInput) => post('/auth/register', input);

// Connexion, étape 1 : mot de passe valide, un code est envoyé par email (202). Aucun jeton encore.
// Sign-in, step 1: valid password, a code is emailed (202). No token yet.
export const signIn = (email: string, password: string) => post<{ status: string }>('/auth/login', { email, password });

// Connexion, étape 2 : le code valide ouvre la session, le JWT et le refresh token sont gardés dans le navigateur
// Sign-in, step 2: a valid code opens the session, the JWT and refresh token are kept in the browser
export async function verifyCode(email: string, code: string): Promise<void> {
  const tokens = await post<{ token: string; refresh_token: string }>('/auth/code/verify', { email, code });
  if (tokens) {
    window.localStorage.setItem(TOKEN_KEY, tokens.token);
    window.localStorage.setItem(REFRESH_KEY, tokens.refresh_token);
  }
}

export const isSignedIn = (): boolean => window.localStorage.getItem(TOKEN_KEY) !== null;

export function signOut(): void {
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_KEY);
}

// Réponse neutre : l'API ne dit jamais si le compte existe
// Neutral answer: the API never says whether the account exists
export const requestPasswordReset = (input: PasswordResetRequest) =>
  post<{ message: string }>('/auth/password/request', input);

export const resetPassword = (input: PasswordResetConfirm) => post('/auth/password/reset', input);

// Appel authentifié : ajoute le JWT. Sur 401, tente un renouvellement avec le refresh token, une fois.
// Authenticated call: adds the JWT. On 401, retries once after renewing with the refresh token.
async function authorized(path: string, init: { method: string; body?: unknown }): Promise<Response> {
  const send = () =>
    fetch(`${API_URL}${path}`, {
      method: init.method,
      headers: {
        ...(init.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        Authorization: `Bearer ${window.localStorage.getItem(TOKEN_KEY) ?? ''}`,
      },
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    });

  let response = await send();
  if (response.status === 401 && (await renewToken())) {
    response = await send();
  }
  if (response.status === 401) {
    signOut();
    throw new AuthError(401);
  }
  return response;
}

// Renouvelle le JWT avec le refresh token ; false si la session n'est plus valable
// Renews the JWT with the refresh token; false if the session is no longer valid
async function renewToken(): Promise<boolean> {
  const refresh = window.localStorage.getItem(REFRESH_KEY);
  if (!refresh) return false;
  const response = await fetch(`${API_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: refresh }),
  });
  if (!response.ok) return false;
  const data = (await response.json()) as { token: string };
  window.localStorage.setItem(TOKEN_KEY, data.token);
  return true;
}

// Ce que l'API renvoie pour le profil / What the API returns for the profile
export interface Profile {
  id: string;
  email: string;
  pseudo: string;
  city: string | null;
  createdAt: string;
}

export async function getProfile(): Promise<Profile> {
  const response = await authorized('/me', { method: 'GET' });
  if (!response.ok) throw new AuthError(response.status);
  return (await response.json()) as Profile;
}

export async function updateProfile(input: { pseudo?: string; city?: string }): Promise<Profile> {
  const response = await authorized('/me', { method: 'PATCH', body: input });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { violations?: Violation[] } | null;
    throw new AuthError(response.status, data?.violations ?? []);
  }
  return (await response.json()) as Profile;
}

// Changement de mot de passe : toutes les sessions sont révoquées, il faut se reconnecter
// Password change: all sessions are revoked, the user must sign in again
export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  const response = await authorized('/me/password', { method: 'POST', body: { currentPassword, newPassword } });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { violations?: Violation[] } | null;
    throw new AuthError(response.status, data?.violations ?? []);
  }
  signOut();
}

// Suppression du compte (anonymisation) : le mot de passe est redemandé
// Account deletion (anonymisation): the password is asked again
export async function deleteAccount(password: string): Promise<void> {
  const response = await authorized('/me', { method: 'DELETE', body: { password } });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { violations?: Violation[] } | null;
    throw new AuthError(response.status, data?.violations ?? []);
  }
  signOut();
}

// Export RGPD : renvoie le JSON tel quel, pour le télécharger
// GDPR export: returns the JSON as is, to download it
export async function exportData(): Promise<string> {
  const response = await authorized('/me/export', { method: 'GET' });
  if (!response.ok) throw new AuthError(response.status);
  return response.text();
}

// Déconnexion : révoque le refresh token côté serveur, puis efface la session locale.
// L'échec réseau n'empêche pas la déconnexion locale.
// Sign-out: revokes the refresh token on the server, then clears the local session.
// A network failure does not prevent the local sign-out.
export async function endSession(): Promise<void> {
  const refresh = window.localStorage.getItem(REFRESH_KEY);
  if (refresh) {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: refresh }),
    }).catch(() => undefined);
  }
  signOut();
}
