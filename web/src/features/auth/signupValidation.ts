import { emailError, passwordError, pseudoError, requiredError } from './validation';

// Champs du formulaire d'inscription, dans l'ordre d'affichage / Sign-up fields, in display order
export type SignUpField = 'email' | 'pseudo' | 'password' | 'confirmation' | 'acceptAge' | 'acceptTerms';

export interface SignUpValues {
  email: string;
  pseudo: string;
  password: string;
  confirmation: string;
  acceptAge: boolean;
  acceptTerms: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PSEUDO_PATTERN = /^[A-Za-z0-9_-]{3,40}$/;

// Message d'erreur par champ, ou undefined si le champ est correct. Phrases courtes, qui disent quoi faire.
// Error message per field, or undefined when the field is fine. Short sentences that say what to do.
export function signUpErrors(values: SignUpValues): Partial<Record<SignUpField, string>> {
  const errors: Partial<Record<SignUpField, string>> = {};
  const set = (field: SignUpField, message: string | undefined) => {
    if (message !== undefined) errors[field] = message;
  };

  set('email', emailError(values.email));
  set('pseudo', pseudoError(values.pseudo));
  set('password', passwordError(values.password));
  set(
    'confirmation',
    requiredError(values.confirmation, 'Retapez le mot de passe.') ??
      (values.confirmation !== values.password ? "Ce n'est pas le même mot de passe." : undefined),
  );
  set('acceptAge', values.acceptAge ? undefined : 'Cochez cette case pour continuer.');
  set('acceptTerms', values.acceptTerms ? undefined : 'Cochez cette case pour continuer.');

  return errors;
}
