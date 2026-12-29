# Architecture technique

**En bref** : une seule API (Symfony) porte toute la logique. Le web et le mobile ne font qu'afficher et envoyer. Règle : une modification d'API met à jour `packages/`.

## Vue d'ensemble

```
[web React]  ──┐
               ├── API REST (Symfony 7, API Platform) ── PostgreSQL
[mobile RN, hors périmètre]  ──┘
                          └── services externes (email, push, géocodage)
```

Ludmigo est un monorepo de cinq parties :

| Dossier | Rôle | Stack |
| --- | --- | --- |
| `api/` | Source de vérité métier : API REST, règles, persistance | Symfony 7, PHP 8.5, API Platform, Doctrine, PostgreSQL |
| `web/` | Application navigateur et pages publiques | Twig, React 19, Vite, React Router, TypeScript |
| `admin/` | Back office (réservé à `ROLE_ADMIN`) | React 19, Vite, API Platform Admin, TypeScript |
| `mobile/` | Application iOS et Android (hors périmètre, squelette seulement) | React Native 0.88, Expo, TypeScript |
| `packages/` | Types, client API, hooks, validation, design tokens, utilitaires partagés | TypeScript, npm workspaces |

**Règle** : la logique métier vit seulement dans `api/`. Web et mobile affichent les données et envoient les actions de l'utilisateur. Toute modification de l'API met à jour les types dans `packages/`.

## Structure du backend (`api/`)

Déjà en place : les ressources `Game` et `User`, l'authentification JWT, la commande `app:user:promote`.
À écrire : les voters et les services métier.

1. **Ressources (API Platform)** : une ressource par entité exposée. Chacune a ses opérations (lire, créer, rejoindre, quitter).
2. **Entités (Doctrine)** : les tables décrites dans le schéma backend.
3. **Voters (Symfony)** : un voter par ressource protégée. Il vérifie le rôle et la propriété de chaque écriture. Un utilisateur ne modifie que ses rencontres et son profil.
4. **Services** : les règles qui touchent plusieurs entités. Exemples : la capacité d'une rencontre, et « une seule participation par utilisateur et par rencontre ».
5. **Erreurs** : un seul format, RFC 7807.

## Données

- Le détail (noms, champs, relations) est dans `05_BACKEND_SCHEMA.md`, section « Entités ».
- Hors ce schéma : les entités hors périmètre (collection personnelle, gamification) et le formulaire de contact.

Règles :

- Créer une migration : `php bin/console make:migration`. Relire avant chaque commit.
- **Ne jamais supprimer une colonne dans la même migration que le code qui cesse de l'utiliser.** D'abord le code, ensuite la colonne, dans une migration ultérieure.
- Suppression logique sur `User` (`deleted_at`). Les rencontres passées sont anonymisées.

## Clients

- **Web et mobile** appellent les mêmes endpoints. Chaque client a sa propre interface. Le code partagé se limite à `packages/`.
- **Navigation** : les pages publiques sont en Twig, pour l'indexation. L'espace connecté suit les écrans de l'application, avec React Router.
- **Back office** : application séparée (`admin/`, API Platform Admin), réservée à `ROLE_ADMIN`. Elle utilise la même API et le même JWT. Elle gère : catalogue, articles, pages éditoriales, modération, comptes administrateurs, journal d'audit.

## Sécurité

- **Rôles** : `ROLE_USER` (joueur), `ROLE_PLACE` (gestionnaire de lieu), `ROLE_ADMIN` (modération et catalogue).
- **Authentification** : email et mot de passe, jetons JWT avec rafraîchissement.
- **Autorisation** : voters Symfony sur chaque endpoint d'écriture.
- **Mots de passe** : hachés avec le hasher natif de Symfony.
- **Secrets** : variables d'environnement seulement. Jamais dans le dépôt.
- **Données personnelles** : RGPD (consentement, export, suppression). Emails et mots de passe ne sont jamais journalisés.
- **Journal d'audit** : chaque action d'administration et chaque suppression est tracée (acteur, date, valeurs avant et après).
- **Pages légales** : CGU, mentions légales, politique de cookies, bandeau de consentement. Un juriste les valide avant la mise en ligne.

