import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { isValidPassword } from '@ludmigo/shared';
import { authRoutes } from './routes';

// Rend les écrans d'authentification avec le routeur, et affiche la page d'arrivée après une navigation
// Renders the authentication screens with the router, and shows the page reached after a navigation
function renderAt(path: string) {
  function Here() {
    return <p data-testid="location">{useLocation().pathname}</p>;
  }
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        {authRoutes}
        <Route path="/explorer" element={<p>Explorer</p>} />
      </Routes>
      <Here />
    </MemoryRouter>,
  );
}

// Réponses successives : une par appel, dans l'ordre / Successive responses: one per call, in order
function mockFetchSequence(replies: Array<[number, unknown?]>) {
  let index = 0;
  const fetchMock = vi.fn(async () => {
    const [status, body = null] = replies[Math.min(index++, replies.length - 1)];
    return {
      ok: status >= 200 && status < 300,
      status,
      json: async () => body,
    } as unknown as Response;
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function mockFetch(status: number, body: unknown = null) {
  const response = {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
  const fetchMock = vi.fn(async () => response as unknown as Response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe('règle du mot de passe / password rule', () => {
  it('exige 12 caractères, une lettre et un chiffre', () => {
    expect(isValidPassword('short1')).toBe(false);
    expect(isValidPassword('only-letters-here')).toBe(false);
    expect(isValidPassword('123456789012')).toBe(false);
    expect(isValidPassword('correct-horse-1')).toBe(true);
  });
});

describe('inscription / sign-up', () => {
  it('garde le bouton désactivé tant que le formulaire est incomplet', () => {
    renderAt('/inscription');
    expect((screen.getByRole('button', { name: 'Créer mon compte' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('affiche le champ fautif quand l\'API refuse le compte', async () => {
    mockFetch(422, { violations: [{ propertyPath: 'pseudo', message: 'This pseudo is already used.' }] });
    renderAt('/inscription');

    fireEvent.change(screen.getByLabelText('Adresse email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Pseudo'), { target: { value: 'ada' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'correct-horse-1' } });
    fireEvent.click(screen.getByLabelText(/J'accepte les conditions/));

    const submit = screen.getByRole('button', { name: 'Créer mon compte' });
    expect(submit.hasAttribute('disabled')).toBe(false);
    fireEvent.click(submit);

    expect((await screen.findByRole('alert')).textContent).toContain('vérifiez le pseudo');
  });

  it('envoie l\'inscription puis demande le code reçu par email', async () => {
    const fetchMock = mockFetch(201, { id: '1', email: 'ada@example.com', pseudo: 'ada', verification: 'email_code' });
    renderAt('/inscription');

    fireEvent.change(screen.getByLabelText('Adresse email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Pseudo'), { target: { value: 'ada' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'correct-horse-1' } });
    fireEvent.click(screen.getByLabelText(/J'accepte les conditions/));
    fireEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }));

    expect(await screen.findByLabelText('Code de vérification')).toBeTruthy();
    expect(screen.getByText(/ada@example.com/)).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/auth/register'),
      expect.objectContaining({ method: 'POST' }),
    );
  });
});

describe('connexion / sign-in', () => {
  it('affiche un message générique quand les identifiants sont mauvais', async () => {
    mockFetch(401);
    renderAt('/connexion');

    fireEvent.change(screen.getByLabelText('Adresse email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'wrong-password-1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));

    expect((await screen.findByRole('alert')).textContent).toContain('Identifiants incorrects.');
    expect(window.localStorage.getItem('ludmigo_token')).toBeNull();
  });

  it('demande le code après le mot de passe, sans ouvrir la session', async () => {
    mockFetchSequence([[202, { status: 'code_sent' }]]);
    renderAt('/connexion');

    fireEvent.change(screen.getByLabelText('Adresse email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'correct-horse-1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));

    expect(await screen.findByLabelText('Code de vérification')).toBeTruthy();
    expect(window.localStorage.getItem('ludmigo_token')).toBeNull();
  });

  it('garde la session et ouvre l\'exploration une fois le code valide', async () => {
    mockFetchSequence([[202, { status: 'code_sent' }], [200, { token: 'jwt', refresh_token: 'refresh' }]]);
    renderAt('/connexion');

    fireEvent.change(screen.getByLabelText('Adresse email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'correct-horse-1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
    fireEvent.change(await screen.findByLabelText('Code de vérification'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Valider le code' }));

    expect(await screen.findByText('Explorer')).toBeTruthy();
    expect(window.localStorage.getItem('ludmigo_token')).toBe('jwt');
    expect(window.localStorage.getItem('ludmigo_refresh_token')).toBe('refresh');
  });

  it('refuse un code faux et reste sur la saisie', async () => {
    mockFetchSequence([[202, { status: 'code_sent' }], [422, { violations: [{ propertyPath: 'code', message: 'x' }] }]]);
    renderAt('/connexion');

    fireEvent.change(screen.getByLabelText('Adresse email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Mot de passe'), { target: { value: 'correct-horse-1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
    fireEvent.change(await screen.findByLabelText('Code de vérification'), { target: { value: '000000' } });
    fireEvent.click(screen.getByRole('button', { name: 'Valider le code' }));

    expect((await screen.findByRole('alert')).textContent).toContain('Code invalide ou expiré.');
    expect(window.localStorage.getItem('ludmigo_token')).toBeNull();
  });
});

describe('mot de passe oublié / forgot password', () => {
  it('affiche le message neutre renvoyé par l\'API', async () => {
    mockFetch(202, { message: 'Si un compte existe pour cet email, un lien de réinitialisation vient d\'être envoyé.' });
    renderAt('/mot-de-passe-oublie');

    fireEvent.change(screen.getByLabelText('Adresse email'), { target: { value: 'nobody@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer le lien' }));

    expect((await screen.findByRole('status')).textContent).toContain('Si un compte existe pour cet email');
  });
});

describe('nouveau mot de passe / new password', () => {
  it('signale un lien incomplet quand il n\'y a pas de jeton', () => {
    renderAt('/reinitialiser-mot-de-passe');
    expect((screen.getByRole('alert')).textContent).toContain('Lien incomplet');
  });

  it('envoie le jeton et le mot de passe, puis renvoie vers la connexion', async () => {
    const fetchMock = mockFetch(204);
    renderAt('/reinitialiser-mot-de-passe?token=abc');

    fireEvent.change(screen.getByLabelText('Nouveau mot de passe'), { target: { value: 'brand-new-horse-2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer le mot de passe' }));

    await waitFor(() => expect((screen.getByTestId('location')).textContent).toContain('/connexion'));
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/auth/password/reset'),
      expect.objectContaining({ body: JSON.stringify({ token: 'abc', password: 'brand-new-horse-2' }) }),
    );
  });

  it('dit que le lien est invalide quand l\'API refuse le jeton', async () => {
    mockFetch(422, { violations: [{ propertyPath: 'token', message: 'invalid' }] });
    renderAt('/reinitialiser-mot-de-passe?token=expired');

    fireEvent.change(screen.getByLabelText('Nouveau mot de passe'), { target: { value: 'brand-new-horse-2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer le mot de passe' }));

    expect((await screen.findByRole('alert')).textContent).toContain('Ce lien est invalide ou a expiré.');
  });
});
