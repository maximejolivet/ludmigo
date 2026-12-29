import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { BUTTON_PRIMARY } from '../explore/components/styles';

// Cadre commun des écrans d'authentification : carte centrée, titre, retour à l'accueil
// Shared frame of the authentication screens: centred card, title, link back home
export function AuthLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-canvas p-4">
      <section className="w-full max-w-sm rounded-2xl border-2 border-edge bg-surface p-6 shadow-[0_3px_0_var(--color-edge)]">
        <h1 className="mb-4 text-2xl font-bold text-fg">{title}</h1>
        {children}
        <p className="mt-6 text-center text-sm">
          <Link className="text-link-text underline" to="/">
            Retour à l'accueil
          </Link>
        </p>
      </section>
    </main>
  );
}

// Champ de formulaire : libellé visible, aide et erreur. Les ids `${id}-hint` et `${id}-error` servent à aria-describedby
// Form field: visible label, help and error. The ids `${id}-hint` and `${id}-error` are for aria-describedby
export const INPUT =
  'min-h-11 w-full rounded-xl border-2 border-edge bg-surface px-3 text-base text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link';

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
        <p id={`${id}-error`} role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-xs font-bold text-fg">
          {error}
        </p>
      )}
    </div>
  );
}

export const SUBMIT = `${BUTTON_PRIMARY} w-full`;
