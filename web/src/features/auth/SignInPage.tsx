import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthError, signIn } from './api';
import { AuthLayout, Field, FormAlert, inputProps, SUBMIT } from './AuthLayout';
import { CodeStep } from './CodeStep';
import { focusField, useFieldState } from './formState';
import { emailError, requiredError } from './validation';

// Message affiché après une inscription ou une réinitialisation réussie (passé par la navigation)
// Notice shown after a successful sign-up or reset (passed through navigation state)
function Notice({ state }: { state: unknown }) {
  const flags = (state ?? {}) as { registered?: boolean; reset?: boolean };
  if (flags.registered) return <p className="rounded-lg bg-success-tint px-2 py-1 text-sm font-bold text-fg">Compte créé. Connectez-vous pour continuer.</p>;
  if (flags.reset) return <p className="rounded-lg bg-success-tint px-2 py-1 text-sm font-bold text-fg">Mot de passe modifié. Connectez-vous avec le nouveau.</p>;
  return null;
}

// Connexion en deux étapes : email et mot de passe, puis code reçu par email, puis exploration
// Two-step sign-in: email and password, then the emailed code, then exploring
export function SignInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  // Identifiants refusés : les deux champs sont en rouge, sans dire lequel est faux
  // Rejected credentials: both fields turn red, without saying which one is wrong
  const [rejected, setRejected] = useState(false);
  // Adresse qui attend son code, renseignée après le mot de passe valide / Address waiting for its code, set after a valid password
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  const state = useFieldState({
    email: emailError(email),
    password: requiredError(password, 'Indiquez votre mot de passe.'),
  });

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setFormError(null);
    setRejected(false);
    const invalid = state.submit(['email', 'password']);
    if (invalid.length > 0) {
      focusField(`signin-${invalid[0]}`);
      return;
    }
    setSending(true);
    try {
      await signIn(email.trim(), password);
      setPendingEmail(email.trim());
    } catch (err) {
      if (err instanceof AuthError && err.status === 401) {
        setRejected(true);
        setFormError('Identifiants incorrects.');
        focusField('signin-email');
      } else {
        setFormError('Une erreur est survenue. Réessayez dans un instant.');
      }
    } finally {
      setSending(false);
    }
  }

  if (pendingEmail !== null) {
    return (
      <AuthLayout title="Vérification">
        <CodeStep email={pendingEmail} onVerified={() => navigate('/explorer')} onBack={() => setPendingEmail(null)} />
      </AuthLayout>
    );
  }

  const emailErr = state.shown('email');
  const passwordErr = state.shown('password');

  return (
    <AuthLayout title="Se connecter">
      <div className="mb-4">
        <Notice state={location.state} />
      </div>
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        {formError && <FormAlert>{formError}</FormAlert>}
        <Field id="signin-email" label="Adresse email" error={emailErr}>
          <input
            {...inputProps('signin-email', { error: emailErr, invalid: rejected })}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setRejected(false);
            }}
            onBlur={() => state.touch('email')}
          />
        </Field>
        <Field id="signin-password" label="Mot de passe" error={passwordErr}>
          <input
            {...inputProps('signin-password', { error: passwordErr, invalid: rejected })}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setRejected(false);
            }}
          />
        </Field>
        <button type="submit" className={SUBMIT} disabled={sending}>
          Se connecter
        </button>
      </form>
      <ul className="mt-4 flex flex-col gap-2 text-center text-sm">
        <li>
          <Link className="text-link-text underline" to="/mot-de-passe-oublie">
            Mot de passe oublié ?
          </Link>
        </li>
        <li>
          <Link className="text-link-text underline" to="/inscription">
            Créer un compte
          </Link>
        </li>
      </ul>
    </AuthLayout>
  );
}
