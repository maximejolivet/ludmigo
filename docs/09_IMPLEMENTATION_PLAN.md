# Plan d'implémentation

**En bref** : 6 étapes, dans l'ordre. Une étape ne commence pas tant que le point de contrôle de la précédente n'est pas coché. P0 = lancement. P1 = juste après. P2 = pas planifié ici.

## Ordre de livraison : par priorités

1. **P0 (lancement)** : étapes 1 à 6, plus les éléments P0 de l'étape 4.
2. **P1 (juste après)** : le reste de l'étape 4 marqué P1, et les éléments P1 de l'étape 5.
3. **P2 (évolutions)** : abonnements avec paiement en ligne, chèque cadeau. Non planifié ici.

## Étape 1 : mise en place du projet

1. Monorepo : `api/`, `web/`, `admin/`, `mobile/`, `packages/`, en npm workspaces. Déplacer le code existant dans cette structure (voir `03_ARCHITECTURE.md`, « Décisions prises »).
2. Environnement : Docker Compose pour PostgreSQL, PHP 8.5, Node.js 24 LTS.
3. Dépendances : `composer install` dans `api/`, `npm install` à la racine.
4. Squelettes : Symfony 7 et API Platform dans `api/`, Twig et Vite avec React 19 dans `web/`, Expo dans `mobile/`, paquets partagés dans `packages/`.
5. Outils qualité : PHP-CS-Fixer, PHPStan, TypeScript (`tsc`), oxlint, Vitest, Jest et PHPUnit configurés et lançables.
6. Déploiement : hébergement de préproduction relié au dépôt, en France pour l'API et le web.

**Points de contrôle** :

- [ ] `docker compose up -d db` démarre.
- [ ] `php bin/console` répond. `npm run dev -w web` affiche une page vide sur http://localhost:5173.
- [ ] `composer test`, `npm run test -w web` et `npm run test -w mobile` passent (même vides).

## Étape 2 : données et authentification

1. Entités Doctrine du schéma backend, puis migration initiale.
2. Inscription, connexion, refresh token, réinitialisation du mot de passe.
3. Rôles `ROLE_USER`, `ROLE_PLACE`, `ROLE_ADMIN`, et voters pour la propriété des ressources.
4. Fixtures : catalogue de départ, deux lieux de test, un compte administrateur.
5. Types partagés générés dans `packages/` pour les endpoints d'authentification.

**Tests** : PHPUnit pour les règles d'autorisation (un utilisateur ne modifie pas la ressource d'un autre). Tests de validation des champs.

**Point de contrôle** :

- [ ] Inscription, connexion et réinitialisation fonctionnent via l'API (vérifiées avec curl ou un client HTTP).

## Étape 3 : parcours utilisateur principal

Ordre conseillé : l'API d'abord, puis les écrans.

1. **API** : endpoints en lecture pour le catalogue (`Game`), les lieux (`Venue`) et les rencontres (`GameSession`). Puis création et participation.
2. **Web** : Accueil, carte d'exploration (E3), recherche de rencontres, détail d'une rencontre, action « Rejoindre ».
3. **Web** : créer une rencontre. Connexion depuis une action, avec retour automatique.
4. **Web sur téléphone** : mêmes parcours sur petit écran, navigation en onglets. L'application native est hors périmètre ; le squelette `mobile/` reste en place.
5. **Tests** : Vitest et Testing Library pour le web. Tests API pour la capacité (places) et les doublons de participation.

**Point de contrôle** :

- [ ] Le parcours « trouver et rejoindre une rencontre » marche sur le web (ordinateur et téléphone), avec un compte de test.

## Étape 4 : compléments de lancement, puis P1

Les points 1 à 4 complètent le lancement. Les points 5 à 11 (P1) suivent juste après. Les stories marquées 4 dans la colonne « Étape » des epics se font à cette étape.

**Lancement (P0)**

1. Emails : rencontre rejointe, quittée, annulée, rappel 24 h avant (E7).
2. Soirées récurrentes des 5 à 10 bars partenaires, rejoignables comme une rencontre (E3, E9). Au début, l'équipe les saisit elle-même avec l'outil d'administration minimal (E15-S4).
3. Profil complet, onboarding et jeux favoris (E1-S5, E2-S6). Suppression et export de compte, RGPD (E1). Signalement et modération minimale (E15-S3).
4. Messagerie de la rencontre : conversation de groupe avec notification des nouveaux messages (E13-S1, E13-S2), et messagerie privée entre l'organisateur et le lieu.

La charte graphique et les logos SVG sont dans `web/src/assets/logos/`.

**Juste après le lancement (P1)**

5. Avis et notes sur les jeux (E5).
6. Profil de lieu minimal et espace pro complet : fiche, jeux, publications, avis, rencontres du lieu (E9).
7. Blog, pages éditoriales et formulaire de contact simple (E11, E14).
8. Lien de groupe externe, export calendrier, badge « débutants bienvenus » (E13-S3, E4-S9).
9. Notifications dans l'application, et web push via la PWA (E8-S2 pour le web push).
10. Newsletter et email de bienvenue (E1-S2). Lien vers la boutique (E2-S5). Invitations à une rencontre (E4-S10).
11. Recherche par mots-clés sur la carte, et jeux suggérés par les joueurs (E3-S4, E4-S7).

