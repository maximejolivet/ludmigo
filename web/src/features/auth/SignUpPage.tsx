import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { isValidPassword, PASSWORD_MIN_LENGTH } from '@ludmigo/shared';
import { AuthError, register } from './api';
import { AuthLayout, Field, INPUT, SUBMIT } from './AuthLayout';
import { CodeStep } from './CodeStep';

// Libellés français des champs renvoyés par l'API en cas d'erreur
// French labels for the fields the API reports on error
const FIELD_LABELS: Record<string, string> = {
  email: "l'adresse email",
  pseudo: 'le pseudo',
  password: 'le mot de passe',
  acceptTerms: 'les conditions',
};

const PSEUDO_PATTERN = /^[A-Za-z0-9_-]{3,40}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Inscription : email, mot de passe, pseudo, CGU (obligatoires) et newsletter (facultative)
// Sign-up: email, password, pseudo, terms (required) and newsletter (optional)
export function SignUpPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pseudo, setPseudo] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptNewsletter, setAcceptNewsletter] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  // Adresse qui doit valider son code après l'inscription / Address that must validate its code after sign-up
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  const valid = EMAIL_PATTERN.test(email) && isValidPassword(password) && PSEUDO_PATTERN.test(pseudo) && acceptTerms;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!valid || sending) return;
    setSending(true);
    setServerError(null);
    try {
      await register({ email, password, pseudo, acceptTerms, acceptNewsletter });
      setPendingEmail(email);
    } catch (error) {
      const violations = error instanceof AuthError ? error.violations : [];
      setServerError(
        violations.length > 0
          ? `Impossible de créer le compte : vérifiez ${violations
              .map((v) => FIELD_LABELS[v.propertyPath] ?? v.propertyPath)
              .join(', ')}.`
          : 'Une erreur est survenue. Réessayez dans un instant.',
      );
    } finally {
      setSending(false);
    }
  }

  if (pendingEmail !== null) {
    return (
      <AuthLayout title="Vérifiez votre email">
        <CodeStep email={pendingEmail} onVerified={() => navigate('/explorer')} onBack={() => navigate('/connexion')} />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Créer mon compte">
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field id="signup-email" label="Adresse email">
          <input
            id="signup-email"
            className={INPUT}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field id="signup-pseudo" label="Pseudo" hint="3 à 40 caractères : lettres, chiffres, tirets et underscores.">
          <input
            id="signup-pseudo"
            className={INPUT}
            autoComplete="username"
            value={pseudo}
            onChange={(e) => setPseudo(e.target.value)}
            aria-describedby="signup-pseudo-hint"
            required
          />
        </Field>
        <Field
          id="signup-password"
          label="Mot de passe"
          hint={`${PASSWORD_MIN_LENGTH} caractères minimum, avec au moins une lettre et un chiffre.`}
        >
          <input
            id="signup-password"
            className={INPUT}
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-describedby="signup-password-hint"
            required
          />
        </Field>
        <label className="flex items-start gap-2 text-sm text-fg">
          <input
            type="checkbox"
            className="mt-1 size-5 accent-petrol"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
          />
          <span>J'accepte les conditions d'utilisation et la politique de confidentialité (obligatoire).</span>
        </label>
        <label className="flex items-start gap-2 text-sm text-fg">
          <input
            type="checkbox"
            className="mt-1 size-5 accent-petrol"
            checked={acceptNewsletter}
            onChange={(e) => setAcceptNewsletter(e.target.checked)}
          />
          <span>Je souhaite recevoir la newsletter (facultatif).</span>
        </label>
        {serverError && (
          <p role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-sm font-bold text-fg">
            {serverError}
          </p>
        )}
        <button type="submit" className={SUBMIT} disabled={!valid || sending}>
          Créer mon compte
        </button>
      </form>
    </AuthLayout>
  );
}
