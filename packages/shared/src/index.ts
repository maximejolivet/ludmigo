// Code partagé entre web et mobile (types, client API, validation)
// Code shared between web and mobile (types, API client, validation)
export const APP_NAME = 'Ludmigo';

// Compte utilisateur vu par l'administration, sans mot de passe (api/src/Entity/User.php)
// User account as seen by the administration, without password (api/src/Entity/User.php)
export interface AdminUser {
  id: string;
  email: string;
  roles: string[];
  pseudo: string;
  city: string | null;
  createdAt: string;
  deletedAt: string | null;
}
