import { PASSWORD_CHECK_LABELS, passwordChecks, type PasswordChecks } from '@ludmigo/shared';

// Règles de saisie communes à tous les formulaires d'authentification et du compte
// Input rules shared by every authentication form and the account page
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PSEUDO_PATTERN = /^[A-Za-z0-9_-]{3,40}$/;

export function emailError(value: string): string | undefined {
  const email = value.trim();
  if (email === '') return 'Indiquez votre adresse email.';
  if (!EMAIL_PATTERN.test(email)) return 'Cette adresse ne semble pas valide, par exemple nom@exemple.fr.';
  return undefined;
}

export function pseudoError(value: string): string | undefined {
  if (value === '') return 'Choisissez un pseudo.';
  if (!PSEUDO_PATTERN.test(value)) return '3 à 40 caractères : lettres sans accent, chiffres, tiret (-) et tiret bas (_).';
  return undefined;
}

// Règles non respectées, dans l'ordre d'affichage / Rules not met, in display order
export function missingPasswordRules(password: string): string[] {
  const checks = passwordChecks(password);
  return (Object.keys(PASSWORD_CHECK_LABELS) as (keyof PasswordChecks)[])
    .filter((key) => !checks[key])
    .map((key) => PASSWORD_CHECK_LABELS[key]);
}

export function passwordError(password: string): string | undefined {
  if (password === '') return 'Choisissez un mot de passe.';
  const missing = missingPasswordRules(password);
  return missing.length > 0 ? `Il manque : ${missing.join(', ')}.` : undefined;
}

export function requiredError(value: string, message: string): string | undefined {
  return value === '' ? message : undefined;
}
