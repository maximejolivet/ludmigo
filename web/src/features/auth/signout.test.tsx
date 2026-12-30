import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { authRoutes } from './routes';

// Déconnexion : révocation côté serveur puis session locale effacée
// Sign-out: server-side revocation, then the local session is cleared
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe('déconnexion / sign-out', () => {
  it('révoque le refresh token puis efface la session', async () => {
    window.localStorage.setItem('ludmigo_token', 'jwt');
    window.localStorage.setItem('ludmigo_refresh_token', 'refresh');
    const fetchMock = vi.fn(async () => ({ ok: true, status: 204 }) as unknown as Response);
    vi.stubGlobal('fetch', fetchMock);

    function Here() {
      return <p data-testid="location">{useLocation().pathname}</p>;
    }
    render(
      <MemoryRouter initialEntries={['/deconnexion']}>
        <Routes>
          {authRoutes}
          <Route path="/" element={<p>Accueil</p>} />
        </Routes>
        <Here />
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByTestId('location').textContent).toBe('/'));
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/auth/logout'),
      expect.objectContaining({ body: JSON.stringify({ refresh_token: 'refresh' }) }),
    );
    expect(window.localStorage.getItem('ludmigo_token')).toBeNull();
    expect(window.localStorage.getItem('ludmigo_refresh_token')).toBeNull();
  });

  it('efface la session même si le serveur ne répond pas', async () => {
    window.localStorage.setItem('ludmigo_token', 'jwt');
    window.localStorage.setItem('ludmigo_refresh_token', 'refresh');
    vi.stubGlobal('fetch', vi.fn(async () => {
      throw new TypeError('network');
    }));

    render(
      <MemoryRouter initialEntries={['/deconnexion']}>
        <Routes>{authRoutes}<Route path="/" element={<p>Accueil</p>} /></Routes>
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByText('Accueil')).toBeTruthy());
    expect(window.localStorage.getItem('ludmigo_token')).toBeNull();
  });
});
