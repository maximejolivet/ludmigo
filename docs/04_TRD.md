# Document d'exigences techniques (TRD)

**En bref** : web en React, API en Symfony, base PostgreSQL seule, hébergement en France, cartes OpenStreetMap. Les choix et leurs alternatives écartées sont dans le tableau en bas.

## Plateformes

1. **Web** : application React dans le navigateur, sur ordinateur et mobile.
2. **PWA** : le site s'installe sur téléphone, avec notifications web (P1).
3. **Mobile natif** : React Native (Expo) pour iOS et Android. Hors périmètre.
4. **API** : backend Symfony, utilisé par le web et le mobile.

## Frontend et hébergement

- **Web** : Twig pour les pages publiques (indexables, rendues par Symfony). React 19, TypeScript, Vite et React Router pour les interactions et l'espace connecté. Vite compile les assets, servis par Symfony.
- **Mobile** : React Native 0.88 avec Expo, TypeScript. Hors périmètre : seul le squelette reste. Builds EAS et publication sur App Store et Google Play viendront après le web.
- **Environnement d'exécution** : Node.js 24 LTS pour les outils de build et le mobile.

## Backend et base de données

- **Framework** : Symfony 7 sur PHP 8.5. API Platform pour l'exposition REST (JSON). Doctrine ORM.
- **Base** : PostgreSQL 17 seulement, via `DATABASE_URL`. En local : Docker Compose (`make db-up`). Migrations Doctrine relues avant chaque commit.
- **API** :
  - listes paginées ; le client choisit `itemsPerPage`, plafonné à 50 ;
  - filtres jeux : `name` (partiel) et `difficulty` (exact), tri par `name` ou `createdAt` ;
  - filtre utilisateurs : `exists[deletedAt]`.
- **Hébergement de production** : en France (prévu par le business plan).
- **Stockage des fichiers** (photos de jeux et de lieux) : stockage objet compatible S3.

## Authentification et rôles

- **Méthode** : email et mot de passe, jetons JWT, réinitialisation par email.
- **Rôles** :
  - `ROLE_USER` : joueur (créer une rencontre, rejoindre, noter, gérer son profil)
  - `ROLE_PLACE` : responsable de lieu (gérer son lieu et ses horaires)
  - `ROLE_ADMIN` : modération et catalogue

## Services externes

- **Notifications** : email transactionnel au lancement, via un fournisseur européen (ex. Brevo). Web push via la PWA (P1). Expo Push Notifications viendra avec l'application native.
- **Cartes et géolocalisation** : OpenStreetMap, bibliothèque libre (ex. Leaflet), géocodage par Nominatim (recherche par distance, adresses des lieux). Sans coût à la requête.
- **Identifiants** : variables d'environnement seulement, jamais dans le dépôt. Les comptes chez les fournisseurs appartiennent au porteur du projet.

## Architecture

```
[web React] ──┐
              ├── API REST (Symfony, API Platform) ── PostgreSQL
[mobile RN, hors périmètre] ──┘
                         └── services externes (email, push, géocodage)
```

- **Une seule source de vérité** : la logique métier vit dans `api/`. Web et mobile n'affichent et n'envoient que des données.
- `packages/` contient : client API généré depuis OpenAPI, types, hooks, validation Zod, design tokens, utilitaires.
- Toute modification de l'API met à jour les types dans `packages/`.

## Sécurité et confidentialité

- **Données personnelles** : nom, pseudo, email, localisation approximative. Aucune localisation précise au-delà de l'adresse d'un lieu.
- **Contrôle d'accès** : chaque endpoint vérifie le rôle et la propriété de la ressource. Un utilisateur ne modifie que ses rencontres et son profil.
- **Mots de passe** : hachage natif Symfony (`auto`). Jamais en clair.
- **Conservation** : suppression du compte sur demande, avec anonymisation des rencontres passées.
- **Conformité** : RGPD (consentement, export, suppression).
- **Transport** : HTTPS uniquement.
- **Documentation de l'API** :
  - `/api/docs` (page lisible, Swagger) : interdite en production, même aux administrateurs (`app.docs_ui_access`).
  - `/api`, `/api/docs.jsonld` et les contextes Hydra (utilisés par le back office) : réservés à `ROLE_ADMIN` (`app.docs_access`).
  - Tout est public seulement en dev et en test.
- **Conteneurs** :
  - images API (FrankenPHP) et web (nginx-unprivileged) : sans root, port 8080, épinglées par digest ;
  - clés JWT montées depuis le Secret `ludmigo-jwt`, jamais dans l'image ;
  - système de fichiers en lecture seule, NetworkPolicy, jeton de compte de service désactivé (`docker/`, `k8s/`).

## Pages légales et cookies

