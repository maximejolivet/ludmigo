import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthError, register } from './api';
import { ErrorIcon, Field, INPUT, INPUT_INVALID, SUBMIT } from './AuthLayout';
import { BrandLogo } from './BrandLogo';
import { CodeStep } from './CodeStep';
import { PasswordMeter } from './PasswordMeter';
import { signUpErrors, type SignUpField } from './signupValidation';

// Libellés français des champs renvoyés par l'API en cas d'erreur
// French labels for the fields the API reports on error
const FIELD_LABELS: Record<string, string> = {
  email: "l'adresse email",
  pseudo: 'le pseudo',
  password: 'le mot de passe',
  acceptTerms: 'les conditions',
  acceptAge: "la case d'âge",
};

// Id HTML de chaque champ, dans l'ordre d'affichage (sert à placer le curseur sur le premier fautif)
// HTML id of each field, in display order (used to move focus to the first invalid one)
const FIELD_ID: Record<SignUpField, string> = {
  email: 'signup-email',
  pseudo: 'signup-pseudo',
  password: 'signup-password',
  confirmation: 'signup-confirm',
  acceptAge: 'signup-age',
  acceptTerms: 'signup-terms',
};

const FIELD_ORDER = Object.keys(FIELD_ID) as SignUpField[];

// Inscription : un message par champ, affiché quand on quitte le champ ou à l'envoi.
// Sign-up: one message per field, shown when leaving the field or on submit.
export function SignUpPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pseudo, setPseudo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [acceptAge, setAcceptAge] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptNewsletter, setAcceptNewsletter] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<SignUpField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  // Adresse qui doit valider son code après l'inscription / Address that must validate its code after sign-up
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  const errors = signUpErrors({ email, pseudo, password, confirmation, acceptAge, acceptTerms });

  // Une erreur n'apparaît qu'après être passé sur le champ, ou après un envoi
  // An error only shows after leaving the field, or after a submit
  function shown(field: SignUpField): string | undefined {
    return touched[field] || submitted ? errors[field] : undefined;
  }

  function touch(field: SignUpField) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function focusFirstInvalid(invalid: SignUpField[]) {
    const first = FIELD_ORDER.find((field) => invalid.includes(field));
    if (first) document.getElementById(FIELD_ID[first])?.focus();
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setSubmitted(true);
    setFormError(null);

    const invalid = FIELD_ORDER.filter((field) => errors[field] !== undefined);
    if (invalid.length > 0) {
      setFormError(invalid.length === 1 ? 'Corrigez le champ indiqué pour continuer.' : `Corrigez les ${invalid.length} champs indiqués pour continuer.`);
      focusFirstInvalid(invalid);
      return;
    }

    setSending(true);
    try {
      await register({ email, password, pseudo, acceptAge, acceptTerms, acceptNewsletter });
      setPendingEmail(email);
    } catch (error) {
      const violations = error instanceof AuthError ? error.violations : [];
      setFormError(
        violations.length > 0
          ? `Pour créer le compte, vérifiez ${violations
              .map((v) => FIELD_LABELS[v.propertyPath] ?? v.propertyPath)
              .join(', ')}.`
          : 'Le serveur ne répond pas. Réessayez dans un instant.',
      );
    } finally {
      setSending(false);
    }
  }

  if (pendingEmail !== null) {
    return (
      <Shell title="Vérifiez votre email">
        <CodeStep email={pendingEmail} onVerified={() => navigate('/explorer')} onBack={() => navigate('/connexion')} />
      </Shell>
    );
  }

  const emailError = shown('email');
  const pseudoError = shown('pseudo');
  const passwordError = shown('password');
  const confirmError = shown('confirmation');
  const ageError = shown('acceptAge');
  const termsError = shown('acceptTerms');

  return (
    <Shell title="Créer mon compte" intro="Quelques informations, puis vous pourrez rejoindre une table.">
      <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate>
        {formError && (
          <p role="alert" className="rounded-lg border-2 border-error bg-surface px-3 py-2 text-sm font-bold text-error">
            {formError}
          </p>
        )}

        <Field id="signup-email" label="Adresse email" error={emailError}>
          <input
            id="signup-email"
            className={emailError ? INPUT_INVALID : INPUT}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => touch('email')}
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? 'signup-email-error' : undefined}
          />
        </Field>

        <Field
          id="signup-pseudo"
          label="Pseudo"
          hint="Votre nom sur le site et l'adresse de votre page. Il est définitif."
          error={pseudoError}
        >
          <input
            id="signup-pseudo"
            className={pseudoError ? INPUT_INVALID : INPUT}
            autoComplete="username"
            value={pseudo}
            onChange={(e) => setPseudo(e.target.value)}
            onBlur={() => touch('pseudo')}
            aria-invalid={pseudoError ? true : undefined}
            aria-describedby={pseudoError ? 'signup-pseudo-error signup-pseudo-hint' : 'signup-pseudo-hint'}
          />
        </Field>

        <div className="flex flex-col gap-2">
          <Field id="signup-password" label="Mot de passe" error={passwordError}>
            <input
              id="signup-password"
              className={passwordError ? INPUT_INVALID : INPUT}
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => touch('password')}
              aria-invalid={passwordError ? true : undefined}
              aria-describedby={passwordError ? 'signup-password-error' : undefined}
            />
          </Field>
          <PasswordMeter password={password} />
        </div>

        <Field id="signup-confirm" label="Confirmer le mot de passe" error={confirmError}>
          <input
            id="signup-confirm"
            className={confirmError ? INPUT_INVALID : INPUT}
            type="password"
            autoComplete="new-password"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            onBlur={() => touch('confirmation')}
            aria-invalid={confirmError ? true : undefined}
            aria-describedby={confirmError ? 'signup-confirm-error' : undefined}
          />
        </Field>

        <fieldset
          aria-describedby={ageError || termsError ? 'signup-consent-error' : undefined}
          className="flex flex-col gap-4"
        >
          <legend className="mb-1 text-sm font-bold text-fg">Avant de commencer</legend>
          <div className="flex flex-col gap-3">
            <Check id="signup-age" checked={acceptAge} onChange={setAcceptAge} invalid={Boolean(ageError)}>
              J'ai 15 ans ou plus, ou l'un de mes parents est d'accord pour que je m'inscrive.
            </Check>
            <Check id="signup-terms" checked={acceptTerms} onChange={setAcceptTerms} invalid={Boolean(termsError)}>
              J'ai lu et j'accepte les conditions générales d'utilisation ainsi que la politique de confidentialité.
            </Check>
          </div>
          {(ageError || termsError) && (
            <p id="signup-consent-error" className="flex items-start gap-1.5 text-sm font-bold text-error">
              <ErrorIcon />
              <span>{ageError && termsError ? 'Cochez les deux cases pour continuer.' : (ageError ?? termsError)}</span>
            </p>
          )}
          <div className="border-t border-line pt-4">
            <Check checked={acceptNewsletter} onChange={setAcceptNewsletter}>
              Me tenir au courant par la newsletter (facultatif).
            </Check>
          </div>
        </fieldset>

        <button type="submit" className={SUBMIT} disabled={sending} aria-busy={sending || undefined}>
          Créer mon compte
        </button>

        <p className="text-center text-sm text-fg-soft">
          Déjà inscrit ?{' '}
          <Link className="font-bold text-link-text underline" to="/connexion">
            Se connecter
          </Link>
        </p>
      </form>
    </Shell>
  );
}

