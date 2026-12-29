# Brief projet

**En bref** : Ludmigo aide un joueur à trouver une table et des partenaires. Lancement dans l'Ouest, en web. Le reste vient après (P1, P2) ou reste hors périmètre.

## Projet

**Ludmigo**, « Démocratisons le jeu ! » : une plateforme communautaire géolocalisée. Elle sert à partager et découvrir les jeux de société, et à aider les joueurs à se rencontrer dans des lieux dédiés ou des bars partenaires.

Domaines : `ludmigo.fr` (public français), `ludmigo.com` (international).

Calendrier : lancement dans la grande région Ouest. Puis Paris, puis toute la France.

## Problème

- Un joueur peine à trouver des partenaires et une table. C'est pire quand il débute ou vient d'arriver en ville.
- Les bars à jeux sont rares et souvent complets.
- Les lieux n'ont pas de moyen direct d'atteindre une audience qualifiée.

**Solutions actuelles** : bouche-à-oreille, bars à jeux, ludothèques, associations, quelques plateformes existantes.

## Utilisateurs

| Segment | Besoin |
| --- | --- |
| Joueurs de 18 à 34 ans (cible principale) | Trouver des partenaires, découvrir des jeux et des lieux, rencontrer du monde |
| Joueurs expérimentés | Partager des avis, trouver des parties |
| Lieux : bars et cafés, bars à jeux, ludothèques, associations, boutiques | Être trouvés, proposer un service de jeu, toucher une audience qualifiée |

- **Organisateur** = tout joueur inscrit (`ROLE_USER`). **Lieu** = compte professionnel (`ROLE_PLACE`).
- Joueurs : gratuit. Inscription des lieux : gratuite au lancement.

## Objectif et critères de succès

- **Objectif** : un joueur trouve et rejoint une rencontre autour d'un jeu, dans un lieu dédié ou un bar partenaire. Les lieux touchent une audience qualifiée.
- **Indicateurs** (cibles de départ, à revoir après trois mois) :
  - 30 rencontres rejointes par semaine
  - 40 % des joueurs rejoignent une deuxième rencontre
  - 10 lieux actifs
- **Première année** : 3 000 à 5 000 inscriptions de joueurs. La cible de 540 clients payants concerne l'abonnement (P2).

## Périmètre

- **P0, lancement** :
  - comptes, onboarding, jeux favoris ;
  - carte d'exploration, catalogue classé par catégories, fiches de lieux publics ;
  - rencontres : créer, chercher, rejoindre, quitter, annuler, valider les participants ;
  - conversation de groupe par rencontre, messagerie privée entre l'organisateur et le lieu ;
  - signalement de contenu, traité sous 48 h ;
  - soirées récurrentes dans quelques bars partenaires ;
  - emails (rencontres et nouveaux messages) ;
  - outil d'administration minimal : catalogue, lieux, soirées ;
  - modération minimale ;
  - qualité et conformité : accessibilité, responsive, sécurité, hébergement en France.
- **P1, juste après le lancement** :
  - avis et notes, invitations à une rencontre ;
  - lien vers la boutique, actualités et blog, pages éditoriales ;
  - formulaire de contact simple, profil de lieu minimal, espace professionnel complet ;
  - back office avec journal des actions sensibles ;
  - analyse d'audience sans consentement, SEO ;
  - PWA installable, notifications dans l'application ;
  - lien de groupe externe, export calendrier, badge « débutants bienvenus » ;
  - newsletter et email de bienvenue, recherche par mots-clés, mode hors ligne.
- **P2, évolutions** : abonnements professionnels avec paiement en ligne, levée de la limite de publications, chèque cadeau, tarification selon la capacité et la ville du lieu.
- **Hors périmètre** :
  - rencontres payantes et billetterie ;
  - messagerie privée entre utilisateurs ;
  - gamification et récompenses des partenaires ;
  - collection personnelle, statistiques du lieu, explications des règles ;
  - formulaire de contact complet, notifications de rencontres à proximité ;
  - rencontres chez un particulier ;
  - application mobile native, réservation de tables avec stock ;
  - interface dans une autre langue que le français.

## Contraintes

- Interface en français uniquement au lancement. France seulement pour l'instant.
- Lancement dans la grande région Ouest.
- Responsive, de 360×640 à 1920×1080 pixels. Accessible : contraste, titres, intitulés de liens, attributs.
- RGPD : consentement, export des données, suppression du compte.
- Hébergement en France (prévu).
- **Une seule logique métier, dans l'API.** Web et mobile n'affichent et n'envoient que des données.

## Risques

- **Démarrage à froid** : peu de lieux et de joueurs au lancement, donc des écrans vides. Chaque écran prévoit un état vide utile.
- **Taille de la communauté** : sans joueurs actifs, pas de lieux rejoints, et l'inverse. Réponses prévues : inscription gratuite, soirées récurrentes dans 5 à 10 bars dès le lancement, avantages pour les joueurs actifs.
- **Acquisition des lieux** : démarchage commercial indispensable (argumentaire, démo, présence sur le terrain).
- **Modération** : avis et profils publiés sans validation. Les utilisateurs signalent. L'administrateur traite sous 48 h.
- **Paiements** : au lancement, aucune consommation ni entrée n'est encaissée via la plateforme. Rencontres payantes et billetterie hors périmètre.