## Intégrations

| Service | Usage | Statut |
| --- | --- | --- |
| Notifications web push (PWA) | Notifications dans le navigateur ou la PWA installée | Prévu (étape 4, P1) |
| Email transactionnel | Réinitialisation du mot de passe, notifications | Fournisseur européen (ex. Brevo) |
| Géocodage et distance | Adresses des lieux, recherche « près de chez moi » | OpenStreetMap (Nominatim) |
| Stockage de fichiers | Photos des jeux et des lieux | Stockage objet compatible S3 |
| Analyse d'audience | Matomo ou Plausible (sans consentement) et Search Console | Prévu (étape 5) |
| Affiliation boutique | Liens vers les fiches produits, suivi des clics | Prévu (étape 4) |
| Paiement (évolution) | Abonnements pros et chèque cadeau, P2 | Stripe, branché avec les abonnements |

## Environnements

| Environnement | Contenu | Statut |
| --- | --- | --- |
| Local | Docker Compose (PostgreSQL), serveurs de dev web, mobile et API | Mis en place à l'étape 1 |
| Préproduction | Mêmes services que la production, comptes de test par rôle | À mettre en place (hébergement en France pour l'API et le web) |
| Production | API et web. Hébergement en France (prévu) | À mettre en place avant la mise en production |

## Contrôles qualité

Chaque pull request vers `develop` lance les contrôles des parties touchées : PHP-CS-Fixer, PHPStan, PHPUnit, `tsc`, oxlint (back office), Vitest, Jest. Renovate tient les dépendances à jour.

## Décisions prises

- **CMS** : pas de CMS externe (WordPress, Drupal). Articles, actualités et pages éditoriales vivent dans le back office et sont stockés par l'API. Raison : une seule logique métier, un seul socle d'authentification.
- **Inscription pro** : gratuite au lancement. Les abonnements viendront après.
- **Hébergement API et base** : en France (prévu). Un VPS, au départ 2 vCPU et 4 Go de RAM.
- **Cartographie** : OpenStreetMap (Leaflet, Nominatim), sans coût à la requête.
- **Authentification** : JWT seul (email et mot de passe). Un fournisseur externe pourra venir plus tard.
- **Photos** : stockage objet compatible S3.
- **Paiement** : Stripe, pour la phase des abonnements. Aucun paquet de paiement avant cette phase. Il sera alors validé avec le porteur du projet.
- **Base** : PostgreSQL seulement. MariaDB est retiré pendant la migration.
- **Monorepo** : `web/`, `admin/`, `mobile/`, `api/`, `packages/`, en npm workspaces.
- **Rendu web** : Twig pour les pages publiques. React pour les interactions et l'espace connecté.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Technical architecture

**In short**: one Symfony API holds all the logic. Web and mobile only display and send. Rule: any API change updates `packages/`.

## Overview

```
[React web]  ──┐
               ├── REST API (Symfony 7, API Platform) ── PostgreSQL
[RN mobile, out of scope]  ──┘
                          └── external services (email, push, geocoding)
```

Ludmigo is a monorepo of five parts:

| Folder | Role | Stack |
| --- | --- | --- |
| `api/` | Business source of truth: REST API, rules, persistence | Symfony 7, PHP 8.5, API Platform, Doctrine, PostgreSQL |
| `web/` | Browser app and public pages | Twig, React 19, Vite, React Router, TypeScript |
| `admin/` | Back office (reserved for `ROLE_ADMIN`) | React 19, Vite, API Platform Admin, TypeScript |
| `mobile/` | iOS and Android app (out of scope, skeleton only) | React Native 0.88, Expo, TypeScript |
| `packages/` | Types, API client, hooks, validation, design tokens, utilities shared by web and mobile | TypeScript, npm workspaces |

**Rule**: business logic lives only in `api/`. Web and mobile display data and send user actions. Any API change updates the types in `packages/`.

## Backend structure (`api/`)

Already in place: the `Game` and `User` resources, JWT authentication, the `app:user:promote` command.
Still to write: the voters and the business services.

1. **Resources (API Platform)**: one resource per entity exposed. Each has its operations (read, create, join, leave).
2. **Entities (Doctrine)**: the tables described in the backend schema.
3. **Voters (Symfony)**: one voter per protected resource. It checks the role and ownership of every write. A user edits only their own meetups and profile.
4. **Services**: rules that touch several entities. Examples: a meetup's capacity, and "one participation per user per meetup".
5. **Errors**: one format, RFC 7807.

## Data

- Details (names, fields, relations) are in `05_BACKEND_SCHEMA.md`, section "Entities".
- Not in that schema: out-of-scope entities (personal collection, gamification) and the contact form.

Rules:

- Create a migration with `php bin/console make:migration`. Review it before every commit.
- **Never drop a column in the same migration as the code that stops using it.** Code first, column in a later migration.
- Soft delete on `User` (`deleted_at`). Past meetups are anonymised.

## Clients

- **Web and mobile** call the same endpoints. Each has its own interface. Shared code is limited to `packages/`.
- **Navigation**: public pages are in Twig, for indexing. The logged-in area follows the app screens, with React Router.
- **Back office**: separate app (`admin/`, API Platform Admin), reserved for `ROLE_ADMIN`. It uses the same API and the same JWT. It manages: catalogue, articles, editorial pages, moderation, administrator accounts, audit log.

## Security

- **Roles**: `ROLE_USER` (player), `ROLE_PLACE` (venue manager), `ROLE_ADMIN` (moderation and catalogue).
- **Authentication**: email and password, JWT tokens with refresh.
- **Authorisation**: Symfony voters on every write endpoint.
- **Passwords**: hashed with Symfony's native hasher.
- **Secrets**: environment variables only. Never in the repository.
- **Personal data**: GDPR (consent, export, deletion). Emails and passwords are never logged.
- **Audit log**: every administration action and every deletion is traced (actor, date, before and after values).
- **Legal pages**: terms of use, legal notice, cookie policy, consent banner. A lawyer validates them before going live.

## Integrations

| Service | Use | Status |
| --- | --- | --- |
| Web push notifications (PWA) | Notifications in the browser or the installed PWA | Planned (step 4, P1) |
| Transactional email | Password reset, notifications | European provider (e.g. Brevo) |
| Geocoding and distance | Venue addresses, "near me" search | OpenStreetMap (Nominatim) |
| File storage | Game and venue photos | S3-compatible object storage |
| Analytics | Matomo or Plausible (no consent needed) and Search Console | Planned (step 5) |
| Shop affiliation | Links to product pages, click tracking | Planned (step 4) |
| Payment (evolution) | Pro subscriptions and gift card, P2 | Stripe, plugged in with the subscriptions |

## Environments

| Environment | Contents | Status |
| --- | --- | --- |
| Local | Docker Compose (PostgreSQL), web, mobile and API dev servers | Set up in step 1 |
| Staging | Same services as production, test accounts per role | To set up (hosting in France for the API and the web) |
| Production | API and web. Hosting in France (planned) | To set up before going live |

## Quality checks

Every pull request to `develop` runs the checks for the parts it touches: PHP-CS-Fixer, PHPStan, PHPUnit, `tsc`, oxlint (back office), Vitest, Jest. Renovate keeps dependencies up to date.

## Decisions made

- **CMS**: no external CMS (WordPress, Drupal). Articles, news and editorial pages live in the back office and are stored by the API. Reason: one business logic, one authentication base.
- **Pro sign-up**: free at launch. Subscriptions come later.
- **API and database hosting**: in France (planned). One VPS, 2 vCPU and 4 GB RAM to start.
- **Mapping**: OpenStreetMap (Leaflet, Nominatim), no per-request cost.
- **Authentication**: JWT only (email and password). An external provider may come later.
- **Photos**: S3-compatible object storage.
- **Payment**: Stripe, for the subscription phase. No payment package before that phase. It is then validated with the project owner.
- **Database**: PostgreSQL only. MariaDB is removed during the migration.
- **Monorepo**: `web/`, `admin/`, `mobile/`, `api/`, `packages/`, with npm workspaces.
- **Web rendering**: Twig for public pages. React for interactions and the logged-in area.
