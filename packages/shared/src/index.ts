// Code partagé entre web et mobile (types, client API, validation)
// Code shared between web and mobile (types, API client, validation)
export const APP_NAME = 'Ludmigo';

// Compte utilisateur vu par l'administration, sans mot de passe (api/src/Entity/User.php)
// User account as seen by the administration, without password (api/src/Entity/User.php)
export interface AdminUser {
  id: string;
  email: string;
  roles: string[];
  pseudo: string;
  city: string | null;
  createdAt: string;
  deletedAt: string | null;
}

// Demande de lien de réinitialisation (POST /api/auth/password/request)
// Reset link request (POST /api/auth/password/request)
export interface PasswordResetRequest {
  email: string;
}

// Nouveau mot de passe avec le jeton reçu par email (POST /api/auth/password/reset)
// New password with the token received by email (POST /api/auth/password/reset)
export interface PasswordResetConfirm {
  token: string;
  password: string;
}

// Règle du mot de passe, identique à l'API (api/src/Dto/RegisterRequest.php) : 12 caractères minimum, une lettre et un chiffre
// Password rule, same as the API (api/src/Dto/RegisterRequest.php): 12 characters minimum, one letter and one digit
export const PASSWORD_MIN_LENGTH = 12;

export function isValidPassword(password: string): boolean {
  return [...password].length >= PASSWORD_MIN_LENGTH && /\p{L}/u.test(password) && /\d/.test(password);
}

// Modification du profil (PATCH /api/me) : un champ absent reste inchangé
// Profile update (PATCH /api/me): a missing field stays unchanged
export interface ProfileUpdate {
  pseudo?: string;
  city?: string;
}

// Changement de mot de passe (POST /api/me/password) : révoque toutes les sessions
// Password change (POST /api/me/password): revokes all sessions
export interface PasswordChange {
  currentPassword: string;
  newPassword: string;
}

// Suppression du compte (DELETE /api/me), anonymisation : mot de passe redemandé
// Account deletion (DELETE /api/me), anonymisation: password asked again
export interface AccountDelete {
  password: string;
}

// Double vérification : code à 6 chiffres reçu par email / Double verification: 6-digit code received by email
export const EMAIL_CODE_LENGTH = 6;

export interface EmailCodeVerify {
  email: string;
  code: string;
}
