import { useCreatePath, useGetIdentity, useGetList } from 'react-admin';
import { LinkButton } from '../ui/Button';
import { cardClass } from '../ui/classes';
import { PageTitle } from '../ui/PageTitle';
import { Pawn } from './Pawn';

interface CountCardProps {
  resource: string;
  label: string;
  total?: number;
  isPending: boolean;
  failed: boolean;
}

// Une carte par ressource : repère de catégorie, total et lien vers la liste
// One card per resource: category marker, total and link to the list
function CountCard({ resource, label, total, isPending, failed }: CountCardProps) {
  const createPath = useCreatePath();
  // Une erreur ne s'affiche jamais comme « 0 » / An error is never shown as "0"
  const text = isPending ? 'Chargement…' : failed ? 'Indisponible' : `${total ?? 0} au total`;

  return (
    <article className={`${cardClass} flex items-center gap-3 p-3`}>
      <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-beige-tint">
        <Pawn height={30} className="text-orange-text" />
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="m-0 text-base leading-tight font-bold">{label}</h2>
        <p className="m-0 text-sm text-fg-soft">{text}</p>
      </div>
      <LinkButton to={createPath({ resource, type: 'list' })} variant="secondary" aria-label={`Voir : ${label}`}>
        Voir
      </LinkButton>
    </article>
  );
}

export function Dashboard() {
  const { data: identity } = useGetIdentity();
  // Comptes actifs : on écarte les comptes supprimés logiquement (filtre exists[deletedAt]=false)
  // Active accounts: soft-deleted accounts are left out (filter exists[deletedAt]=false)
  const users = useGetList('users', { pagination: { page: 1, perPage: 1 }, filter: { exists: { deletedAt: false } } });

  return (
    <div>
      <PageTitle title={`Bonjour ${identity?.fullName ?? ''}`.trim()} />

      <section aria-label="Contenu de la plateforme" className="grid gap-3 sm:grid-cols-2">
        <CountCard resource="users" label="Comptes actifs" total={users.total} isPending={users.isPending} failed={!!users.error} />
      </section>
    </div>
  );
}