**Hors périmètre** : collection personnelle (E6), gamification (E12), messagerie privée entre deux utilisateurs, application native (E8-S1), rencontres chez un particulier.

**Point de contrôle** :

- [ ] Chaque fonctionnalité a ses tests API et au moins un test d'écran.

## Étape 5 : qualité

- **Erreurs** : un seul format d'erreur API (RFC 7807). Messages côté client, sans détail technique.
- **Accessibilité** : audit clavier et lecteur d'écran sur les parcours principaux. Contraste vérifié.
- **Sécurité** :
  - contrôle de propriété sur chaque endpoint d'écriture ;
  - limitation de débit sur la connexion ;
  - revue des secrets : aucun identifiant dans le dépôt ;
  - `composer audit` et `npm audit` à chaque pull request et avant chaque mise en ligne ;
  - toute faille haute ou critique corrigée avant la mise en ligne.
- **Performance** : index vérifiés sur les filtres de recherche (`city`, `starts_at`, `game_id`). Pagination sur toutes les listes.
- **Hors ligne** : état du cache et bandeau réseau sur le web (PWA).
- **Back office et journal** : journal d'audit des actions d'administration et de toutes les suppressions. Accès réservé à `ROLE_ADMIN` (E15).
- **Analyse et SEO** : Matomo ou Plausible (sans consentement), Search Console, sitemap et balises meta (E16).
- **Responsive** : points de rupture vérifiés de 360 × 640 à 1920 × 1080 px (E10-S5).

**Point de contrôle** :

- [ ] `composer cs:check`, `composer phpstan`, `npm run lint` et `npm run build -w web` passent.

## Étape 6 : mise en ligne

1. **Plan de test** : parcours principaux et alternatifs joués en préproduction, avec un compte de test par rôle.
2. **Déploiement** : API et web en préproduction, puis en production. Pas de build mobile (application native hors périmètre).
3. **Sauvegardes** : une restauration de test **avant** la première mise en production.
4. **Retour arrière** : version précédente de l'API et du web conservée. Migrations réversibles, ou compatibles avec la version précédente.
5. **Suivi** : journal des erreurs, alertes email sur les erreurs 5xx avec Sentry. Indicateurs du PRD suivis chaque semaine.
6. **Pages légales** : CGU, mentions légales, politique de cookies, bandeau de consentement. Un juriste les valide avant la mise en ligne.
7. **Hébergement** : en France. Préproduction et production prêtes. Un VPS pour l'API et la base, au départ 2 vCPU et 4 Go de RAM, à ajuster avec les mesures de préproduction.

**Points de contrôle** :

- [ ] Tous les critères d'acceptation du PRD sont vérifiés en préproduction.
- [ ] Les pages légales sont validées, et l'hébergement en France fonctionne.
- [ ] Un retour arrière a été testé en préproduction.
- [ ] Les problèmes restants sont en issues GitHub, avec un libellé de priorité, sur le tableau du projet.

## Avant de passer à l'étape suivante

1. Lancer l'application et vérifier les critères d'acceptation de l'étape.
2. Noter les problèmes non résolus.
3. Ne pas démarrer l'étape suivante tant que le point de contrôle de la précédente n'est pas coché.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Implementation plan

**In short**: 6 steps, in order. A step does not start until the previous step's checkpoint is ticked. P0 = launch. P1 = right after. P2 = not planned here.

## Delivery order: by priorities

1. **P0 (launch)**: steps 1 to 6, plus the P0 items of step 4.
2. **P1 (right after)**: the rest of step 4 marked P1, and the P1 items of step 5.
3. **P2 (evolutions)**: subscriptions with online payment, gift card. Not planned here.

## Step 1: project setup

1. Monorepo: `api/`, `web/`, `admin/`, `mobile/`, `packages/`, with npm workspaces. Move the existing code into this layout (see `03_ARCHITECTURE.md`, "Decisions made").
2. Environment: Docker Compose for PostgreSQL, PHP 8.5, Node.js 24 LTS.
3. Dependencies: `composer install` in `api/`, `npm install` at the root.
4. Skeletons: Symfony 7 and API Platform in `api/`, Twig and Vite with React 19 in `web/`, Expo in `mobile/`, shared packages in `packages/`.
5. Quality tools: PHP-CS-Fixer, PHPStan, TypeScript (`tsc`), oxlint, Vitest, Jest and PHPUnit, configured and runnable.
6. Deployment: staging hosting linked to the repository, in France for the API and the web.

**Checkpoints**:

- [ ] `docker compose up -d db` starts.
- [ ] `php bin/console` responds. `npm run dev -w web` shows an empty page at http://localhost:5173.
- [ ] `composer test`, `npm run test -w web` and `npm run test -w mobile` pass (even when empty).

## Step 2: data and authentication

