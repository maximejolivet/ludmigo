import { useState, type FormEvent } from 'react';
import { requestPasswordReset } from './api';
import { AuthLayout, Field, FormAlert, inputProps, SUBMIT } from './AuthLayout';
import { focusField, useFieldState } from './formState';
import { emailError } from './validation';

// Demande de lien : la réponse est la même que le compte existe ou non
// Reset request: the answer is the same whether or not the account exists
export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const state = useFieldState({ email: emailError(email) });
  const emailErr = state.shown('email');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setFailed(false);
    const invalid = state.submit(['email']);
    if (invalid.length > 0) {
      focusField('forgot-email');
      return;
    }
    setSending(true);
    try {
      const response = await requestPasswordReset({ email: email.trim() });
      setMessage(response?.message ?? 'Si un compte existe pour cet email, un lien vient d\'être envoyé.');
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthLayout title="Mot de passe oublié">
      {message ? (
        <p role="status" className="rounded-lg bg-success-tint px-2 py-1 text-sm font-bold text-fg">
          Si un compte existe pour cet email, un lien de réinitialisation vient d'être envoyé. Il est valable 1 heure.
        </p>
      ) : (
        <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
          <p className="text-sm text-fg-soft">Saisissez votre adresse email : nous vous enverrons un lien pour choisir un nouveau mot de passe.</p>
          {failed && <FormAlert>Erreur réseau. Réessayez dans un instant.</FormAlert>}
          <Field id="forgot-email" label="Adresse email" error={emailErr}>
            <input
              {...inputProps('forgot-email', { error: emailErr })}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => state.touch('email')}
            />
          </Field>
          <button type="submit" className={SUBMIT} disabled={sending}>
            Envoyer le lien
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
