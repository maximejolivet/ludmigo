import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { endSession } from './api';

// Déconnexion : révoque la session puis renvoie à l'accueil
// Sign-out: revokes the session, then goes back home
export function SignOutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    endSession().finally(() => navigate('/', { replace: true }));
  }, [navigate]);

  return (
    <main className="grid min-h-dvh place-items-center bg-canvas p-4">
      <p role="status" className="text-fg-soft">
        Déconnexion…
      </p>
    </main>
  );
}
