import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthError, signIn } from './api';
import { AuthLayout, Field, INPUT, SUBMIT } from './AuthLayout';
import { CodeStep } from './CodeStep';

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
  const [error, setError] = useState<string | null>(null);
  // Adresse qui attend son code, renseignée après le mot de passe valide / Address waiting for its code, set after a valid password
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  const filled = email.trim() !== '' && password !== '';

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!filled || sending) return;
    setSending(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
      setPendingEmail(email.trim());
    } catch (err) {
      // Le message ne dit pas si c'est l'email ou le mot de passe qui est faux
      // The message does not say whether the email or the password is wrong
      setError(
        err instanceof AuthError && err.status === 401
          ? 'Identifiants incorrects.'
          : 'Une erreur est survenue. Réessayez dans un instant.',
      );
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

  return (
    <AuthLayout title="Se connecter">
      <div className="mb-4">
        <Notice state={location.state} />
      </div>
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field id="signin-email" label="Adresse email">
          <input
            id="signin-email"
            className={INPUT}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field id="signin-password" label="Mot de passe">
          <input
            id="signin-password"
            className={INPUT}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>
        {error && (
          <p role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-sm font-bold text-fg">
            {error}
          </p>
        )}
        <button type="submit" className={SUBMIT} disabled={!filled || sending}>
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