1. Doctrine entities from the backend schema, then the initial migration.
2. Sign-up, sign-in, refresh token, password reset.
3. Roles `ROLE_USER`, `ROLE_PLACE`, `ROLE_ADMIN`, and voters for resource ownership.
4. Fixtures: starter catalogue, two test venues, one administrator account.
5. Shared types generated in `packages/` for the authentication endpoints.

**Tests**: PHPUnit for the authorisation rules (a user cannot change another user's resource). Field validation tests.

**Checkpoint**:

- [ ] Sign-up, sign-in and reset work through the API (checked with curl or an HTTP client).

## Step 3: main user flow

Recommended order: the API first, then the screens.

1. **API**: read endpoints for the catalogue (`Game`), venues (`Venue`) and meetups (`GameSession`). Then creation and participation.
2. **Web**: Home, exploration map (E3), meetup search, meetup detail, "Join" action.
3. **Web**: create a meetup. Sign-in from an action, with automatic return.
4. **Web on a phone**: same flows on a small screen, tab navigation. The native app is out of scope; the `mobile/` skeleton stays in place.
5. **Tests**: Vitest and Testing Library for the web. API tests for capacity (seats) and duplicate participations.

**Checkpoint**:

- [ ] The "find and join a meetup" flow works on the web (computer and phone), with a test account.

## Step 4: launch additions, then P1

Items 1 to 4 complete the launch. Items 5 to 11 (P1) follow right after. Stories marked 4 in the "Step" column of the epics are built at this step.

**Launch (P0)**

1. Emails: meetup joined, left, cancelled, reminder 24 h before (E7).
2. Recurring evenings of the 5 to 10 partner bars, joinable like a meetup (E3, E9). At first, the team enters them itself with the minimal admin tool (E15-S4).
3. Full profile, onboarding and favourite games (E1-S5, E2-S6). Account deletion and export, GDPR (E1). Reporting and minimal moderation (E15-S3).
4. Meetup messaging: group conversation with new-message notifications (E13-S1, E13-S2), and private messaging between the organiser and the venue.

The visual identity and the SVG logos are in `web/src/assets/logos/`.

**Right after launch (P1)**

5. Reviews and ratings on games (E5).
6. Minimal venue profile and full professional area: page, games, posts, reviews, venue meetups (E9).
7. Blog, editorial pages and simple contact form (E11, E14).
8. External group link, calendar export, "beginners welcome" badge (E13-S3, E4-S9).
9. In-app notifications, and web push through the PWA (E8-S2 for web push).
10. Newsletter and welcome email (E1-S2). Link to the shop (E2-S5). Meetup invitations (E4-S10).
11. Keyword search on the map, and games suggested by players (E3-S4, E4-S7).

**Out of scope**: personal collection (E6), gamification (E12), private messaging between two users, native app (E8-S1), meetups at a private home.

**Checkpoint**:

- [ ] Every feature has its API tests and at least one screen test.

## Step 5: quality

- **Errors**: one API error format (RFC 7807). Messages shown to the user, no technical detail.
- **Accessibility**: keyboard and screen reader audit on the main flows. Contrast checked.
- **Security**:
  - ownership check on every write endpoint;
  - rate limiting on sign-in;
  - secrets review: no credentials in the repository;
  - `composer audit` and `npm audit` on every pull request and before every release;
  - any high or critical vulnerability fixed before going live.
- **Performance**: indexes checked on the search filters (`city`, `starts_at`, `game_id`). Pagination on every list.
- **Offline**: cache state and network banner on the web (PWA).
- **Back office and log**: audit log of administration actions and of every deletion. Access reserved to `ROLE_ADMIN` (E15).
- **Analytics and SEO**: Matomo or Plausible (no consent needed), Search Console, sitemap and meta tags (E16).
- **Responsive**: breakpoints checked from 360 × 640 to 1920 × 1080 px (E10-S5).

**Checkpoint**:

- [ ] `composer cs:check`, `composer phpstan`, `npm run lint` and `npm run build -w web` pass.

## Step 6: going live

1. **Test plan**: main and alternative flows played on staging, with one test account per role.
2. **Deployment**: API and web to staging, then to production. No mobile build (native app out of scope).
3. **Backups**: a restore test of the database **before** the first production release.
4. **Rollback**: previous version of the API and the web kept. Migrations reversible, or compatible with the previous version.
5. **Monitoring**: error log, email alerts on 5xx errors via Sentry. PRD indicators checked every week.
6. **Legal pages**: terms of use, legal notice, cookie policy, consent banner. A lawyer validates them before going live.
7. **Hosting**: in France, staging and production ready. One VPS for the API and the database, at first 2 vCPU and 4 GB RAM, to adjust with staging measurements.

**Checkpoints**:

- [ ] All PRD acceptance criteria are verified on staging.
- [ ] The legal pages are validated, and hosting in France works.
- [ ] A rollback has been tested on staging.
- [ ] Remaining problems are GitHub issues with a priority label, on the project board.

## Before moving to the next step

1. Run the application and check the step's acceptance criteria.
2. Note any unresolved problem.
3. Do not start the next step until the previous checkpoint is ticked.
