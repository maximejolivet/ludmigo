import { useState, type FormEvent } from 'react';
import { EMAIL_CODE_LENGTH } from '@ludmigo/shared';
import { AuthError, verifyCode } from './api';
import { Field, INPUT, SUBMIT } from './AuthLayout';

// Saisie du code reçu par email, commune à la connexion et à l'inscription
// Code entry for the emailed code, shared by sign-in and sign-up
export function CodeStep({ email, onVerified, onBack }: { email: string; onVerified: () => void; onBack: () => void }) {
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const valid = new RegExp(`^\\d{${EMAIL_CODE_LENGTH}}$`).test(code);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!valid || sending) return;
    setSending(true);
    setError(null);
    try {
      await verifyCode(email, code);
      onVerified();
    } catch (err) {
      setError(
        err instanceof AuthError && err.status === 422
          ? 'Code invalide ou expiré. Recommencez la connexion pour en recevoir un nouveau.'
          : 'Une erreur est survenue. Réessayez dans un instant.',
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
      <p className="text-sm text-fg-soft">
        Un code à {EMAIL_CODE_LENGTH} chiffres a été envoyé à {email}. Il est valable 10 minutes.
      </p>
      <Field id="email-code" label="Code de vérification">
        <input
          id="email-code"
          className={INPUT}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={EMAIL_CODE_LENGTH}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          required
        />
      </Field>
      {error && (
        <p role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-sm font-bold text-fg">
          {error}
        </p>
      )}
      <button type="submit" className={SUBMIT} disabled={!valid || sending}>
        Valider le code
      </button>
      <button type="button" className="text-center text-sm text-link-text underline" onClick={onBack}>
        Retour
      </button>
    </form>
  );
}
