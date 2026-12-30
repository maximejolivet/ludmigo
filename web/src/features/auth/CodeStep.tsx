import { useState, type FormEvent } from 'react';
import { EMAIL_CODE_LENGTH } from '@ludmigo/shared';
import { AuthError, verifyCode } from './api';
import { Field, FormAlert, inputProps, SUBMIT } from './AuthLayout';
import { focusField, useFieldState } from './formState';

const CODE_PATTERN = new RegExp(`^\\d{${EMAIL_CODE_LENGTH}}$`);

// Saisie du code reçu par email, commune à la connexion et à l'inscription
// Code entry for the emailed code, shared by sign-in and sign-up
export function CodeStep({ email, onVerified, onBack }: { email: string; onVerified: () => void; onBack: () => void }) {
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  // Refus du serveur : le code est faux ou expiré, affiché sous le champ jusqu'à la prochaine frappe
  // Server refusal: the code is wrong or expired, shown under the field until the next keystroke
  const [rejected, setRejected] = useState<string | null>(null);

  const clientError =
    code === ''
      ? 'Saisissez le code reçu par email.'
      : CODE_PATTERN.test(code)
        ? undefined
        : `Le code contient ${EMAIL_CODE_LENGTH} chiffres.`;
  const state = useFieldState({ code: clientError });
  const codeError = state.shown('code') ?? rejected ?? undefined;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setFormError(null);
    setRejected(null);
    const invalid = state.submit(['code']);
    if (invalid.length > 0) {
      focusField('email-code');
      return;
    }
    setSending(true);
    try {
      await verifyCode(email, code);
      onVerified();
    } catch (err) {
      if (err instanceof AuthError && err.status === 422) {
        setRejected('Code invalide ou expiré. Recommencez la connexion pour en recevoir un nouveau.');
        focusField('email-code');
      } else {
        setFormError('Une erreur est survenue. Réessayez dans un instant.');
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
      {formError && <FormAlert>{formError}</FormAlert>}
      <p className="text-sm text-fg-soft">
        Un code à {EMAIL_CODE_LENGTH} chiffres a été envoyé à {email}. Il est valable 10 minutes.
      </p>
      <Field id="email-code" label="Code de vérification" error={codeError}>
        <input
          {...inputProps('email-code', { error: codeError })}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={EMAIL_CODE_LENGTH}
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, ''));
            setRejected(null);
          }}
        />
      </Field>
      <button type="submit" className={SUBMIT} disabled={sending}>
        Valider le code
      </button>
      <button type="button" className="text-center text-sm text-link-text underline" onClick={onBack}>
        Retour
      </button>
    </form>
  );
}
