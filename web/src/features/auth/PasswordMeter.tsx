import { PASSWORD_CHECK_LABELS, passwordChecks, type PasswordChecks } from '@ludmigo/shared';

const ORDER: (keyof PasswordChecks)[] = ['length', 'upper', 'lower', 'digit', 'special'];

// Force du mot de passe : une règle = un segment de la barre, et une ligne de liste qui passe au vert.
// La couleur n'est jamais seule : coche ou cercle, et texte (« respectée » / « à faire »).
// Password strength: one rule = one bar segment, and one list line that turns green.
// Colour is never alone: tick or circle, plus text ("met" / "to do").
export function PasswordMeter({ password }: { password: string }) {
  const checks = passwordChecks(password);
  const met = ORDER.filter((key) => checks[key]).length;
  const level = password === '' ? '' : met <= 2 ? 'Faible' : met === 3 ? 'Moyen' : met === 4 ? 'Bon' : 'Solide';

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3" aria-hidden="true">
        <div className="flex flex-1 gap-1">
          {ORDER.map((key) => (
            <span key={key} className={`h-1.5 flex-1 rounded-full ${checks[key] ? 'bg-accent' : 'bg-line'}`} />
          ))}
        </div>
      </div>
      <p aria-live="polite" className="text-xs font-bold text-fg-soft">
        {level !== '' && <>Force : {level}</>}
      </p>
      <ul className="grid gap-1 text-xs sm:grid-cols-2">
        {ORDER.map((key) => (
          <li key={key} className={`flex items-center gap-2 ${checks[key] ? 'text-success-text' : 'text-fg-soft'}`}>
            <span aria-hidden="true" className="w-4 text-center font-bold">
              {checks[key] ? '✓' : '○'}
            </span>
            <span>{PASSWORD_CHECK_LABELS[key]}</span>
            <span className="sr-only">{checks[key] ? ' (respecté)' : ' (à faire)'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