// Case à cocher en forme de jeton : contour et ombre dure comme les boutons. La coche et les couleurs
// viennent de tailwind.css (classes consent-*), donc le mode soirée suit les jetons de couleur.
// Checkbox shaped as a token: outline and hard shadow like the buttons. The tick and colours come from
// tailwind.css (consent-* classes), so evening mode follows the colour tokens.
function Check({
  id,
  checked,
  onChange,
  invalid = false,
  children,
}: {
  id?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  invalid?: boolean;
  children: string;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6 text-fg">
      <input
        id={id}
        type="checkbox"
        className="consent-input sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-invalid={invalid || undefined}
      />
      <span aria-hidden="true" className="consent-box" />
      <span>{children}</span>
    </label>
  );
}

// Carte centrée sur le ciel pastel
// Card centred on the pastel sky
function Shell({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <main className="auth-sky grid min-h-dvh place-items-center p-4">
      <div className="w-full max-w-md">
        <BrandLogo />
        <section className="w-full rounded-2xl border-2 border-edge bg-surface p-6 shadow-[0_3px_0_var(--color-edge)]">
          <h1 className="text-2xl font-bold text-fg">{title}</h1>
          {intro && <p className="mb-5 mt-1 text-sm text-fg-soft">{intro}</p>}
          {!intro && <div className="mb-4" />}
          {children}
        </section>
      </div>
    </main>
  );
}
