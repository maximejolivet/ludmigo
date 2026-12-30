import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { BUTTON_PRIMARY } from '../explore/components/styles';
import { BrandLogo } from './BrandLogo';

// Cadre commun des écrans d'authentification : carte centrée, titre, retour à l'accueil
// Shared frame of the authentication screens: centred card, title, link back home
export function AuthLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="auth-sky grid min-h-dvh place-items-center p-4">
      <div className="w-full max-w-sm">
        <BrandLogo />
        <section className="w-full rounded-2xl border-2 border-edge bg-surface p-6 shadow-[0_3px_0_var(--color-edge)]">
          <h1 className="mb-4 text-2xl font-bold text-fg">{title}</h1>
          {children}
        </section>
      </div>
    </main>
  );
}

const INPUT_BASE =
  'min-h-11 w-full rounded-xl border-2 bg-surface px-3 text-base text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link';

export const INPUT = `${INPUT_BASE} border-edge`;

// Même champ, contour rouge : affiché quand la valeur est refusée
// Same field with a red outline: shown when the value is refused
export const INPUT_INVALID = `${INPUT_BASE} border-error`;

// Attributs d'un champ en erreur : contour, aria-invalid, et lien vers l'aide et le message
// Attributes of a field in error: outline, aria-invalid, and links to the help and the message
export function inputProps(
  id: string,
  { error, hint, invalid = false }: { error?: string; hint?: boolean; invalid?: boolean },
) {
  const bad = Boolean(error) || invalid;
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ');
  return {
    id,
    className: bad ? INPUT_INVALID : INPUT,
    'aria-invalid': bad || undefined,
    'aria-describedby': describedBy || undefined,
  };
}

// Icône d'erreur : un cercle avec un point d'exclamation, pour ne pas compter sur la couleur seule
// Error icon: a circle with an exclamation mark, so colour is never the only signal
export function ErrorIcon() {
  return (
    <span
      aria-hidden="true"
      className="mt-px inline-flex size-4 shrink-0 items-center justify-center rounded-full border-2 border-error text-[11px] leading-none"
    >
      !
    </span>
  );
}

// Alerte générale du formulaire (erreur serveur, identifiants refusés, réseau)
// Form-level alert (server error, rejected credentials, network)
export function FormAlert({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="flex items-start gap-2 rounded-lg border-2 border-error bg-surface px-3 py-2 text-sm font-bold text-error">
      <ErrorIcon />
      <span>{children}</span>
    </p>
  );
}

// Champ de formulaire : libellé visible, aide et erreur. Les ids `${id}-hint` et `${id}-error` servent à aria-describedby
// Form field: visible label, help and error. The ids `${id}-hint` and `${id}-error` are for aria-describedby
export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-bold text-fg">
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-fg-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-bold text-error">
          <ErrorIcon />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export const SUBMIT = `${BUTTON_PRIMARY} w-full`;