- **Pages obligatoires** : CGU, mentions légales, politique de confidentialité, politique de cookies. Les CGV viendront avec les abonnements (évolution).
- **Cookies** : bandeau au premier accès. Aucun cookie non essentiel avant acceptation. Refuser doit être aussi simple qu'accepter. Conservation : 13 mois maximum.
- **Analyse d'audience** : Matomo ou Plausible (sans consentement, sans cookie de suivi), et Search Console.
- **Validation** : un juriste rédige ou relit les textes avant la mise en ligne.
- **Marque et domaines** : dépôt INPI prévu (business plan). `ludmigo.fr` et `ludmigo.com` déjà achetés.

## Objectifs de performance et de fiabilité

- **Temps de réponse API** : p95 sous 300 ms sur les endpoints de lecture.
- **Disponibilité** : 99,5 %, hors maintenance planifiée.
- **Sauvegardes** : une base par jour, conservée 30 jours. Test de restauration chaque mois.

## Environnements et mise en production

- **Domaines** : `ludmigo.fr` (site et public français), `ludmigo.com` (site international).
- **Local** :
  - Docker Compose pour PostgreSQL, `npm run dev -w web`, `npm run start -w mobile`, `php bin/console` pour l'API.
  - `make dev` lance : la base, le proxy local http://ludmigo.test (Caddy : `/api` vers l'API, `/admin` vers le back office), l'API, le web et le back office.
- **Préproduction** : hébergement en France pour l'API et le web. Symfony sert les pages Twig et les assets React compilés.
- **Production** : hébergement en France.
- **CI/CD** : lint, tests et analyses à chaque pull request vers `develop`. Renovate gère les mises à jour (déjà configuré).
- **Branches** : `develop` comme branche d'intégration. `feature/<sujet>` et `fix/<sujet>`. Commits Conventional Commits.

## Décisions techniques clés et compromis

| Décision | Raison | Alternative écartée |
| --- | --- | --- |
| API unique Symfony pour web et mobile | Une seule logique métier, pas de duplication | Backend séparé par plateforme |
| Types TypeScript partagés via `packages/` | Éviter les écarts entre API et clients | Types écrits à la main dans chaque app |
| React Native (Expo) pour le mobile | Un seul langage (TypeScript) avec le web | Applications natives Swift et Kotlin |
| PostgreSQL seul | Un seul moteur à tester, sauvegarder, exploiter ; Doctrine garde la portabilité | MariaDB ou PostgreSQL au choix |
| Interfaces web et mobile séparées | UI adaptée à chaque plateforme, peu de code partagé | Un seul code multiplateforme web et mobile |
| Phosphor Icons | Une seule bibliothèque web et mobile, style cohérent, choisie par le porteur du projet | Lucide, autres bibliothèques |
| Pas de CMS externe (WordPress, Drupal) | Une seule logique métier et un seul socle d'authentification ; le back office suffit | Un CMS séparé |
| Analyse sans consentement | RGPD et règles cookies respectés, pas de cookie de suivi | Analyse active par défaut avec cookies |
| Hébergement en France | Données en France, prévu par le business plan | Hébergeur hors UE |
| Rendu Twig des pages publiques | Pages indexables, lisibles sans JavaScript | SPA React pour tout le site |
| npm workspaces | Paquets partagés et applications dans un seul dépôt | Autre gestionnaire de paquets monorepo |

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Technical Requirements Document (TRD)

**In short**: React for the web, Symfony for the API, PostgreSQL only, hosting in France, OpenStreetMap maps. The choices and the rejected alternatives are in the table at the bottom.

## Platforms

1. **Web**: React app in the browser, on desktop and mobile.
2. **PWA**: the site installs on a phone, with web notifications (P1).
3. **Native mobile**: React Native (Expo) for iOS and Android. Out of scope.
4. **API**: Symfony backend, used by web and mobile.

## Frontend and hosting

- **Web**: Twig for public pages (indexable, rendered by Symfony). React 19, TypeScript, Vite and React Router for interactions and the logged-in area. Vite compiles the assets, served by Symfony.
- **Mobile**: React Native 0.88 with Expo, TypeScript. Out of scope: only the skeleton stays. EAS builds and publication on the App Store and Google Play come after the web.
- **Runtime**: Node.js 24 LTS for build tools and mobile.

## Backend and database

- **Framework**: Symfony 7 on PHP 8.5. API Platform for REST (JSON). Doctrine ORM.
- **Database**: PostgreSQL 17 only, via `DATABASE_URL`. Locally: Docker Compose (`make db-up`). Doctrine migrations are reviewed before every commit.
- **API**:
  - lists are paginated; the client sets `itemsPerPage`, capped at 50;
  - game filters: `name` (partial) and `difficulty` (exact), sorted by `name` or `createdAt`;
  - user filter: `exists[deletedAt]`.
- **Production hosting**: in France (planned by the business plan).
- **File storage** (game and venue photos): S3-compatible object storage.

## Authentication and roles

- **Method**: email and password, JWT tokens, reset by email.
- **Roles**:
  - `ROLE_USER`: player (create a meetup, join, rate, manage their profile)
  - `ROLE_PLACE`: venue manager (manage their venue and its hours)
  - `ROLE_ADMIN`: moderation and catalogue

