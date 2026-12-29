import { useState, type FormEvent } from 'react';
import { requestPasswordReset } from './api';
import { AuthLayout, Field, INPUT, SUBMIT } from './AuthLayout';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Demande de lien : la réponse est la même que le compte existe ou non
// Reset request: the answer is the same whether or not the account exists
export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const valid = EMAIL_PATTERN.test(email);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!valid || sending) return;
    setSending(true);
    setFailed(false);
    try {
      const response = await requestPasswordReset({ email });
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
          <Field id="forgot-email" label="Adresse email">
            <input
              id="forgot-email"
              className={INPUT}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Field>
          {failed && (
            <p role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-sm font-bold text-fg">
              Erreur réseau. Réessayez dans un instant.
            </p>
          )}
          <button type="submit" className={SUBMIT} disabled={!valid || sending}>
            Envoyer le lien
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
