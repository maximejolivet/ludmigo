import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { AuthError, resetPassword } from './api';
import { AuthLayout, Field, FormAlert, inputProps, SUBMIT } from './AuthLayout';
import { PasswordMeter } from './PasswordMeter';
import { focusField, useFieldState } from './formState';
import { passwordError } from './validation';

// Choix du nouveau mot de passe à partir du lien reçu par email (?token=...)
// Choosing the new password from the link received by email (?token=...)
export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [password, setPassword] = useState('');
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const state = useFieldState({ password: passwordError(password) });
  const passwordErr = state.shown('password');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setFormError(null);
    const invalid = state.submit(['password']);
    if (invalid.length > 0) {
      focusField('reset-password');
      return;
    }
    setSending(true);
    try {
      await resetPassword({ token, password });
      navigate('/connexion', { state: { reset: true } });
    } catch (err) {
      const invalidLink = err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'token');
      setFormError(
        invalidLink
          ? 'Ce lien est invalide ou a expiré. Demandez-en un nouveau.'
          : err instanceof AuthError && err.violations.length > 0
            ? 'Mot de passe refusé : il ne respecte pas toutes les règles. Vérifiez la liste ci-dessous.'
            : 'Une erreur est survenue. Réessayez dans un instant.',
      );
    } finally {
      setSending(false);
    }
  }

  if (token === '') {
    return (
      <AuthLayout title="Nouveau mot de passe">
        <FormAlert>Lien incomplet. Ouvrez le lien reçu par email, ou demandez-en un nouveau.</FormAlert>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Nouveau mot de passe">
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        {formError && <FormAlert>{formError}</FormAlert>}
        <div className="flex flex-col gap-2">
          <Field id="reset-password" label="Nouveau mot de passe" error={passwordErr}>
            <input
              {...inputProps('reset-password', { error: passwordErr })}
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          <PasswordMeter password={password} />
        </div>
        <button type="submit" className={SUBMIT} disabled={sending}>
          Enregistrer le mot de passe
        </button>
      </form>
    </AuthLayout>
  );
}
