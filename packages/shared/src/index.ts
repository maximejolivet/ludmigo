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

// Règle du mot de passe, identique à l'API (api/src/Validator/StrongPassword.php) :
// 12 à 256 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial
// Password rule, same as the API (api/src/Validator/StrongPassword.php):
// 12 to 256 characters, one uppercase, one lowercase, one digit and one special character
export const PASSWORD_MIN_LENGTH = 12;
export const PASSWORD_MAX_LENGTH = 256;
export const PASSWORD_RULE_TEXT = `${PASSWORD_MIN_LENGTH} à ${PASSWORD_MAX_LENGTH} caractères, avec une majuscule, une minuscule, un chiffre et un caractère spécial.`;

export interface PasswordChecks {
  length: boolean;
  upper: boolean;
  lower: boolean;
  digit: boolean;
  special: boolean;
}

// Libellés des cinq règles, dans l'ordre d'affichage / Labels of the five rules, in display order
export const PASSWORD_CHECK_LABELS: Record<keyof PasswordChecks, string> = {
  length: `${PASSWORD_MIN_LENGTH} à ${PASSWORD_MAX_LENGTH} caractères`,
  upper: 'une majuscule',
  lower: 'une minuscule',
  digit: 'un chiffre',
  special: 'un caractère spécial',
};

// Quelles règles le mot de passe respecte / Which rules the password meets
export function passwordChecks(password: string): PasswordChecks {
  const length = [...password].length;
  return {
    length: length >= PASSWORD_MIN_LENGTH && length <= PASSWORD_MAX_LENGTH,
    upper: /\p{Lu}/u.test(password),
    lower: /\p{Ll}/u.test(password),
    digit: /\d/.test(password),
    special: /[^\p{L}\p{N}]/u.test(password),
  };
}

export function isValidPassword(password: string): boolean {
  return Object.values(passwordChecks(password)).every(Boolean);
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
