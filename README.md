![PHP](https://img.shields.io/badge/PHP-8.5-777BB4)
![Node.js](https://img.shields.io/badge/Node.js-24-5FA04E)
![Symfony](https://img.shields.io/badge/Symfony-7-000000)
![React](https://img.shields.io/badge/React-19-61DAFB)
![React Native](https://img.shields.io/badge/React%20Native-0.88-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6)
![MariaDB](https://img.shields.io/badge/MariaDB-10.11-003545)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Kustomize-326CE5)

---

<div align="center">

<img src=".github/assets/logo-baseline-ludmigo-couleur-noir.svg" alt="Ludmigo" height="80" align="middle">
&nbsp;&nbsp;&nbsp;&nbsp;
<img src=".github/assets/logo-ludmigo-people-noir.svg" alt="Ludmigo, les joueurs" height="80" align="middle">
&nbsp;&nbsp;&nbsp;&nbsp;
<a href="https://maxime.bzh"><img src="https://www.maxime.bzh/maxime-black.svg" alt="Maxime" height="80" align="middle"></a>
&nbsp;&nbsp;&nbsp;&nbsp;
<a href="https://github.com/maximejolivet"><img src="https://wsrv.nl/?url=github.com/maximejolivet.png&w=160&h=160&fit=cover&mask=circle" alt="maximejolivet" width="80" height="80" align="middle"></a>

<br>

</div>

# Ludmigo | Démocratisons le jeu !

Ludmigo est une plateforme communautaire pour partager et découvrir les jeux de société,
et faciliter la rencontre entre joueurs et lieux de jeu.

Débutant ou joueur confirmé, peu importe : ce qui compte, c'est l'envie de partager un moment
convivial autour d'un jeu. Les rencontres peuvent avoir lieu dans les espaces dédiés déjà présents
dans une ville, ou dans des bars que nous accompagnons pour développer ce service dans leur établissement.

## Périmètre du lancement

- Lancement dans la grande région Ouest pour l'instant ; le projet ne couvre que la France.
- Utilisation gratuite pour les joueurs.
- Inscription gratuite pour les lieux (bars, ludothèques, associations, boutiques) au lancement.
- Les abonnements professionnels avec paiement en ligne et le chèque cadeau sont prévus dans une évolution ultérieure.

## Documentation

Les documents de conception sont dans `docs/` : brief projet, PRD, architecture, TRD, schéma backend, MCD, parcours, UI/UX, epics, plan d'implémentation et Kanban. Ils sont écrits en français, suivis de leur traduction anglaise.

## Stack technique

| Couche                     | Technologies                                                                            |
| -------------------------- | --------------------------------------------------------------------------------------- |
| **Backend (API)**          | [Symfony](https://symfony.com) 7, PHP 8.5, API Platform, Doctrine ORM                   |
| **Base de données**        | PostgreSQL 17 (cible ; MariaDB 10 en local jusqu'à la migration)                                                  |
| **Web (frontend)**         | [React](https://react.dev) 19, TypeScript, Vite, React Router                           |
| **Back office**            | React 19, Vite, Tailwind CSS 4, API Platform Admin (react-admin), interface en français |
| **Mobile (iOS & Android)** | [React Native](https://reactnative.dev) (Expo), TypeScript                              |
| **Client API partagé**     | Types TypeScript générés depuis l'API, partagés entre web et mobile                     |
| **Tests**                  | PHPUnit (API), Vitest + Testing Library (web), Vitest (back office), Jest (mobile)      |
| **Environnement local**    | Docker Compose                                                                          |

L'API Symfony expose les données via une API REST (JSON). Les applications web et mobile
consomment cette même API, ce qui garantit une logique métier unique.

## Architecture

```
ludmigo/
├── api/        # Backend Symfony (API REST, authentification, métier)
├── web/        # Application Twig + React (navigateur)
├── admin/      # Back office React (API Platform Admin, ROLE_ADMIN)
├── mobile/     # Application React Native (iOS & Android)
├── packages/   # Code partagé entre web et mobile (client API, types, hooks, validation, design tokens, utilitaires)
├── docker/     # Images Docker (api, web, mobile) et proxy local (Caddy)
├── k8s/        # Manifestes Kubernetes (Kustomize)
├── docs/       # Documents de conception
├── docker-compose.yml  # Services locaux (PostgreSQL cible, MariaDB actuel, proxy local)
├── Makefile    # Commandes de développement (make help)
└── README.md
```

Principes :

- **Une seule source de vérité** : la logique métier vit dans `api/`. Web et mobile n'affichent
  et n'envoient que des données.
- **Contrats typés** : les réponses de l'API sont typées côté front via `packages/`, pour éviter
  les écarts entre le backend et les clients.
- **Mobile et web séparés** : deux applications distinctes, avec un code partagé minimal
  (logique, types, validations) et une UI spécifique à chaque plateforme.

> Le dépôt contient la documentation de conception (`docs/`) et le code de départ : API Symfony, web, back office, mobile (squelette) et configuration de déploiement.

## Prérequis

- [PHP](https://www.php.net) 8.5 avec les extensions requises par Symfony
- [Composer](https://getcomposer.org) 2
- [Docker](https://www.docker.com) (Docker Desktop ou Docker Engine avec Compose) pour MariaDB ou PostgreSQL (avec [Colima](https://github.com/abiosoft/colima), `make` le démarre s'il est arrêté)
- [Node.js](https://nodejs.org) 24 LTS et npm
- Pour le mobile :
  - macOS avec [Xcode](https://developer.apple.com/xcode/) (simulateur iOS)
  - [Android Studio](https://developer.android.com/studio) (émulateur Android)
  - Un compte [Expo](https://expo.dev) si vous utilisez EAS pour les builds

## Installation

Démarrage rapide avec `make` : `make setup` (première fois : dépendances, `/etc/hosts`, base de données, migrations), puis `make dev` (base, proxy local, API, web et back office). `make urls` affiche les adresses et `make help` liste toutes les commandes.

- Web : http://ludmigo.test
- API : http://ludmigo.test/api (documentation : `/api/docs`, publique en dev, interdite en production)
- Back office : http://ludmigo.test/admin (accès direct : http://localhost:5174/admin/, compte `ROLE_ADMIN` requis, voir `app:user:promote` plus bas)

Étapes détaillées :

```bash
# 1. Clone the repository
# 1. Cloner le dépôt
git clone git@github.com:<organisation>/ludmigo.git
cd ludmigo

# 2. Start the database (MariaDB by default; PostgreSQL: make db-up DB=postgres)
# 2. Démarrer la base de données (MariaDB par défaut ; PostgreSQL : make db-up DB=postgres)
docker compose up -d db

# 3. Install and configure the API
# 3. Installer et configurer l'API
cd api
composer install
# Copy the env file, then adjust the variables if needed
# Copier le fichier d'environnement, puis adapter les variables si besoin
cp .env .env.local
# Générer les clés JWT (passphrase : JWT_PASSPHRASE de .env.local)
# Generate the JWT keys (passphrase: JWT_PASSPHRASE from .env.local)
php bin/console lexik:jwt:generate-keypair
# Installer les assets de la documentation Swagger UI
# Install the Swagger UI documentation assets
php bin/console assets:install public --symlink --relative
php bin/console doctrine:database:create --if-not-exists
php bin/console doctrine:migrations:migrate --no-interaction
# Promouvoir un compte existant en administrateur (back office)
# Promote an existing account to administrator (back office)
php bin/console app:user:promote <email>

# 4. Install JavaScript dependencies (workspaces)
# 4. Installer les dépendances JavaScript (workspaces)
cd ..
npm install

# 5. Start the web app (http://localhost:5173)
# 5. Lancer le web (http://localhost:5173)
npm run dev -w web

# 6. Start the mobile app, then press 'i' (iOS) or 'a' (Android)
# 6. Lancer le mobile, puis 'i' (iOS) ou 'a' (Android)
npm run start -w mobile
```

## Commandes utiles

| Action                                           | Commande                                                                     |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| Démarrer la base de données                      | `docker compose up -d db` (MariaDB) ou `make db-up DB=postgres` (PostgreSQL) |
| Arrêter la base de données                       | `docker compose stop db` ou `make db-down DB=postgres`                       |
| Console Symfony (dans `api/`)                    | `php bin/console`                                                            |
| Créer une migration                              | `php bin/console make:migration`                                             |
| Appliquer les migrations                         | `php bin/console doctrine:migrations:migrate`                                |
| Lint PHP (PHP-CS-Fixer)                          | `composer cs:check`                                                          |
| Analyse statique PHP (PHPStan)                   | `composer phpstan`                                                           |
| Build web                                        | `npm run build -w web`                                                       |
| Lint JS/TS                                       | `npm run lint` (`tsc` ; `tsc` + `oxlint` pour le back office)                |
| Lancer le back office                            | `npm run dev -w admin` (http://localhost:5174/admin/)                        |
| Tout lancer (base, proxy, API, web, back office) | `make dev`                                                                   |
| Tous les tests / tous les linters                | `make test` / `make lint`                                                    |
| Lancer le mobile                                 | `npm run start -w mobile`                                                    |
| Build iOS / Android (EAS)                        | `npx eas build --platform ios` / `--platform android`                        |

## Tests

```bash
# API (PHPUnit, from api/)
# API (PHPUnit, depuis api/)
composer test

# Web (Vitest)
npm run test -w web

# Back office (Vitest)
npm run test -w admin

# Mobile (Jest)
npm run test -w mobile

# Tout lancer / Run everything
make test
```

## Contribuer

1. Créez une branche depuis `develop` : `feature/<sujet>` ou `fix/<sujet>`.
2. Suivez la convention [Conventional Commits](https://www.conventionalcommits.org) :
   `feat(api): ...`, `fix(web): ...`, `docs(readme): ...`.
3. Vérifiez que les tests et les linters passent avant d'ouvrir une Pull Request vers `develop`.
4. Une modification d'API doit être accompagnée de la mise à jour des types partagés dans `packages/`.
5. Les commentaires et la documentation s'écrivent en français, suivis de leur traduction anglaise.
6. Notez tout changement visible dans `CHANGELOG.md` (section « Non publié ») : la page « Nouveautés » du back office l'affiche.

## Licence

Ce projet est sous licence MIT (voir le fichier `LICENSE`).

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Ludmigo | Let's democratise board gaming!

Ludmigo is a community platform for sharing and discovering board games, and for making it easier for players to meet and play at game venues.

Beginner or experienced player, it doesn't matter: what counts is the wish to share a friendly moment around a game. Meetups can take place in the dedicated spaces already present in a city, or in bars we support to develop this service in their venue.

## Scope of launch

- Launch in the Grand Ouest region for now; the project covers France only.
- Free for players.
- Free sign-up for venues (bars, game libraries, associations, shops) at launch.
- Professional subscriptions with online payment and the gift card are planned as a later evolution.

## Documentation

The design documents are in `docs/`: project brief, PRD, architecture, TRD, backend schema, MCD, app flow, UI/UX design, epics, implementation plan and Kanban. They are written in French, followed by their English translation.

## Tech stack

| Layer                      | Technologies                                                                       |
| -------------------------- | ---------------------------------------------------------------------------------- |
| **Backend (API)**          | [Symfony](https://symfony.com) 7, PHP 8.5, API Platform, Doctrine ORM              |
| **Database**               | PostgreSQL 17 (target; MariaDB 10 locally until the migration)                                          |
| **Web (frontend)**         | [React](https://react.dev) 19, TypeScript, Vite, React Router                      |
| **Back office**            | React 19, Vite, Tailwind CSS 4, API Platform Admin (react-admin), French UI        |
| **Mobile (iOS & Android)** | [React Native](https://reactnative.dev) (Expo), TypeScript                         |
| **Shared API client**      | TypeScript types generated from the API, shared between web and mobile             |
| **Tests**                  | PHPUnit (API), Vitest + Testing Library (web), Vitest (back office), Jest (mobile) |
| **Local environment**      | Docker Compose                                                                     |

The Symfony API exposes data through a REST API (JSON). The web and mobile apps consume this same API, which guarantees a single business logic.

## Architecture

```
ludmigo/
├── api/        # Symfony backend (REST API, authentication, business logic)
├── web/        # Twig + React app (browser)
├── admin/      # React back office (API Platform Admin, ROLE_ADMIN)
├── mobile/     # React Native app (iOS & Android)
├── packages/   # Code shared between web and mobile (API client, types, hooks, validation, design tokens, utilities)
├── docker/     # Docker images (api, web, mobile) and local proxy (Caddy)
├── k8s/        # Kubernetes manifests (Kustomize)
├── docs/       # Design documents
├── docker-compose.yml  # Local services (PostgreSQL target, current MariaDB, local proxy)
├── Makefile    # Development commands (make help)
└── README.md
```

Principles:

- **Single source of truth**: business logic lives in `api/`. Web and mobile only display and send data.
- **Typed contracts**: API responses are typed on the front end via `packages/`, to avoid mismatches between the backend and the clients.
- **Separate mobile and web apps**: two distinct applications, with minimal shared code (logic, types, validations) and a UI specific to each platform.

> The repository contains the design documentation (`docs/`) and the starter code: Symfony API, web app, back office, mobile (skeleton) and deployment configuration.

## Prerequisites

- [PHP](https://www.php.net) 8.5 with the extensions required by Symfony
- [Composer](https://getcomposer.org) 2
- [Docker](https://www.docker.com) (Docker Desktop or Docker Engine with Compose) for MariaDB or PostgreSQL (with [Colima](https://github.com/abiosoft/colima), `make` starts it if it is stopped)
- [Node.js](https://nodejs.org) 24 LTS and npm
- For mobile:
  - macOS with [Xcode](https://developer.apple.com/xcode/) (iOS simulator)
  - [Android Studio](https://developer.android.com/studio) (Android emulator)
  - An [Expo](https://expo.dev) account if you use EAS for builds

## Installation

Quick start with `make`: `make setup` (first time: dependencies, `/etc/hosts`, database, migrations), then `make dev` (database, local proxy, API, web app and back office). `make urls` shows the addresses and `make help` lists every command.

- Web: http://ludmigo.test
- API: http://ludmigo.test/api (documentation: `/api/docs`, public in dev, forbidden in production)
- Back office: http://ludmigo.test/admin (direct access: http://localhost:5174/admin/, `ROLE_ADMIN` account required, see `app:user:promote` below)

Step by step:

```bash
# 1. Clone the repository
# 1. Cloner le dépôt
git clone git@github.com:<organisation>/ludmigo.git
cd ludmigo

# 2. Start the database (MariaDB by default; PostgreSQL: make db-up DB=postgres)
# 2. Démarrer la base de données (MariaDB par défaut ; PostgreSQL : make db-up DB=postgres)
docker compose up -d db

# 3. Install and configure the API
# 3. Installer et configurer l'API
cd api
composer install
# Copy the env file, then adjust the variables if needed
# Copier le fichier d'environnement, puis adapter les variables si besoin
cp .env .env.local
# Générer les clés JWT (passphrase : JWT_PASSPHRASE de .env.local)
# Generate the JWT keys (passphrase: JWT_PASSPHRASE from .env.local)
php bin/console lexik:jwt:generate-keypair
# Installer les assets de la documentation Swagger UI
# Install the Swagger UI documentation assets
php bin/console assets:install public --symlink --relative
php bin/console doctrine:database:create --if-not-exists
php bin/console doctrine:migrations:migrate --no-interaction
# Promouvoir un compte existant en administrateur (back office)
# Promote an existing account to administrator (back office)
php bin/console app:user:promote <email>

# 4. Install JavaScript dependencies (workspaces)
# 4. Installer les dépendances JavaScript (workspaces)
cd ..
npm install

# 5. Start the web app (http://localhost:5173)
# 5. Lancer le web (http://localhost:5173)
npm run dev -w web

# 6. Start the mobile app, then press 'i' (iOS) or 'a' (Android)
# 6. Lancer le mobile, puis 'i' (iOS) ou 'a' (Android)
npm run start -w mobile
```

## Useful commands

| Action                                                    | Command                                                                      |
| --------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Start the database                                        | `docker compose up -d db` (MariaDB) or `make db-up DB=postgres` (PostgreSQL) |
| Stop the database                                         | `docker compose stop db` or `make db-down DB=postgres`                       |
| Symfony console (in `api/`)                               | `php bin/console`                                                            |
| Create a migration                                        | `php bin/console make:migration`                                             |
| Apply migrations                                          | `php bin/console doctrine:migrations:migrate`                                |
| PHP lint (PHP-CS-Fixer)                                   | `composer cs:check`                                                          |
| PHP static analysis (PHPStan)                             | `composer phpstan`                                                           |
| Web build                                                 | `npm run build -w web`                                                       |
| JS/TS lint                                                | `npm run lint` (`tsc`; `tsc` + `oxlint` for the back office)                 |
| Start the back office                                     | `npm run dev -w admin` (http://localhost:5174/admin/)                        |
| Start everything (database, proxy, API, web, back office) | `make dev`                                                                   |
| All tests / all linters                                   | `make test` / `make lint`                                                    |
| Start mobile                                              | `npm run start -w mobile`                                                    |
| iOS / Android build (EAS)                                 | `npx eas build --platform ios` / `--platform android`                        |

## Tests

```bash
# API (PHPUnit, from api/)
# API (PHPUnit, depuis api/)
composer test

# Web (Vitest)
npm run test -w web

# Back office (Vitest)
npm run test -w admin

# Mobile (Jest)
npm run test -w mobile

# Tout lancer / Run everything
make test
```

## Contributing

1. Create a branch from `develop`: `feature/<topic>` or `fix/<topic>`.
2. Follow the [Conventional Commits](https://www.conventionalcommits.org) convention: `feat(api): ...`, `fix(web): ...`, `docs(readme): ...`.
3. Make sure the tests and linters pass before opening a Pull Request to `develop`.
4. An API change must come with an update of the shared types in `packages/`.
5. Comments and documentation are written in French, followed by their English translation.
6. Record any visible change in `CHANGELOG.md` ("Unreleased" section): the back office "Nouveautés" page shows it.

## License

This project is licensed under the MIT license.