## External services

- **Notifications**: transactional email at launch, through a European provider (e.g. Brevo). Web push via the PWA (P1). Expo Push Notifications come with the native app.
- **Maps and geolocation**: OpenStreetMap, a free map library (e.g. Leaflet), geocoding by Nominatim (distance search, venue addresses). No per-request cost.
- **Credentials**: environment variables only, never in the repository. Provider accounts belong to the project owner.

## Architecture

```
[React web] ──┐
              ├── REST API (Symfony, API Platform) ── PostgreSQL
[RN mobile, out of scope] ──┘
                         └── external services (email, push, geocoding)
```

- **One source of truth**: business logic lives in `api/`. Web and mobile only display and send data.
- `packages/` holds: API client generated from OpenAPI, types, hooks, Zod validation, design tokens, utilities.
- Any API change updates the types in `packages/`.

## Security and privacy

- **Personal data**: name, nickname, email, approximate location. No precise location is stored beyond a venue's address.
- **Access control**: every endpoint checks the role and ownership of the resource. A user edits only their own meetups and profile.
- **Passwords**: native Symfony hashing (`auto`). Never in clear text.
- **Retention**: account deletion on request, with anonymisation of past meetups.
- **Compliance**: GDPR (consent, export, deletion).
- **Transport**: HTTPS only.
- **API documentation**:
  - `/api/docs` (readable page, Swagger): forbidden in production, even for administrators (`app.docs_ui_access`).
  - `/api`, `/api/docs.jsonld` and the Hydra contexts (the back office needs them): reserved for `ROLE_ADMIN` (`app.docs_access`).
  - Everything is public only in dev and test.
- **Containers**:
  - API (FrankenPHP) and web (nginx-unprivileged) images: no root, port 8080, pinned by digest;
  - JWT keys mounted from the `ludmigo-jwt` Secret, never in the image;
  - read-only filesystem, NetworkPolicy, service account token disabled (`docker/`, `k8s/`).

## Legal pages and cookies

- **Required pages**: terms of use, legal notice, privacy policy, cookie policy. Terms of sale come with subscriptions (evolution).
- **Cookies**: banner on first visit. No non-essential cookie before acceptance. Refusing must be as easy as accepting. Retention: 13 months at most.
- **Analytics**: Matomo or Plausible (no consent needed, no tracking cookie), and Search Console.
- **Validation**: a lawyer writes or reviews the texts before going live.
- **Brand and domains**: INPI trademark filing planned (business plan). `ludmigo.fr` and `ludmigo.com` already bought.

## Performance and reliability targets

- **API response time**: p95 under 300 ms on read endpoints.
- **Availability**: 99.5%, excluding planned maintenance.
- **Backups**: one database backup per day, kept 30 days. Restore test every month.

## Environments and release

- **Domains**: `ludmigo.fr` (French site and public), `ludmigo.com` (international site).
- **Local**:
  - Docker Compose for PostgreSQL, `npm run dev -w web`, `npm run start -w mobile`, `php bin/console` for the API.
  - `make dev` starts: the database, the local proxy http://ludmigo.test (Caddy: `/api` to the API, `/admin` to the back office), the API, the web app and the back office.
- **Staging**: hosting in France for the API and the web. Symfony serves the Twig pages and the compiled React assets.
- **Production**: hosting in France.
- **CI/CD**: lint, tests and analyses on every pull request to `develop`. Renovate handles dependency updates (already configured).
- **Branches**: `develop` is the integration branch. `feature/<topic>` and `fix/<topic>`. Conventional Commits.

## Key technical decisions and trade-offs

| Decision | Reason | Discarded alternative |
| --- | --- | --- |
| Single Symfony API for web and mobile | One business logic, no duplication | A separate backend per platform |
| TypeScript types shared through `packages/` | Avoid gaps between the API and the clients | Types written by hand in each app |
| React Native (Expo) for mobile | One language (TypeScript) shared with the web | Native Swift and Kotlin apps |
| PostgreSQL only | One engine to test, back up, operate; Doctrine keeps portability | MariaDB or PostgreSQL, either one |
| Separate web and mobile interfaces | UI adapted to each platform, little shared code | One cross-platform codebase for web and mobile |
| Phosphor Icons | One library for web and mobile, consistent style, chosen by the project owner | Lucide, other icon libraries |
| No external CMS (WordPress, Drupal) | One business logic, one authentication base; the back office is enough | A separate CMS |
| Analytics with no consent needed | GDPR and cookie rules respected, no tracking cookie | Analytics active by default with cookies |
| Hosting in France | Data in France, planned by the business plan | A host outside the EU |
| Twig rendering of public pages | Indexable pages, readable without JavaScript | A React SPA for the whole site |
| npm workspaces | Shared packages and apps in one repository | Another monorepo package manager |