## Questions ouvertes

1. Quel modèle économique pour les abonnements des lieux (offres, prix) ?
2. Quelle source ouverte pour le catalogue de jeux, et sous quelles conditions de licence ?

**Décidé** : modération (signalement, traitement sous 48 h) au lancement. Rencontres payantes, collection personnelle, gamification et application native hors périmètre. Le web, avec PWA, sort en premier.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Project Brief

**In short**: Ludmigo helps a player find a table and playing partners. Launch in the Grand Ouest region, on the web. The rest comes in P1 or P2, or stays out of scope.

## Project

**Ludmigo**, "Démocratisons le jeu!" (Let's democratise board gaming): a geolocated community platform. It shares and discovers board games, and helps players meet in dedicated venues or partner bars.

Domains: `ludmigo.fr` (French public), `ludmigo.com` (international).

Timeline: launch in the Grand Ouest region. Then Paris, then all of France.

## Problem

- A player struggles to find partners and a table. It is worse for a beginner or someone new in town.
- Game bars are rare and often full.
- Venues have no direct way to reach a qualified audience.

**Current solutions**: word of mouth, game bars, game libraries (ludothèques), associations, a few existing platforms.

## Users

| Segment | Need |
| --- | --- |
| Players aged 18 to 34 (main target) | Find partners, discover games and venues, meet people |
| Experienced players | Share reviews, find games to join |
| Venues: bars and cafés, game bars, game libraries, associations, shops | Be found, offer a game service, reach a qualified audience |

- **Organiser** = any registered player (`ROLE_USER`). **Venue** = professional account (`ROLE_PLACE`).
- Players: free. Venue sign-up: free at launch.

## Goal and success criteria

- **Goal**: a player finds and joins a meetup around a game, in a dedicated venue or a partner bar. Venues reach a qualified audience.
- **Indicators** (starting targets, review after three months):
  - 30 meetups joined per week
  - 40% of players join a second meetup
  - 10 active venues
- **Year 1**: 3,000 to 5,000 player sign-ups. The 540 paying-client target concerns subscriptions (P2).

## Scope

- **P0, launch**:
  - accounts, onboarding, favourite games;
  - exploration map, catalogue sorted by categories, public venue pages;
  - meetups: create, search, join, leave, cancel, validate participants;
  - group conversation per meetup, private messaging between organiser and venue;
  - content reporting, handled within 48 hours;
  - recurring evenings in a few partner bars;
  - emails (meetups and new messages);
  - minimal admin tool: catalogue, venues, evenings;
  - minimal moderation;
  - quality and compliance: accessibility, responsive design, security, hosting in France.
- **P1, right after launch**:
  - reviews and ratings, meetup invitations;
  - link to the shop, news and blog, editorial pages;
  - simple contact form, minimal venue profile, full professional area;
  - back office with a log of sensitive actions;
  - analytics without consent, SEO;
  - installable PWA, in-app notifications;
  - external group link, calendar export, "beginners welcome" badge;
  - newsletter and welcome email, keyword search, offline mode.
- **P2, evolutions**: professional subscriptions with online payment, lifting of the publication limit, gift card, pricing based on the venue's capacity and city.
- **Out of scope**:
  - paid meetups and ticketing;
  - private messaging between users;
  - gamification and partner rewards;
  - personal collection, venue statistics, rules explanations;
  - full contact form, nearby-meetup notifications;
  - meetups at a private home;
  - native mobile app, table booking with stock;
  - languages other than French.

## Constraints

- French interface only at launch. France only for now.
- Launch in the Grand Ouest region.
- Responsive, from 360×640 to 1920×1080 pixels. Accessible: contrast, headings, link labels, attributes.
- GDPR: consent, data export, account deletion.
- Hosting in France (planned).
- **One business logic, in the API.** Web and mobile only display and send data.

## Risks

- **Cold start**: few venues and players at launch, so empty screens. Each screen plans a useful empty state.
- **Community size**: without active players, venues are not joined, and the reverse is true. Planned answers: free sign-up, recurring evenings in 5 to 10 partner bars from launch, perks for active players.
- **Venue acquisition**: commercial prospecting is essential (pitch, demo, field presence).
- **Moderation**: reviews and profiles are published without prior validation. Users report. The administrator handles reports within 48 hours.
- **Payments**: at launch, no drinks or entry fees are charged through the platform. Paid meetups and ticketing are out of scope.

## Open questions

1. What business model for venue subscriptions (offers, prices)?
2. Which open source for the game catalogue, and under which licence terms?

**Decided**: moderation (reporting, handled within 48 hours) is at launch. Paid meetups, personal collection, gamification and the native app are out of scope. The web app, with PWA, ships first.
