import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { isValidPassword, PASSWORD_MIN_LENGTH } from '@ludmigo/shared';
import {
  AuthError,
  changePassword,
  deleteAccount,
  exportData,
  getProfile,
  isSignedIn,
  updateProfile,
  type Profile,
} from './api';
import { Field, INPUT, SUBMIT } from './AuthLayout';

// Message d'erreur commun : ne dit pas quel champ a été refusé par l'API
// Shared error message: does not say which field the API refused
const GENERIC_ERROR = 'Une erreur est survenue. Réessayez dans un instant.';

// Cadre d'une section de la page compte / Frame of one section of the account page
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border-2 border-edge bg-surface p-6 shadow-[0_3px_0_var(--color-edge)]">
      <h2 className="mb-4 text-lg font-bold text-fg">{title}</h2>
      {children}
    </section>
  );
}

function Alert({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-lg bg-warning-tint px-2 py-1 text-sm font-bold text-fg">
      {children}
    </p>
  );
}

// Profil : pseudo et ville (E1-S3). Une ville vide l'efface.
// Profile: pseudo and city (E1-S3). An empty city clears it.
function ProfileSection({ profile, onSaved }: { profile: Profile; onSaved: (p: Profile) => void }) {
  const [pseudo, setPseudo] = useState(profile.pseudo);
  const [city, setCity] = useState(profile.city ?? '');
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSending(true);
    setError(null);
    setSaved(false);
    try {
      const updated = await updateProfile({ pseudo, city });
      onSaved(updated);
      setSaved(true);
    } catch (err) {
      const taken = err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'pseudo');
      setError(taken ? 'Ce pseudo est déjà pris ou invalide.' : GENERIC_ERROR);
    } finally {
      setSending(false);
    }
  }

  return (
    <Section title="Mon profil">
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Field id="profile-pseudo" label="Pseudo" hint="3 à 40 caractères : lettres, chiffres, tirets et underscores.">
          <input
            id="profile-pseudo"
            className={INPUT}
            value={pseudo}
            onChange={(e) => setPseudo(e.target.value)}
            aria-describedby="profile-pseudo-hint"
            required
          />
        </Field>
        <Field id="profile-city" label="Ville">
          <input id="profile-city" className={INPUT} value={city} onChange={(e) => setCity(e.target.value)} />
        </Field>
        {error && <Alert>{error}</Alert>}
        {saved && (
          <p role="status" className="rounded-lg bg-success-tint px-2 py-1 text-sm font-bold text-fg">
            Profil enregistré.
          </p>
        )}
        <button type="submit" className={SUBMIT} disabled={sending || pseudo.trim() === ''}>
          Enregistrer le profil
        </button>
      </form>
    </Section>
  );
}

// Mot de passe : l'ancien est demandé, puis toutes les sessions sont fermées
// Password: the current one is asked, then all sessions are closed
function PasswordSection({ onChanged }: { onChanged: () => void }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const valid = current !== '' && isValidPassword(next);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!valid || sending) return;
    setSending(true);
    setError(null);
    try {
      await changePassword(current, next);
      onChanged();
    } catch (err) {
      const wrongCurrent = err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'currentPassword');
      setError(
        wrongCurrent
          ? 'Mot de passe actuel incorrect.'
          : err instanceof AuthError && err.violations.length > 0
            ? `Nouveau mot de passe refusé : ${PASSWORD_MIN_LENGTH} caractères minimum, avec une lettre et un chiffre.`
            : GENERIC_ERROR,
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <Section title="Changer de mot de passe">
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <p className="text-sm text-fg-soft">
          Tous vos appareils seront déconnectés : il faudra vous reconnecter.
        </p>
        <Field id="pwd-current" label="Mot de passe actuel">
          <input
            id="pwd-current"
            className={INPUT}
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            required
          />
        </Field>
        <Field
          id="pwd-new"
          label="Nouveau mot de passe"
          hint={`${PASSWORD_MIN_LENGTH} caractères minimum, avec au moins une lettre et un chiffre.`}
        >
          <input
            id="pwd-new"
            className={INPUT}
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            aria-describedby="pwd-new-hint"
            required
          />
        </Field>
        {error && <Alert>{error}</Alert>}
        <button type="submit" className={SUBMIT} disabled={!valid || sending}>
          Changer le mot de passe
        </button>
      </form>
    </Section>
  );
}

// Export RGPD : téléchargement du JSON (profil et consentements)
// GDPR export: downloads the JSON (profile and consents)
function ExportSection() {
  const [error, setError] = useState<string | null>(null);

  async function onExport() {
    setError(null);
    try {
      const json = await exportData();
      const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ludmigo-export.json';
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setError(GENERIC_ERROR);
    }
  }

  return (
    <Section title="Exporter mes données">
      <p className="mb-4 text-sm text-fg-soft">Téléchargez vos données personnelles au format JSON.</p>
      {error && <Alert>{error}</Alert>}
      <button type="button" className={SUBMIT} onClick={onExport}>
        Télécharger mes données
      </button>
    </Section>
  );
}

// Suppression : le mot de passe est redemandé, puis le compte est anonymisé
// Deletion: the password is asked again, then the account is anonymised
function DeleteSection({ onDeleted }: { onDeleted: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (password === '' || sending) return;
    setSending(true);
    setError(null);
    try {
      await deleteAccount(password);
      onDeleted();
    } catch (err) {
      const wrong = err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'password');
      setError(wrong ? 'Mot de passe incorrect.' : GENERIC_ERROR);
    } finally {
      setSending(false);
    }
  }

  return (
    <Section title="Supprimer mon compte">
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <p className="text-sm text-fg-soft">
          Votre compte est anonymisé : email, pseudo et ville sont effacés, et il ne peut plus être utilisé. Cette
          action est définitive.
        </p>
        <Field id="delete-password" label="Mot de passe">
          <input
            id="delete-password"
            className={INPUT}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>
        {error && <Alert>{error}</Alert>}
        <button type="submit" className={SUBMIT} disabled={password === '' || sending}>
          Supprimer définitivement mon compte
        </button>
      </form>
    </Section>
  );
}

// Page compte : réservée aux personnes connectées / Account page: for signed-in people only
export function AccountPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSignedIn()) {
      navigate('/connexion');
      return;
    }
    getProfile()
      .then(setProfile)
      .catch((err) => {
        if (err instanceof AuthError && err.status === 401) {
          navigate('/connexion');
        } else {
          setLoadError(GENERIC_ERROR);
        }
      });
  }, [navigate]);

  if (loadError) {
    return (
      <main className="mx-auto max-w-md p-4">
        <Alert>{loadError}</Alert>
      </main>
    );
  }
  if (!profile) {
    return (
      <main className="mx-auto max-w-md p-4">
        <p role="status" className="text-fg-soft">
          Chargement…
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-md flex-col gap-6 bg-canvas p-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-fg">Mon compte</h1>
        <nav className="flex gap-4 text-sm">
          <Link className="text-link-text underline" to="/explorer">
            Explorer
          </Link>
          <Link className="text-link-text underline" to="/deconnexion">
            Se déconnecter
          </Link>
        </nav>
      </header>
      <ProfileSection profile={profile} onSaved={setProfile} />
      <PasswordSection
        onChanged={() => navigate('/connexion', { state: { reset: true } })}
      />
      <ExportSection />
      <DeleteSection onDeleted={() => navigate('/', { replace: true })} />
    </main>
  );
}
