import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { authRoutes } from './routes';

// Page compte : appels authentifiés simulés par URL et méthode
// Account page: authenticated calls simulated by URL and method
type Reply = { status: number; body?: unknown };

function mockApi(replies: Record<string, Reply>) {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    const key = `${init?.method ?? 'GET'} ${new URL(url, 'http://x').pathname}`;
    const reply = replies[key];
    if (!reply) throw new Error(`no mock for ${key}`);
    return {
      ok: reply.status >= 200 && reply.status < 300,
      status: reply.status,
      json: async () => reply.body ?? null,
      text: async () => JSON.stringify(reply.body ?? null),
    } as unknown as Response;
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

const PROFILE = { id: '1', email: 'ada@example.com', pseudo: 'ada', city: 'Lyon', createdAt: '2026-12-01T10:00:00+00:00' };

function renderAccount() {
  function Here() {
    return <p data-testid="location">{useLocation().pathname}</p>;
  }
  return render(
    <MemoryRouter initialEntries={['/compte']}>
      <Routes>
        {authRoutes}
        <Route path="/explorer" element={<p>Explorer</p>} />
        <Route path="/" element={<p>Accueil</p>} />
      </Routes>
      <Here />
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe('page compte / account page', () => {
  it('renvoie vers la connexion sans session', async () => {
    renderAccount();
    await waitFor(() => expect(screen.getByTestId('location').textContent).toBe('/connexion'));
  });

  it('charge le profil et enregistre le nouveau pseudo', async () => {
    window.localStorage.setItem('ludmigo_token', 'jwt');
    mockApi({
      'GET /api/me': { status: 200, body: PROFILE },
      'PATCH /api/me': { status: 200, body: { ...PROFILE, pseudo: 'ada_l' } },
    });
    renderAccount();

    const pseudo = (await screen.findByLabelText('Pseudo')) as HTMLInputElement;
    expect(pseudo.value).toBe('ada');
    fireEvent.change(pseudo, { target: { value: 'ada_l' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enregistrer le profil' }));

    expect(await screen.findByRole('status')).toBeTruthy();
    expect(pseudo.value).toBe('ada_l');
  });

  it('change le mot de passe puis renvoie vers la connexion', async () => {
    window.localStorage.setItem('ludmigo_token', 'jwt');
    window.localStorage.setItem('ludmigo_refresh_token', 'refresh');
    mockApi({
      'GET /api/me': { status: 200, body: PROFILE },
      'POST /api/me/password': { status: 204 },
    });
    renderAccount();

    fireEvent.change(await screen.findByLabelText('Mot de passe actuel'), { target: { value: 'Correct-horse-1' } });
    fireEvent.change(screen.getByLabelText('Nouveau mot de passe'), { target: { value: 'Brand-new-horse-2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Changer le mot de passe' }));

    await waitFor(() => expect(screen.getByTestId('location').textContent).toBe('/connexion'));
    expect(window.localStorage.getItem('ludmigo_token')).toBeNull();
  });

  it('refuse la suppression avec un mauvais mot de passe', async () => {
    window.localStorage.setItem('ludmigo_token', 'jwt');
    mockApi({
      'GET /api/me': { status: 200, body: PROFILE },
      'DELETE /api/me': { status: 422, body: { violations: [{ propertyPath: 'password', message: 'The password is incorrect.' }] } },
    });
    renderAccount();

    fireEvent.change(await screen.findByLabelText('Mot de passe'), { target: { value: 'wrong-password-1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Supprimer définitivement mon compte' }));

    expect((await screen.findByText('Mot de passe incorrect.')).textContent).toContain('Mot de passe incorrect.');
    expect(screen.getByLabelText('Mot de passe').getAttribute('aria-invalid')).toBe('true');
    expect(window.localStorage.getItem('ludmigo_token')).toBe('jwt');
  });
});
