import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { isValidPassword, PASSWORD_MIN_LENGTH } from '@ludmigo/shared';
import { AuthError, resetPassword } from './api';
import { AuthLayout, Field, INPUT, SUBMIT } from './AuthLayout';

// Choix du nouveau mot de passe à partir du lien reçu par email (?token=...)
// Choosing the new password from the link received by email (?token=...)
export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [password, setPassword] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const valid = token !== '' && isValidPassword(password);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!valid || sending) return;
    setSending(true);
    setError(null);
    try {
      await resetPassword({ token, password });
      navigate('/connexion', { state: { reset: true } });
    } catch (err) {
      const invalidLink = err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'token');
      setError(
        invalidLink
          ? 'Ce lien est invalide ou a expiré. Demandez-en un nouveau.'
          : err instanceof AuthError && err.violations.length > 0
            ? `Mot de passe refusé : ${PASSWORD_MIN_LENGTH} caractères minimum, avec une lettre et un chiffre.`
            : 'Une erreur est survenue. Réessayez dans un instant.',
      );
    } finally {
      setSending(false);
    }
  }

  if (token === '') {
    return (
      <AuthLayout title="Nouveau mot de passe">
        <p role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-sm font-bold text-fg">
          Lien incomplet. Ouvrez le lien reçu par email, ou demandez-en un nouveau.
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Nouveau mot de passe">
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field
          id="reset-password"
          label="Nouveau mot de passe"
          hint={`${PASSWORD_MIN_LENGTH} caractères minimum, avec au moins une lettre et un chiffre.`}
        >
          <input
            id="reset-password"
            className={INPUT}
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby="reset-password-hint"
            required
          />
        </Field>
        {error && (
          <p role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-sm font-bold text-fg">
            {error}
          </p>
        )}
        <button type="submit" className={SUBMIT} disabled={!valid || sending}>
          Enregistrer le mot de passe
        </button>
      </form>
    </AuthLayout>
  );
}
