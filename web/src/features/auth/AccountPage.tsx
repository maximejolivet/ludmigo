import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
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
import { Field, FormAlert, inputProps, SUBMIT } from './AuthLayout';
import { PasswordMeter } from './PasswordMeter';
import { focusField, useFieldState } from './formState';
import { passwordError, pseudoError, requiredError } from './validation';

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

// Profil : pseudo et ville (E1-S3). Une ville vide l'efface.
// Profile: pseudo and city (E1-S3). An empty city clears it.
function ProfileSection({ profile, onSaved }: { profile: Profile; onSaved: (p: Profile) => void }) {
  const [pseudo, setPseudo] = useState(profile.pseudo);
  const [city, setCity] = useState(profile.city ?? '');
  const [saved, setSaved] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  // Refus du serveur sur le pseudo, affiché sous le champ jusqu'à la prochaine frappe
  // Server refusal on the pseudo, shown under the field until the next keystroke
  const [rejected, setRejected] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const state = useFieldState({ pseudo: pseudoError(pseudo) });
  const pseudoErr = state.shown('pseudo') ?? rejected ?? undefined;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    setRejected(null);
    setSaved(false);
    const invalid = state.submit(['pseudo']);
    if (invalid.length > 0) {
      focusField('profile-pseudo');
      return;
    }
    setSending(true);
    try {
      const updated = await updateProfile({ pseudo, city });
      onSaved(updated);
      setSaved(true);
    } catch (err) {
      if (err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'pseudo')) {
        setRejected('Ce pseudo est déjà pris ou invalide.');
        focusField('profile-pseudo');
      } else {
        setFormError(GENERIC_ERROR);
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <Section title="Mon profil">
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        {formError && <FormAlert>{formError}</FormAlert>}
        <Field id="profile-pseudo" label="Pseudo" hint="3 à 40 caractères : lettres, chiffres, tirets et underscores." error={pseudoErr}>
          <input
            {...inputProps('profile-pseudo', { error: pseudoErr, hint: true })}
            value={pseudo}
            onChange={(e) => {
              setPseudo(e.target.value);
              setRejected(null);
            }}
            onBlur={() => state.touch('pseudo')}
          />
        </Field>
        <Field id="profile-city" label="Ville">
          <input id="profile-city" className="min-h-11 w-full rounded-xl border-2 border-edge bg-surface px-3 text-base text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link" value={city} onChange={(e) => setCity(e.target.value)} />
        </Field>
        {saved && (
          <p role="status" className="rounded-lg bg-success-tint px-2 py-1 text-sm font-bold text-fg">
            Profil enregistré.
          </p>
        )}
        <button type="submit" className={SUBMIT} disabled={sending}>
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
  const [formError, setFormError] = useState<string | null>(null);
  const [wrongCurrent, setWrongCurrent] = useState(false);
  const [sending, setSending] = useState(false);

  const state = useFieldState({
    current: requiredError(current, 'Indiquez votre mot de passe actuel.'),
    next: passwordError(next),
  });
  const currentErr = state.shown('current') ?? (wrongCurrent ? 'Mot de passe actuel incorrect.' : undefined);
  const nextErr = state.shown('next');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    setWrongCurrent(false);
    const invalid = state.submit(['current', 'next']);
    if (invalid.length > 0) {
      focusField(invalid[0] === 'current' ? 'pwd-current' : 'pwd-new');
      return;
    }
    setSending(true);
    try {
      await changePassword(current, next);
      onChanged();
    } catch (err) {
      if (err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'currentPassword')) {
        setWrongCurrent(true);
        focusField('pwd-current');
      } else if (err instanceof AuthError && err.violations.length > 0) {
        setFormError('Nouveau mot de passe refusé : il ne respecte pas toutes les règles. Vérifiez la liste ci-dessous.');
        focusField('pwd-new');
      } else {
        setFormError(GENERIC_ERROR);
      }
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
        {formError && <FormAlert>{formError}</FormAlert>}
        <Field id="pwd-current" label="Mot de passe actuel" error={currentErr}>
          <input
            {...inputProps('pwd-current', { error: currentErr })}
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(e) => {
              setCurrent(e.target.value);
              setWrongCurrent(false);
            }}
            onBlur={() => state.touch('current')}
          />
        </Field>
        <div className="flex flex-col gap-2">
          <Field id="pwd-new" label="Nouveau mot de passe" error={nextErr}>
            <input
              {...inputProps('pwd-new', { error: nextErr })}
              type="password"
              autoComplete="new-password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
            />
          </Field>
          <PasswordMeter password={next} />
        </div>
        <button type="submit" className={SUBMIT} disabled={sending}>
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
      {error && <FormAlert>{error}</FormAlert>}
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
  const [formError, setFormError] = useState<string | null>(null);
  const [wrong, setWrong] = useState(false);
  const [sending, setSending] = useState(false);

  const state = useFieldState({ password: requiredError(password, 'Indiquez votre mot de passe.') });
  const passwordErr = state.shown('password') ?? (wrong ? 'Mot de passe incorrect.' : undefined);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setFormError(null);
    setWrong(false);
    const invalid = state.submit(['password']);
    if (invalid.length > 0) {
      focusField('delete-password');
      return;
    }
    setSending(true);
    try {
      await deleteAccount(password);
      onDeleted();
    } catch (err) {
      if (err instanceof AuthError && err.violations.some((v) => v.propertyPath === 'password')) {
        setWrong(true);
        focusField('delete-password');
      } else {
        setFormError(GENERIC_ERROR);
      }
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
        {formError && <FormAlert>{formError}</FormAlert>}
        <Field id="delete-password" label="Mot de passe" error={passwordErr}>
          <input
            {...inputProps('delete-password', { error: passwordErr })}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setWrong(false);
            }}
          />
        </Field>
        <button type="submit" className={SUBMIT} disabled={sending}>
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
        <FormAlert>{loadError}</FormAlert>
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
      <PasswordSection onChanged={() => navigate('/connexion', { state: { reset: true } })} />
      <ExportSection />
      <DeleteSection onDeleted={() => navigate('/', { replace: true })} />
    </main>
  );
}
