# Schéma du backend

**En bref** : cible de conception du schéma, dérivée du MCD. Aujourd'hui, seuls `User`, `Game` et `RefreshToken` existent. Les autres tables restent à créer.

> **Statut** : ce document décrit la cible de conception issue du MCD. L'implémentation actuelle (`feature/api-init`) ne contient que `User`, `Game` et `RefreshToken`, et les routes `/api/health`, `/api/me` et `/api/auth/register`. Quatre migrations existent (user, game, refresh_token, puis un index sur `game.created_at`) ; les autres tables restent à créer.

Ce schéma est dérivé du MCD (`docs/11_MCD.md`, section 4, et la source `docs/mcd/ludmigo-lancement.mcd`). Une partie du MCD (« partie ») correspond à la rencontre du PRD.

**Lire** :
- Noms de tables et de colonnes en anglais.
- Entre parenthèses : l'attribut ou l'entité d'origine du MCD.
- **(technique)** : champ absent du MCD.
- Points ouverts : en fin de document.

## Entités

| Entité | Représente | Origine MCD | Priorité |
| --- | --- | --- | --- |
| `User` | Compte ; rôles joueur, professionnel et administrateur reliés un à un | UTILISATEUR | P0 |
| `Player` | Joueur, sous-type de `User` | JOUEUR | P0 |
| `Professional` | Responsable de lieu, sous-type de `User` ; peut organiser des parties dans ses lieux | PROFESSIONNEL | P1 |
| `Administrator` | Administrateur, sous-type de `User` | ADMINISTRATEUR | P0 |
| `RefreshToken` | Jeton de rafraîchissement de la connexion (table `refresh_token`, fournie par `gesdinet/jwt-refresh-token-bundle`) | — (technique) | P0 |
| `City` | Ville | VILLE | P0 |
| `GameType` | Typologie d'un jeu (un jeu en a une ou plusieurs) | TYPOLOGIE | P0 |
| `Interest` | Centre d'intérêt d'un joueur, distinct des typologies | CENTRE_INTERET | P0 |
| `Game` | Jeu de société du catalogue | JEU | P0 |
| `GameSession` | Partie (rencontre) autour de jeux, organisée par un joueur ou un professionnel | PARTIE | P0 |
| `Participation` | Participation d'un joueur à une partie | PARTICIPER | P0 |
| `Message` | Message d'une partie, canal groupe ou privé | MESSAGE | P0 |
| `MessageRead` | Lecture d'un message par un utilisateur | LIRE | P0 |
| `Invitation` | Invitation à une partie, vers un joueur inscrit ou un email | INVITATION | P1 |
| `GameReview` | Avis sur un jeu, rattaché à une partie | AVIS_JEU | P1 |
| `VenueReview` | Avis sur un établissement, rattaché à une partie tenue dans cet établissement | AVIS_ETABLISSEMENT | P1 |
| `PlayerReview` | Note d'un joueur par un autre participant d'une même partie | AVIS_JOUEUR | P1 |
| `Notification` | Notification envoyée à un utilisateur | NOTIFICATION | P0 |
| `Venue` | Lieu (établissement), avec ou sans compte professionnel | ETABLISSEMENT | P0 |
| `VenueType` | Type d'établissement | TYPE_ETABLISSEMENT | P0 |
| `VenueService` | Service proposé par un établissement | SERVICE | P0 |
| `OpeningHour` | Horaire d'ouverture d'un établissement | HORAIRE | P0 |
| `VenuePhoto` | Photo d'un établissement | PHOTO | P0 |
| `Event` | Événement d'un établissement (soirée, quiz, promotion) | EVENEMENT | P0 |
| `VenuePost` | Publication d'un établissement (quatre publications par mois, avec l'espace professionnel complet en P1) | PUBLICATION | P1 |
| `Article` | Article de blog ou actualité, rédigé par l'équipe | ARTICLE | P1 |
| `Page` | Page éditoriale | PAGE | P1 |
| `AuditLog` | Trace d'une action (table `audit_log`) | JOURNAL | P1 |
| `FavoriteGame` | Jeu favori d'un joueur (10 au maximum, règle du PRD) | AIMER | P0 |
| `PushSubscription` | Abonnement d'un navigateur aux notifications web (PWA) | — (technique, P1) | P1 |
| `Consent` | Consentement RGPD ou newsletter, avec sa version et sa date | CONSENTEMENT | P0 |
| `Report` | Signalement d'un avis, d'un joueur ou d'une partie | SIGNALEMENT | P0 |

Les associations sans attribut deviennent des tables de liaison : `game_game_type` (CLASSER), `player_game_type` (PREFERER), `player_interest` (INTERESSER), `game_session_game` (INCLURE), `venue_game` (DISPOSER), `venue_service_link` (PROPOSER).

## Changements par rapport au schéma précédent

**En bref** : ce tableau dit ce qui a bougé et pourquoi.

| Avant | Maintenant | Raison |
| --- | --- | --- |
| `user` (pseudo, `city` texte) | `user` + `player` avec `city_id` | HABITER : chaque joueur a une ville |
| `category`, `game_category` | `game_type`, `game_game_type` | TYPOLOGIE, un jeu en a une ou plusieurs |
| `place` (`type` enum, `is_active`, `owner_id`) | `venue` (`venue_type_id`, `manager_id` facultatif, `siret`) | ETABLISSEMENT ; un lieu peut exister sans compte |
| `meetup` (`game_id` unique, `organizer_id`) | `game_session` avec `game_session_game` (0 à N jeux), `organiser_id` | PARTIE : zéro, un ou plusieurs jeux |
| `meetup.status`, `approximate_*`, `place_event_id` | retirés pour l'instant | absents du MCD, voir points à valider |
| `meetup_participation` (statut `left`) | `participation` (`pending`, `accepted`, `refused`) | PARTICIPER ; `left` absent du MCD |
| `review` (un par jeu ou lieu) | `game_review`, `venue_review`, `player_review` | Avis rattachés à une partie, avis entre joueurs |
| `group_message` | `message` (P0) avec `channel`, `message_read` | Messagerie de groupe et organisateur-lieu au lancement |
| — | `invitation` | INVITATION (P1) |
| `consent` (table) | `consent` (type, version, date, accord) | Preuve RGPD : version et date conservées (CONSENTEMENT) |
| `contact_message` | retiré | Le MCD ne prévoit pas de stockage du formulaire de contact |
| `place_game`, `place_opening_hour`, `place_event`, `place_post`, `place_photo` | `venue_game`, `opening_hour`, `event`, `venue_post`, `venue_photo` | Renommage au vocabulaire du MCD |
| `editorial_page` | `page` | PAGE |
| `notification.channel`, `payload`, `read_at` | retirés ; `is_read` (booléen, lue) | NOTIFICATION porte l'attribut lue ; pas de canal d'envoi |
| `audit_log` (`entity_type`, `entity_id`, `changes`) | `audit_log` (`action`, `element`, `action_date`) | JOURNAL |
| `collection_item`, `gamification_task`, `point_event`, `reward` (hors périmètre) | retirés | Absents du MCD ; points et cadeaux « pas au lancement » |

## Tables et champs

### `user` (UTILISATEUR)
- `id` : UUID, clé primaire (id_utilisateur)
- `email` : string(180), **obligatoire**, **unique**, index
- `password` : string, **obligatoire** (haché, mot_de_passe)
- `roles` : json, **obligatoire**, défaut `["ROLE_USER"]` (technique)
- `created_at` : datetime_immutable, **obligatoire** (technique)
- `deleted_at` : datetime_immutable, facultatif (suppression logique, technique)

### `player` (JOUEUR, relié à `user` un à un)
- `id` : UUID, clé primaire
- `user_id` : FK vers `user`, **obligatoire**, **unique** (ETRE_JOUEUR)
- `pseudo` : string(40), **obligatoire**, **unique**, 3 à 40 caractères (pseudonyme)
- `civility` : enum (`madam`, `sir`), **obligatoire** (civilite)
- `last_name` : string(120), **obligatoire** (nom)
- `first_name` : string(120), **obligatoire** (prenom)
- `birth_date` : date_immutable, **obligatoire** (date_naissance)
- `biography` : text, facultatif (biographie)
- `profile_photo` : string(255), facultatif, adresse http ou https (photo_profil)
- `city_id` : FK vers `city`, **obligatoire**, index (HABITER)

### `professional` (PROFESSIONNEL, relié à `user` un à un)
- `id` : UUID, clé primaire
- `user_id` : FK vers `user`, **obligatoire**, **unique** (ETRE_PROFESSIONNEL)

### `administrator` (ADMINISTRATEUR, relié à `user` un à un)
- `id` : UUID, clé primaire
- `user_id` : FK vers `user`, **obligatoire**, **unique** (ETRE_ADMINISTRATEUR)
- `rights` : json, **obligatoire** (droits, accès au back-office)

### `city` (VILLE)
- `id` : UUID, **obligatoire**
- `name` : string(120), **obligatoire**, index (nom_ville)

### `game_type` (TYPOLOGIE)
- `id` : UUID, **obligatoire**
- `name` : string(80), **obligatoire**, **unique** (nom_typologie)

### `interest` (CENTRE_INTERET)
- `id` : UUID, **obligatoire**
- `name` : string(80), **obligatoire**, **unique** (nom_centre_interet)

### `player_game_type` (PREFERER)
- `player_id` : FK vers `player`, **obligatoire**
- `game_type_id` : FK vers `game_type`, **obligatoire**
- Contrainte **unique** : (`player_id`, `game_type_id`)

### `player_interest` (INTERESSER)
- `player_id` : FK vers `player`, **obligatoire**
- `interest_id` : FK vers `interest`, **obligatoire**
- Contrainte **unique** : (`player_id`, `interest_id`)

### `game` (JEU)
- `id` : UUID, **obligatoire**
- `name` : string(180), **obligatoire**, index (nom_jeu)
- `description` : text, facultatif, 5000 caractères maximum (description_jeu)
- `rules` : text, facultatif (regles)
- `purchase_link` : string(255), facultatif, adresse http ou https (lien_achat)
- `status` : enum (`to_validate`, `validated`, `refused`), **obligatoire**, défaut `to_validate` (statut_jeu). Seuls les jeux validés apparaissent dans le catalogue.
- `min_players` : smallint, **obligatoire**, entre 1 et 32767 (nb_joueurs_min)
- `max_players` : smallint, **obligatoire**, ≥ `min_players`, 32767 maximum (nb_joueurs_max)
- `duration_minutes` : smallint, facultatif, entre 1 et 32767 (duree_minutes)
- `difficulty` : enum (`beginner`, `intermediate`, `expert`), **obligatoire**, défaut `beginner` (difficulte)
- `image_url` : string(255), facultatif, adresse http ou https (image_jeu)
- `suggested_by_id` : FK vers `player`, facultatif, index (SUGGERER, un joueur au plus par jeu)
- `created_at` : datetime_immutable, **obligatoire**, index (tri par défaut, technique)

### `game_game_type` (CLASSER)
- `game_id` : FK vers `game`, **obligatoire**
- `game_type_id` : FK vers `game_type`, **obligatoire**
- Contrainte **unique** : (`game_id`, `game_type_id`) ; au moins une typologie par jeu

### `favorite_game` (AIMER)
- `player_id` : FK vers `player`, **obligatoire**, index
- `game_id` : FK vers `game`, **obligatoire**
- `created_at` : datetime_immutable, **obligatoire** (technique)
- Contrainte **unique** : (`player_id`, `game_id`) ; 10 jeux au maximum par joueur (règle du PRD, hors MCD)

### `venue_type` (TYPE_ETABLISSEMENT)
- `id` : UUID, **obligatoire**
- `name` : string(80), **obligatoire**, **unique** (nom_type)

### `venue_service` (SERVICE)
- `id` : UUID, **obligatoire**
- `name` : string(80), **obligatoire**, **unique** (nom_service)

### `venue` (ETABLISSEMENT)
- `id` : UUID, **obligatoire**
- `name` : string(180), **obligatoire** (nom_etablissement)
- `address` : string(255), **obligatoire** (adresse)
- `siret` : string(14), facultatif, **unique** quand il est renseigné (siret)
- `description` : text, facultatif (description_univers)
- `city_id` : FK vers `city`, **obligatoire**, index (SITUER)
- `venue_type_id` : FK vers `venue_type`, **obligatoire** (CATEGORISER)
- `manager_id` : FK vers `professional`, facultatif, index (GERER). Vide pour un lieu créé par l'équipe sans compte.
- `latitude`, `longitude` : decimal(9,6), facultatifs, index (technique, calculés à partir de l'adresse)

### `venue_game` (DISPOSER)
- `venue_id` : FK vers `venue`, **obligatoire**
- `game_id` : FK vers `game`, **obligatoire**
- Contrainte **unique** : (`venue_id`, `game_id`)

### `venue_service_link` (PROPOSER)
- `venue_id` : FK vers `venue`, **obligatoire**
- `service_id` : FK vers `venue_service`, **obligatoire**
- Contrainte **unique** : (`venue_id`, `service_id`)

### `opening_hour` (HORAIRE)
- `id` : UUID, **obligatoire**
- `venue_id` : FK vers `venue`, **obligatoire**, index (OUVRIR)
- `day_of_week` : smallint (0 à 6), **obligatoire** (jour)
- `opens_at`, `closes_at` : time, **obligatoires** (heure_ouverture, heure_fermeture)

### `venue_photo` (PHOTO)
- `id` : UUID, **obligatoire**
- `venue_id` : FK vers `venue`, **obligatoire**, index (ILLUSTRER)
- `file` : string(255), **obligatoire** (fichier)

### `event` (EVENEMENT)
- `id` : UUID, **obligatoire**
- `venue_id` : FK vers `venue`, **obligatoire**, index (PROGRAMMER)
- `title` : string(180), **obligatoire** (titre_evenement)
- `starts_at` : datetime_immutable, **obligatoire**, index (date_heure_evenement)
- `recurrence_rule` : string(255), facultatif (regle_recurrence, par exemple « chaque jeudi »)
- `description` : text, facultatif (description_evenement)

### `venue_post` (PUBLICATION)
- `id` : UUID, **obligatoire**
- `venue_id` : FK vers `venue`, **obligatoire**, index (PUBLIER)
- `content` : text, **obligatoire** (contenu_publication)
- `published_at` : datetime_immutable, **obligatoire** (date_publication)

### `article` (ARTICLE)
- `id` : UUID, **obligatoire**
- `author_id` : FK vers `administrator`, **obligatoire** (REDIGER)
- `game_id` : FK vers `game`, facultatif, index (MENTIONNER, un jeu au plus)
- `title` : string(180), **obligatoire** (titre_article)
- `slug` : string(190), **obligatoire**, **unique** (technique)
- `content` : text, **obligatoire** (contenu_article)
- `article_date` : datetime_immutable, **obligatoire**, index (date_article)

### `page` (PAGE)
- `id` : UUID, **obligatoire**
- `slug` : string(190), **obligatoire**, **unique** (technique)
- `title` : string(180), **obligatoire** (titre_page)
- `content` : text, **obligatoire** (contenu_page)

### `game_session` (PARTIE)
- `id` : UUID, **obligatoire**
- `organiser_id` : FK vers `user`, **obligatoire**, index (ORGANISER). Un joueur ou un professionnel, jamais un administrateur.
- `title` : string(180), **obligatoire** (titre_partie)
- `description` : text, facultatif (description_partie)
- `starts_at` : datetime_immutable, **obligatoire**, index, dans le futur à la création (date_heure_partie)
- `max_players` : smallint, **obligatoire**, ≥ 2 (nb_joueurs)
- `validation_mode` : enum (`manual`, `automatic`), **obligatoire**, défaut `manual` (mode_validation)
- `status` : enum (`open`, `cancelled`), **obligatoire**, défaut `open` (statut_partie)
- `beginners_welcome` : boolean, **obligatoire**, défaut `false` (debutants_bienvenus), **P1**
- `venue_id` : FK vers `venue`, **obligatoire au lancement**, index (ACCUEILLIR). Un établissement, sans domicile au lancement.
- `home_city_id` : FK vers `city`, facultatif, réservé au domicile (LOCALISER, plus tard)
- `home_address` : string(255), facultatif, réservé au domicile (adresse_domicile). **Jamais exposée** hors des participants acceptés. **Effacée 30 jours après la partie.**
- `created_at` : datetime_immutable, **obligatoire** (technique)

### `game_session_game` (INCLURE)
- `game_session_id` : FK vers `game_session`, **obligatoire**
- `game_id` : FK vers `game`, **obligatoire**
- Contrainte **unique** : (`game_session_id`, `game_id`) ; zéro, un ou plusieurs jeux par partie

### `participation` (PARTICIPER)
- `player_id` : FK vers `player`, **obligatoire**
- `game_session_id` : FK vers `game_session`, **obligatoire**
- Clé primaire composite : (`player_id`, `game_session_id`), donc un joueur par partie au plus
- `status` : enum (`pending`, `accepted`, `refused`), **obligatoire**, défaut `pending` (statut_participation)
- `joined_at` : datetime_immutable, **obligatoire** (technique)

### `message` (MESSAGE)
- `id` : UUID, **obligatoire**
- `game_session_id` : FK vers `game_session`, **obligatoire**, index (CONTENIR)
- `sender_id` : FK vers `user`, **obligatoire** (ENVOYER)
- `body` : text, **obligatoire**, 1000 caractères maximum (contenu_message)
- `channel` : enum (`group`, `private`), **obligatoire** (canal_message). Le canal privé relie l'organisateur et le responsable du lieu.
- `sent_at` : datetime_immutable, **obligatoire**, index (date_envoi)
- Index sur (`game_session_id`, `sent_at`)

### `message_read` (LIRE)
- `user_id` : FK vers `user`, **obligatoire**
- `message_id` : FK vers `message`, **obligatoire**
- `read_at` : datetime_immutable, **obligatoire** (technique)
- Clé primaire composite : (`user_id`, `message_id`)

### `invitation` (INVITATION, P1)
- `id` : UUID, **obligatoire**
- `game_session_id` : FK vers `game_session`, **obligatoire**, index (LANCER)
- `invited_player_id` : FK vers `player`, facultatif, index (RECEVOIR). Rempli quand l'invité a un compte.
- `invited_email` : string(180), **obligatoire** (email_invite)
- `invited_at` : datetime_immutable, **obligatoire** (date_invitation)
- `status` : enum (`sent`, `accepted`, `refused`), **obligatoire**, défaut `sent` (statut_invitation)
- `token` : string(64), **obligatoire**, **unique** (technique, lien d'invitation)

### `game_review` (AVIS_JEU, P1)
- `id` : UUID, **obligatoire**
- `player_id` : FK vers `player`, **obligatoire**, index (DONNER)
- `game_id` : FK vers `game`, **obligatoire**, index (EVALUER)
- `game_session_id` : FK vers `game_session`, **obligatoire**, index (FONDER_JEU)
- `rating` : smallint, **obligatoire**, entre 1 et 5 (note_jeu, en étoiles)
- `comment` : text, facultatif, 2000 caractères maximum (commentaire_jeu)
- `reviewed_at` : datetime_immutable, **obligatoire** (date_avis_jeu)
- Contrainte **unique** : (`player_id`, `game_id`, `game_session_id`)

### `venue_review` (AVIS_ETABLISSEMENT, P1)
- `id` : UUID, **obligatoire**
- `player_id` : FK vers `player`, **obligatoire**, index (DEPOSER)
- `venue_id` : FK vers `venue`, **obligatoire**, index (CRITIQUER). Doit être le lieu de la partie.
- `game_session_id` : FK vers `game_session`, **obligatoire**, index (FONDER_LIEU)
- `rating` : smallint, **obligatoire**, entre 1 et 5 (note_etablissement, en étoiles)
- `comment` : text, facultatif, 2000 caractères maximum (commentaire_etablissement)
- `reviewed_at` : datetime_immutable, **obligatoire** (date_avis_etablissement)
- `reply` : text, facultatif (reponse_etablissement, une seule par avis)
- `reply_at` : datetime_immutable, facultatif (date_reponse_etablissement)
- Contrainte **unique** : (`player_id`, `game_session_id`)

### `player_review` (AVIS_JOUEUR, P1)
- `id` : UUID, **obligatoire**
- `author_id` : FK vers `player`, **obligatoire**, index (EMETTRE)
- `reviewed_player_id` : FK vers `player`, **obligatoire**, index (NOTER). Différent de `author_id`.
- `game_session_id` : FK vers `game_session`, **obligatoire**, index (SUIVRE). Les deux joueurs ont participé à cette partie.
- `rating` : smallint, **obligatoire**, entre 1 et 5 (note_joueur, en étoiles)
- `comment` : text, facultatif, 2000 caractères maximum (commentaire_joueur)
- `reviewed_at` : datetime_immutable, **obligatoire** (date_avis_joueur)
- Contrainte **unique** : (`author_id`, `reviewed_player_id`, `game_session_id`), proposition non tranchée dans le MCD

### `notification` (NOTIFICATION)
- `id` : UUID, **obligatoire**
- `recipient_id` : FK vers `user`, **obligatoire**, index (AVERTIR)
- `type` : enum (`new_session`, `validation`, `event`, `conversation`, `news`), **obligatoire** (type_notification)
- `content` : text, **obligatoire** (contenu_notification)
- `created_at` : datetime_immutable, **obligatoire**, index (date_notification)
- `is_read` : boolean, **obligatoire**, défaut `false` (lue)

### `push_subscription` (P1)
- `id` : UUID, **obligatoire**
- `user_id` : FK vers `user`, **obligatoire**, index
- `endpoint` : string(500), **obligatoire**, **unique**
- `keys` : json, **obligatoire**
- `created_at` : datetime_immutable, **obligatoire**

### `audit_log` (JOURNAL)
- `id` : UUID, **obligatoire**
- `user_id` : FK vers `user`, **obligatoire** (TRACER)
- `action` : string(80), **obligatoire** (action)
- `element` : string(255), **obligatoire** (element_concerne)
- `action_date` : datetime_immutable, **obligatoire**, index (date_action)
- Écriture seule. Aucun mot de passe ni donnée personnelle dans les champs.

### `report` (SIGNALEMENT)
- `id` : UUID, **obligatoire**
- `reporter_id` : FK vers `user`, **obligatoire**, index
- `target_type` : enum (`game_review`, `venue_review`, `player_review`, `user`, `game_session`), **obligatoire**
- `target_id` : UUID, **obligatoire**, index
- `reason` : string(255), **obligatoire**
- `status` : enum (`open`, `handled`, `rejected`), défaut `open`, index
- `handled_by_id` : FK vers `user` (administrateur), facultatif
- `handled_at` : datetime_immutable, facultatif (objectif : sous 48 heures)
- `created_at` : datetime_immutable, **obligatoire**

### `refresh_token`
- Table fournie par `gesdinet/jwt-refresh-token-bundle`, inchangée.

## Relations

**En bref** : qui est lié à qui, et par quelle table.

- `User` 1 - 0..1 `Player`, `Professional` et `Administrator` : rôles cumulables (ETRE_*, un à un)
- `User` 1 - N `GameSession` (organisateur, ORGANISER)
- `GameSession` N - N `Game` via `game_session_game` (INCLURE)
- `Player` N - N `GameSession` via `Participation` (PARTICIPER)
- `GameSession` 1 - N `Message` (CONTENIR) ; `User` 1 - N `Message` (ENVOYER) ; `User` N - N `Message` via `MessageRead` (LIRE)
- `GameSession` 1 - N `Invitation` (LANCER) ; `Player` 0..1 - N `Invitation` (RECEVOIR)
- `Venue` 0..N - 0..1 `GameSession` (ACCUEILLIR) ; `City` 0..1 - N `GameSession` (LOCALISER, plus tard)
- `Venue` N - 1 `City` (SITUER) ; `Venue` N - 1 `VenueType` (CATEGORISER)
- `Professional` 0..1 - N `Venue` (GERER) ; un lieu sans compte n'a pas de gestionnaire
- `Venue` N - N `Game` via `venue_game` (DISPOSER) ; `Venue` N - N `VenueService` via `venue_service_link` (PROPOSER)
- `Venue` 1 - N `OpeningHour` (OUVRIR), `VenuePhoto` (ILLUSTRER), `Event` (PROGRAMMER), `VenuePost` (PUBLIER)
- `Player` N - N `Game` via `FavoriteGame` (AIMER) ; `Player` N - N `GameType` via `player_game_type` (PREFERER) ; `Player` N - N `Interest` via `player_interest` (INTERESSER)
- `Player` 1 - 1 `City` (HABITER) ; `Player` 0..N - 0..1 `Game` (SUGGERER)
- `Game` N - N `GameType` via `game_game_type` (CLASSER, au moins une typologie)
- `Game` 1 - N `GameReview` (EVALUER) ; `Venue` 1 - N `VenueReview` (CRITIQUER) ; `Player` 1 - N `GameReview`, `VenueReview`, `PlayerReview` (auteur)
- `GameSession` 1 - N `GameReview`, `VenueReview`, `PlayerReview` (FONDER_JEU, FONDER_LIEU, SUIVRE)
- `Player` 1 - N `PlayerReview` en tant qu'auteur (EMETTRE) et en tant que joueur noté (NOTER)
- `Administrator` 1 - N `Article` (REDIGER) ; `Article` 0..1 - N `Game` (MENTIONNER)
- `User` 1 - N `Notification` (AVERTIR) ; `User` 1 - N `AuditLog` (TRACER) ; `User` 1 - N `Report` (auteur) ; `User` 1 - N `PushSubscription`
- `Player` 1 - N `Consent` (CONSENTIR)

## Propriété des données

- Un joueur possède son profil, ses participations, ses avis, ses jeux favoris, ses préférences et ses notifications.
- Une partie appartient à son organisateur ; un responsable de lieu la voit, sans la modifier, quand elle se tient dans l'un de ses lieux.
- Un lieu appartient à son responsable. Un lieu sans compte appartient à Ludmigo jusqu'à son rattachement à un compte professionnel après validation du SIRET.
- Un responsable de lieu possède les jeux, horaires, événements, publications et photos de son lieu.
- Le catalogue de jeux, les typologies, les villes, les types et services d'établissement, les articles et les pages appartiennent à Ludmigo (écriture administrateur).
- Le canal de groupe est lisible par l'organisateur et les participants acceptés. Le canal privé est lisible par l'organisateur et le responsable du lieu.
- Les messages de contact ne sont pas stockés (le MCD ne le prévoit pas).
- Le journal d'audit est en écriture seule : personne ne le modifie ni ne le supprime, pas même un administrateur.
- Un rôle administrateur (`ROLE_ADMIN`) est attribué manuellement, jamais à l'inscription.

## Parcours d'authentification

1. **Inscription** : email, mot de passe et pseudo, puis code à 6 chiffres reçu par email (valable 10 minutes, 5 essais) qui ouvre le compte. Les données du profil joueur (civilité, nom, prénom, date de naissance, ville) sont demandées à l'inscription. La case « 15 ans ou plus, ou accord parental » est obligatoire et son consentement est tracé dans `consent` (type `age`).
2. **Connexion** : email et mot de passe, puis code à 6 chiffres reçu par email. Le JWT (durée 1 h) et le refresh token (30 jours) ne sont émis qu'après ce code ; le mot de passe seul ne donne aucun jeton.
3. **Réinitialisation** : lien à usage unique valable 1 h, envoyé par email.
4. **Session** : refresh token révoqué à la déconnexion et au changement de mot de passe.

## Règles d'autorisation

**En bref** : qui peut lire, créer, modifier, supprimer chaque entité.

| Entité | Lire | Créer | Modifier | Supprimer |
| --- | --- | --- | --- | --- |
| `User` | Soi-même (complet) ; autres (pseudo uniquement) | Inscription | Soi-même | Soi-même (anonymisation) |
| `Game` | Tous (validés) ; l'auteur de la suggestion | Administrateur ; joueur (suggestion, statut `to_validate`) | Administrateur | Administrateur |
| `GameType`, `Interest`, `City`, `VenueType`, `VenueService` | Tous | Administrateur | Administrateur | Administrateur |
| `Venue` | Tous ; responsable (siens) | Administrateur ; responsable (son lieu) | Responsable (siens, sans le SIRET) ; administrateur | Administrateur |
| `GameSession` | Tous (ouvertes) | Joueur ou professionnel (lieu géré, ou lieu de l'équipe) | Organisateur (tant qu'elle n'a pas commencé) ; administrateur | Organisateur ; administrateur |
| `Participation` | Participants de la partie | Joueur connecté, partie ouverte | Organisateur (accepter, refuser) | Soi-même (quitter : suppression) |
| `Message` | Canal groupe : organisateur et participants acceptés. Canal privé : organisateur et responsable du lieu | Participants autorisés au canal | Jamais | Auteur |
| `MessageRead` | Soi-même | Soi-même | Jamais | Soi-même |
| `Invitation` | Organisateur et destinataire | Organisateur | Destinataire (accepter, refuser) | Organisateur |
| `GameReview` | Tous | Joueur ayant participé à la partie (une par jeu et par partie) | Auteur | Auteur ; administrateur |
| `VenueReview` | Tous | Joueur ayant participé à une partie tenue dans ce lieu (une par partie) | Auteur | Auteur ; administrateur |
| `PlayerReview` | À valider | Joueur ayant participé à la même partie, sans s'auto-noter | Auteur | Auteur ; administrateur |
| `FavoriteGame` | Soi-même | Soi-même (10 au maximum) | Jamais | Soi-même |
| `Notification` | Destinataire | Système | Destinataire (marquer lue) | Destinataire |
| `VenueService`, `OpeningHour`, `VenuePhoto`, `Event`, `VenuePost` | Tous | Responsable (son lieu) | Responsable | Responsable ; administrateur |
| `Article`, `Page` | Tous (publiés) | Administrateur | Administrateur | Administrateur |
| `PushSubscription` | Soi-même | Soi-même | Jamais | Soi-même |
| `Report` | Administrateur | Utilisateur connecté | Administrateur (traitement) | Administrateur |
| `Consent` | Soi-même ; administrateur | Système, à l'inscription | Jamais (nouvelle version) | Jamais (preuve) |
| `AuditLog` | Administrateur | Système | Jamais | Jamais |

## Validation des données

- Email : format valide, unique, 180 caractères maximum.
- Mot de passe : 12 à 256 caractères, avec une majuscule, une minuscule, un chiffre et un caractère spécial.
- Pseudo : 3 à 40 caractères, lettres, chiffres, tirets et underscores.
- Joueur : civilité, nom, prénom, date de naissance et ville obligatoires. Le consentement RGPD est tracé dans `consent`.
- Partie : date future à la création, `max_players` ≥ 2, un seul lieu. Au lancement, le lieu est un établissement. Si un jeu est rattaché, `max_players` ne dépasse pas son `max_players`.
- Lieu : nom, adresse, ville et type obligatoires. SIRET de 14 chiffres, unique quand il est renseigné.
- Participation : un joueur par partie. Un participant accepté, ou l'organisateur, peut donner un avis.
- Avis : note entière de 1 à 5, commentaire de 2000 caractères maximum. Un avis sur un jeu : une fois par jeu et par partie. Un avis sur un lieu : une fois par partie. Une note entre joueurs : les deux ont participé à la même partie, et aucune auto-notation.
- Publications : quatre publications par mois et par établissement, avec l'espace professionnel complet (P1). Les événements sont illimités.
- Message : 1000 caractères maximum. Le canal privé ne relie que l'organisateur et le responsable du lieu.
- Jeu : au moins une typologie, `min_players` ≤ `max_players`.
- Jeux favoris : 10 au maximum par joueur, un même jeu une seule fois.
- Article et page : titre et slug uniques.
- Partie à domicile : hors périmètre. Si elle est ajoutée plus tard, adresse et ville sont obligatoires, et seule une zone approximative est affichée.

## Conservation et suppression

- **Effacé** : adresse du domicile, 30 jours après la partie.
- **Conservé** : parties passées (anonymisées), avis (auteur anonymisé), catalogue de jeux.
- **Supprimé** : données personnelles du compte à la demande de l'utilisateur, notifications après 90 jours.
- **Exportable** : profil, participations, avis et jeux favoris au format JSON (RGPD).
- **Journal d'audit** : conservé 12 mois, jamais modifié.
- **Consentements** : version et date conservées comme preuve RGPD ; durée de conservation à définir.

## Points à valider

1. Validation du SIRET : automatique ou manuelle ? À décider plus tard ; le rattachement d'un lieu créé par l'équipe reste bloqué tant que ce n'est pas tranché.

## Migrations et données initiales

1. Toute modification de schéma passe par une migration Doctrine (`php bin/console make:migration`), relue avant commit.
2. La messagerie (`message`, `message_read`) est créée par une migration du lancement. Les avis, les invitations, les notes entre joueurs, les articles, les pages, les publications d'établissement (`venue_post`), les abonnements push (`push_subscription`) et le journal d'audit sont créés en P1. Le signalement (`report`) et le consentement (`consent`) sont créés au lancement.
3. Données initiales (fixtures) : catalogue de jeux de départ avec ses typologies, types et services d'établissement, 2 lieux de test, un compte administrateur créé hors dépôt.
4. Une migration ne supprime jamais une colonne en une seule étape : d'abord la colonne n'est plus utilisée, puis elle est supprimée dans une migration suivante.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Backend schema

**In short**: the design target for the schema, derived from the MCD. Today, only `User`, `Game` and `RefreshToken` exist. The other tables are still to be created.

> **Status**: this document describes the design target derived from the MCD. The current implementation (`feature/api-init`) only contains `User`, `Game` and `RefreshToken`, and the routes `/api/health`, `/api/me` and `/api/auth/register`. Four migrations exist (user, game, refresh_token, then an index on `game.created_at`); the other tables remain to be created.

This schema is derived from the MCD (`docs/11_MCD.md`, section 4, and the source `docs/mcd/ludmigo-lancement.mcd`). The MCD's "partie" (session) corresponds to the PRD's meetup.

**How to read**:
- Table and column names are in English.
- In brackets: the attribute or entity of origin in the MCD.
- **(technical)**: field not in the MCD.
- Open points: at the end.

## Entities

| Entity | Represents | MCD origin | Priority |
| --- | --- | --- | --- |
| `User` | Account; player, professional and administrator roles linked one-to-one | UTILISATEUR | P0 |
| `Player` | Player, subtype of `User` | JOUEUR | P0 |
| `Professional` | Venue manager, subtype of `User`; can organise sessions in their venues | PROFESSIONNEL | P1 |
| `Administrator` | Administrator, subtype of `User` | ADMINISTRATEUR | P0 |
| `RefreshToken` | Sign-in refresh token (`refresh_token` table, provided by `gesdinet/jwt-refresh-token-bundle`) | — (technical) | P0 |
| `City` | City | VILLE | P0 |
| `GameType` | Game type (a game has one or more) | TYPOLOGIE | P0 |
| `Interest` | Player interest, distinct from game types | CENTRE_INTERET | P0 |
| `Game` | Board game in the catalogue | JEU | P0 |
| `GameSession` | Session (meetup) around games, organised by a player or a professional | PARTIE | P0 |
| `Participation` | A player's participation in a session | PARTICIPER | P0 |
| `Message` | Session message, group or private channel | MESSAGE | P0 |
| `MessageRead` | A user reading a message | LIRE | P0 |
| `Invitation` | Invitation to a session, to a registered player or an email | INVITATION | P1 |
| `GameReview` | Review of a game, linked to a session | AVIS_JEU | P1 |
| `VenueReview` | Review of a venue, linked to a session held there | AVIS_ETABLISSEMENT | P1 |
| `PlayerReview` | Rating of a player by another participant of the same session | AVIS_JOUEUR | P1 |
| `Notification` | Notification sent to a user | NOTIFICATION | P0 |
| `Venue` | Venue (establishment), with or without a professional account | ETABLISSEMENT | P0 |
| `VenueType` | Venue type | TYPE_ETABLISSEMENT | P0 |
| `VenueService` | Service offered by a venue | SERVICE | P0 |
| `OpeningHour` | Opening hour of a venue | HORAIRE | P0 |
| `VenuePhoto` | Venue photo | PHOTO | P0 |
| `Event` | Venue event (evening, quiz, promotion) | EVENEMENT | P0 |
| `VenuePost` | Venue post (four posts per month, with the full professional area in P1) | PUBLICATION | P1 |
| `Article` | Blog article or news item, written by the team | ARTICLE | P1 |
| `Page` | Editorial page | PAGE | P1 |
| `AuditLog` | Action trace (`audit_log` table) | JOURNAL | P1 |
| `FavoriteGame` | Favourite game of a player (10 at most, PRD rule) | AIMER | P0 |
| `PushSubscription` | A browser's subscription to web notifications (PWA) | — (technical, P1) | P1 |
| `Consent` | GDPR or newsletter consent, with its version and date | CONSENTEMENT | P0 |
| `Report` | Report of a review, a player or a session | SIGNALEMENT | P0 |

Associations without attributes become link tables: `game_game_type` (CLASSER), `player_game_type` (PREFERER), `player_interest` (INTERESSER), `game_session_game` (INCLURE), `venue_game` (DISPOSER), `venue_service_link` (PROPOSER).

## Changes from the previous schema

**In short**: this table says what moved and why.

| Before | Now | Reason |
| --- | --- | --- |
| `user` (nickname, `city` text) | `user` + `player` with `city_id` | HABITER: each player has a city |
| `category`, `game_category` | `game_type`, `game_game_type` | TYPOLOGIE, a game has one or more |
| `place` (`type` enum, `is_active`, `owner_id`) | `venue` (`venue_type_id`, optional `manager_id`, `siret`) | ETABLISSEMENT; a venue can exist without an account |
| `meetup` (single `game_id`, `organizer_id`) | `game_session` with `game_session_game` (0 to N games), `organiser_id` | PARTIE: zero, one or several games |
| `meetup.status`, `approximate_*`, `place_event_id` | removed for now | Not in the MCD, see open points |
| `meetup_participation` (status `left`) | `participation` (`pending`, `accepted`, `refused`) | PARTICIPER; `left` is not in the MCD |
| `review` (one per game or venue) | `game_review`, `venue_review`, `player_review` | Reviews linked to a session, reviews between players |
| `group_message` | `message` (P0) with `channel`, `message_read` | Group and organiser-venue messaging at launch |
| — | `invitation` | INVITATION (P1) |
| `consent` (table) | `consent` (type, version, date, accepted) | GDPR proof: version and date kept (CONSENTEMENT) |
| `contact_message` | removed | The MCD does not store the contact form |
| `place_game`, `place_opening_hour`, `place_event`, `place_post`, `place_photo` | `venue_game`, `opening_hour`, `event`, `venue_post`, `venue_photo` | Renamed to the MCD vocabulary |
| `editorial_page` | `page` | PAGE |
| `notification.channel`, `payload`, `read_at` | removed; `is_read` (boolean, read) | NOTIFICATION carries the read attribute; no delivery channel |
| `audit_log` (`entity_type`, `entity_id`, `changes`) | `audit_log` (`action`, `element`, `action_date`) | JOURNAL |
| `collection_item`, `gamification_task`, `point_event`, `reward` (out of scope) | removed | Not in the MCD; points and rewards are "not at launch" |

## Tables and fields

### `user` (UTILISATEUR)
- `id`: UUID, primary key (id_utilisateur)
- `email`: string(180), **required**, **unique**, indexed
- `password`: string, **required** (hashed, mot_de_passe)
- `roles`: json, **required**, default `["ROLE_USER"]` (technical)
- `created_at`: datetime_immutable, **required** (technical)
- `deleted_at`: datetime_immutable, optional (soft delete, technical)

### `player` (JOUEUR, one-to-one with `user`)
- `id`: UUID, primary key
- `user_id`: FK to `user`, **required**, **unique** (ETRE_JOUEUR)
- `pseudo`: string(40), **required**, **unique**, 3 to 40 characters (pseudonyme)
- `civility`: enum (`madam`, `sir`), **required** (civilite)
- `last_name`: string(120), **required** (nom)
- `first_name`: string(120), **required** (prenom)
- `birth_date`: date_immutable, **required** (date_naissance)
- `biography`: text, optional (biographie)
- `profile_photo`: string(255), optional, http or https address (photo_profil)
- `city_id`: FK to `city`, **required**, indexed (HABITER)

### `professional` (PROFESSIONNEL, one-to-one with `user`)
- `id`: UUID, primary key
- `user_id`: FK to `user`, **required**, **unique** (ETRE_PROFESSIONNEL)

### `administrator` (ADMINISTRATEUR, one-to-one with `user`)
- `id`: UUID, primary key
- `user_id`: FK to `user`, **required**, **unique** (ETRE_ADMINISTRATEUR)
- `rights`: json, **required** (droits, back-office access)

### `city` (VILLE)
- `id`: UUID, **required**
- `name`: string(120), **required**, indexed (nom_ville)

### `game_type` (TYPOLOGIE)
- `id`: UUID, **required**
- `name`: string(80), **required**, **unique** (nom_typologie)

### `interest` (CENTRE_INTERET)
- `id`: UUID, **required**
- `name`: string(80), **required**, **unique** (nom_centre_interet)

### `player_game_type` (PREFERER)
- `player_id`: FK to `player`, **required**
- `game_type_id`: FK to `game_type`, **required**
- **Unique** constraint: (`player_id`, `game_type_id`)

### `player_interest` (INTERESSER)
- `player_id`: FK to `player`, **required**
- `interest_id`: FK to `interest`, **required**
- **Unique** constraint: (`player_id`, `interest_id`)

### `game` (JEU)
- `id`: UUID, **required**
- `name`: string(180), **required**, indexed (nom_jeu)
- `description`: text, optional, 5000 characters at most (description_jeu)
- `rules`: text, optional (regles)
- `purchase_link`: string(255), optional, http or https address (lien_achat)
- `status`: enum (`to_validate`, `validated`, `refused`), **required**, default `to_validate` (statut_jeu). Only validated games appear in the catalogue.
- `min_players`: smallint, **required**, between 1 and 32767 (nb_joueurs_min)
- `max_players`: smallint, **required**, ≥ `min_players`, 32767 at most (nb_joueurs_max)
- `duration_minutes`: smallint, optional, between 1 and 32767 (duree_minutes)
- `difficulty`: enum (`beginner`, `intermediate`, `expert`), **required**, default `beginner` (difficulte)
- `image_url`: string(255), optional, http or https address (image_jeu)
- `suggested_by_id`: FK to `player`, optional, indexed (SUGGERER, at most one player per game)
- `created_at`: datetime_immutable, **required**, indexed (default ordering, technical)

### `game_game_type` (CLASSER)
- `game_id`: FK to `game`, **required**
- `game_type_id`: FK to `game_type`, **required**
- **Unique** constraint: (`game_id`, `game_type_id`); at least one game type per game

### `favorite_game` (AIMER)
- `player_id`: FK to `player`, **required**, indexed
- `game_id`: FK to `game`, **required**
- `created_at`: datetime_immutable, **required** (technical)
- **Unique** constraint: (`player_id`, `game_id`); 10 games at most per player (PRD rule, not in the MCD)

### `venue_type` (TYPE_ETABLISSEMENT)
- `id`: UUID, **required**
- `name`: string(80), **required**, **unique** (nom_type)

### `venue_service` (SERVICE)
- `id`: UUID, **required**
- `name`: string(80), **required**, **unique** (nom_service)

### `venue` (ETABLISSEMENT)
- `id`: UUID, **required**
- `name`: string(180), **required** (nom_etablissement)
- `address`: string(255), **required** (adresse)
- `siret`: string(14), optional, **unique** when filled in (siret)
- `description`: text, optional (description_univers)
- `city_id`: FK to `city`, **required**, indexed (SITUER)
- `venue_type_id`: FK to `venue_type`, **required** (CATEGORISER)
- `manager_id`: FK to `professional`, optional, indexed (GERER). Empty for a venue created by the team without an account.
- `latitude`, `longitude`: decimal(9,6), optional, indexed (technical, computed from the address)

### `venue_game` (DISPOSER)
- `venue_id`: FK to `venue`, **required**
- `game_id`: FK to `game`, **required**
- **Unique** constraint: (`venue_id`, `game_id`)

### `venue_service_link` (PROPOSER)
- `venue_id`: FK to `venue`, **required**
- `service_id`: FK to `venue_service`, **required**
- **Unique** constraint: (`venue_id`, `service_id`)

### `opening_hour` (HORAIRE)
- `id`: UUID, **required**
- `venue_id`: FK to `venue`, **required**, indexed (OUVRIR)
- `day_of_week`: smallint (0 to 6), **required** (jour)
- `opens_at`, `closes_at`: time, **required** (heure_ouverture, heure_fermeture)

### `venue_photo` (PHOTO)
- `id`: UUID, **required**
- `venue_id`: FK to `venue`, **required**, indexed (ILLUSTRER)
- `file`: string(255), **required** (fichier)

### `event` (EVENEMENT)
- `id`: UUID, **required**
- `venue_id`: FK to `venue`, **required**, indexed (PROGRAMMER)
- `title`: string(180), **required** (titre_evenement)
- `starts_at`: datetime_immutable, **required**, indexed (date_heure_evenement)
- `recurrence_rule`: string(255), optional (regle_recurrence, for example "every Thursday")
- `description`: text, optional (description_evenement)

### `venue_post` (PUBLICATION)
- `id`: UUID, **required**
- `venue_id`: FK to `venue`, **required**, indexed (PUBLIER)
- `content`: text, **required** (contenu_publication)
- `published_at`: datetime_immutable, **required** (date_publication)

### `article` (ARTICLE)
- `id`: UUID, **required**
- `author_id`: FK to `administrator`, **required** (REDIGER)
- `game_id`: FK to `game`, optional, indexed (MENTIONNER, one game at most)
- `title`: string(180), **required** (titre_article)
- `slug`: string(190), **required**, **unique** (technical)
- `content`: text, **required** (contenu_article)
- `article_date`: datetime_immutable, **required**, indexed (date_article)

### `page` (PAGE)
- `id`: UUID, **required**
- `slug`: string(190), **required**, **unique** (technical)
- `title`: string(180), **required** (titre_page)
- `content`: text, **required** (contenu_page)

### `game_session` (PARTIE)
- `id`: UUID, **required**
- `organiser_id`: FK to `user`, **required**, indexed (ORGANISER). A player or a professional, never an administrator.
- `title`: string(180), **required** (titre_partie)
- `description`: text, optional (description_partie)
- `starts_at`: datetime_immutable, **required**, indexed, in the future at creation (date_heure_partie)
- `max_players`: smallint, **required**, ≥ 2 (nb_joueurs)
- `validation_mode`: enum (`manual`, `automatic`), **required**, default `manual` (mode_validation)
- `status`: enum (`open`, `cancelled`), **required**, default `open` (statut_partie)
- `beginners_welcome`: boolean, **required**, default `false` (debutants_bienvenus), **P1**
- `venue_id`: FK to `venue`, **required at launch**, indexed (ACCUEILLIR). A venue, no home at launch.
- `home_city_id`: FK to `city`, optional, reserved for home sessions (LOCALISER, later)
- `home_address`: string(255), optional, reserved for home sessions (adresse_domicile). **Never exposed** outside accepted participants. **Erased 30 days after the session.**
- `created_at`: datetime_immutable, **required** (technical)

### `game_session_game` (INCLURE)
- `game_session_id`: FK to `game_session`, **required**
- `game_id`: FK to `game`, **required**
- **Unique** constraint: (`game_session_id`, `game_id`); zero, one or several games per session

### `participation` (PARTICIPER)
- `player_id`: FK to `player`, **required**
- `game_session_id`: FK to `game_session`, **required**
- Composite primary key: (`player_id`, `game_session_id`), so one participation per player and session
- `status`: enum (`pending`, `accepted`, `refused`), **required**, default `pending` (statut_participation)
- `joined_at`: datetime_immutable, **required** (technical)

### `message` (MESSAGE)
- `id`: UUID, **required**
- `game_session_id`: FK to `game_session`, **required**, indexed (CONTENIR)
- `sender_id`: FK to `user`, **required** (ENVOYER)
- `body`: text, **required**, 1000 characters at most (contenu_message)
- `channel`: enum (`group`, `private`), **required** (canal_message). The private channel links the organiser and the venue manager.
- `sent_at`: datetime_immutable, **required**, indexed (date_envoi)
- Index on (`game_session_id`, `sent_at`)

### `message_read` (LIRE)
- `user_id`: FK to `user`, **required**
- `message_id`: FK to `message`, **required**
- `read_at`: datetime_immutable, **required** (technical)
- Composite primary key: (`user_id`, `message_id`)

### `invitation` (INVITATION, P1)
- `id`: UUID, **required**
- `game_session_id`: FK to `game_session`, **required**, indexed (LANCER)
- `invited_player_id`: FK to `player`, optional, indexed (RECEVOIR). Filled in once the invitee has an account.
- `invited_email`: string(180), **required** (email_invite)
- `invited_at`: datetime_immutable, **required** (date_invitation)
- `status`: enum (`sent`, `accepted`, `refused`), **required**, default `sent` (statut_invitation)
- `token`: string(64), **required**, **unique** (technical, invitation link)

### `game_review` (AVIS_JEU, P1)
- `id`: UUID, **required**
- `player_id`: FK to `player`, **required**, indexed (DONNER)
- `game_id`: FK to `game`, **required**, indexed (EVALUER)
- `game_session_id`: FK to `game_session`, **required**, indexed (FONDER_JEU)
- `rating`: smallint, **required**, between 1 and 5 (note_jeu, stars)
- `comment`: text, optional, 2000 characters at most (commentaire_jeu)
- `reviewed_at`: datetime_immutable, **required** (date_avis_jeu)
- **Unique** constraint: (`player_id`, `game_id`, `game_session_id`)

### `venue_review` (AVIS_ETABLISSEMENT, P1)
- `id`: UUID, **required**
- `player_id`: FK to `player`, **required**, indexed (DEPOSER)
- `venue_id`: FK to `venue`, **required**, indexed (CRITIQUER). Must be the venue of the session.
- `game_session_id`: FK to `game_session`, **required**, indexed (FONDER_LIEU)
- `rating`: smallint, **required**, between 1 and 5 (note_etablissement, stars)
- `comment`: text, optional, 2000 characters at most (commentaire_etablissement)
- `reviewed_at`: datetime_immutable, **required** (date_avis_etablissement)
- `reply`: text, optional (reponse_etablissement, one per review)
- `reply_at`: datetime_immutable, optional (date_reponse_etablissement)
- **Unique** constraint: (`player_id`, `game_session_id`)

### `player_review` (AVIS_JOUEUR, P1)
- `id`: UUID, **required**
- `author_id`: FK to `player`, **required**, indexed (EMETTRE)
- `reviewed_player_id`: FK to `player`, **required**, indexed (NOTER). Different from `author_id`.
- `game_session_id`: FK to `game_session`, **required**, indexed (SUIVRE). Both players took part in this session.
- `rating`: smallint, **required**, between 1 and 5 (note_joueur, stars)
- `comment`: text, optional, 2000 characters at most (commentaire_joueur)
- `reviewed_at`: datetime_immutable, **required** (date_avis_joueur)
- **Unique** constraint: (`author_id`, `reviewed_player_id`, `game_session_id`), proposal not settled in the MCD

### `notification` (NOTIFICATION)
- `id`: UUID, **required**
- `recipient_id`: FK to `user`, **required**, indexed (AVERTIR)
- `type`: enum (`new_session`, `validation`, `event`, `conversation`, `news`), **required** (type_notification)
- `content`: text, **required** (contenu_notification)
- `created_at`: datetime_immutable, **required**, indexed (date_notification)
- `is_read`: boolean, **required**, default `false` (read)

### `push_subscription` (P1)
- `id`: UUID, **required**
- `user_id`: FK to `user`, **required**, indexed
- `endpoint`: string(500), **required**, **unique**
- `keys`: json, **required**
- `created_at`: datetime_immutable, **required**

### `audit_log` (JOURNAL)
- `id`: UUID, **required**
- `user_id`: FK to `user`, **required** (TRACER)
- `action`: string(80), **required** (action)
- `element`: string(255), **required** (element_concerne)
- `action_date`: datetime_immutable, **required**, indexed (date_action)
- Write only. No password or personal data in the fields.

### `report` (SIGNALEMENT)
- `id`: UUID, **required**
- `reporter_id`: FK to `user`, **required**, indexed
- `target_type`: enum (`game_review`, `venue_review`, `player_review`, `user`, `game_session`), **required**
- `target_id`: UUID, **required**, indexed
- `reason`: string(255), **required**
- `status`: enum (`open`, `handled`, `rejected`), default `open`, indexed
- `handled_by_id`: FK to `user` (administrator), optional
- `handled_at`: datetime_immutable, optional (target: within 48 hours)
- `created_at`: datetime_immutable, **required**

### `refresh_token`
- Table provided by `gesdinet/jwt-refresh-token-bundle`, unchanged.

## Relations

**In short**: who is linked to whom, and through which table.

- `User` 1 - 0..1 `Player`, `Professional` and `Administrator`: roles can be combined (ETRE_*, one-to-one)
- `User` 1 - N `GameSession` (organiser, ORGANISER)
- `GameSession` N - N `Game` through `game_session_game` (INCLURE)
- `Player` N - N `GameSession` through `Participation` (PARTICIPER)
- `GameSession` 1 - N `Message` (CONTENIR); `User` 1 - N `Message` (ENVOYER); `User` N - N `Message` through `MessageRead` (LIRE)
- `GameSession` 1 - N `Invitation` (LANCER); `Player` 0..1 - N `Invitation` (RECEVOIR)
- `Venue` 0..N - 0..1 `GameSession` (ACCUEILLIR); `City` 0..1 - N `GameSession` (LOCALISER, later)
- `Venue` N - 1 `City` (SITUER); `Venue` N - 1 `VenueType` (CATEGORISER)
- `Professional` 0..1 - N `Venue` (GERER); a venue created by the team has no manager
- `Venue` N - N `Game` through `venue_game` (DISPOSER); `Venue` N - N `VenueService` through `venue_service_link` (PROPOSER)
- `Venue` 1 - N `OpeningHour` (OUVRIR), `VenuePhoto` (ILLUSTRER), `Event` (PROGRAMMER), `VenuePost` (PUBLIER)
- `Player` N - N `Game` through `FavoriteGame` (AIMER); `Player` N - N `GameType` through `player_game_type` (PREFERER); `Player` N - N `Interest` through `player_interest` (INTERESSER)
- `Player` 1 - 1 `City` (HABITER); `Player` 0..N - 0..1 `Game` (SUGGERER)
- `Game` N - N `GameType` through `game_game_type` (CLASSER, at least one type)
- `Game` 1 - N `GameReview` (EVALUER); `Venue` 1 - N `VenueReview` (CRITIQUER); `Player` 1 - N `GameReview`, `VenueReview`, `PlayerReview` (author)
- `GameSession` 1 - N `GameReview`, `VenueReview`, `PlayerReview` (FONDER_JEU, FONDER_LIEU, SUIVRE)
- `Player` 1 - N `PlayerReview` as author (EMETTRE) and as reviewed player (NOTER)
- `Administrator` 1 - N `Article` (REDIGER); `Article` 0..1 - N `Game` (MENTIONNER)
- `User` 1 - N `Notification` (AVERTIR); `User` 1 - N `AuditLog` (TRACER); `User` 1 - N `Report` (author); `User` 1 - N `PushSubscription`
- `Player` 1 - N `Consent` (CONSENTIR)

## Data ownership

- A player owns their profile, participations, reviews, favourite games, preferences and notifications.
- A session belongs to its organiser; a venue manager can view it, without editing it, when it takes place in one of their venues.
- A venue belongs to its manager. A venue created by the team without an account belongs to Ludmigo until it is attached to a professional account after SIRET validation.
- A venue manager owns the games, opening hours, events, posts and photos of their venue.
- The game catalogue, game types, cities, venue types and services, articles and pages belong to Ludmigo (administrator write access).
- The group channel is readable by the organiser and accepted participants. The private channel is readable by the organiser and the venue manager.
- Contact messages are not stored (the MCD does not provide for it).
- The audit log is write-only: nobody edits or deletes it, not even an administrator.
- An administrator role (`ROLE_ADMIN`) is granted manually, never at sign-up.

## Authentication flows

1. **Sign-up**: email, password and nickname, then a 6-digit code sent by email (valid 10 minutes, 5 attempts) that opens the account. The player profile data (civility, name, first name, date of birth, city) is requested at sign-up. The age box (15 or older, or parental consent) is required and its consent is recorded in `consent` (type `age`).
2. **Sign-in**: email and password, then a 6-digit code sent by email. The JWT (1 h) and the refresh token (30 days) are issued only after that code; the password alone gives no token.
3. **Reset**: single-use link valid for 1 h, sent by email.
4. **Session**: refresh token revoked on sign-out and on password change.

## Authorisation rules

**In short**: who can read, create, update and delete each entity.

| Entity | Read | Create | Update | Delete |
| --- | --- | --- | --- | --- |
| `User` | Self (full); others (nickname only) | Sign-up | Self | Self (anonymisation) |
| `Game` | Everyone (validated); the suggestion's author | Administrator; player (suggestion, status `to_validate`) | Administrator | Administrator |
| `GameType`, `Interest`, `City`, `VenueType`, `VenueService` | Everyone | Administrator | Administrator | Administrator |
| `Venue` | Everyone; manager (own) | Administrator; manager (own venue) | Manager (own, without the SIRET); administrator | Administrator |
| `GameSession` | Everyone (open) | Player or professional (managed venue, or a team venue) | Organiser (until it starts); administrator | Organiser; administrator |
| `Participation` | Session participants | Signed-in player, open session | Organiser (accept, refuse) | Self (leave: deletion) |
| `Message` | Group channel: organiser and accepted participants. Private channel: organiser and venue manager | Participants allowed in the channel | Never | Author |
| `MessageRead` | Self | Self | Never | Self |
| `Invitation` | Organiser and invitee | Organiser | Invitee (accept, refuse) | Organiser |
| `GameReview` | Everyone | Player who took part in the session (one per game and per session) | Author | Author; administrator |
| `VenueReview` | Everyone | Player who took part in a session held at this venue (one per session) | Author | Author; administrator |
| `PlayerReview` | To validate | Player who took part in the same session, not rating themselves | Author | Author; administrator |
| `FavoriteGame` | Self | Self (10 at most) | Never | Self |
| `Notification` | Recipient | System | Recipient (mark as read) | Recipient |
| `VenueService`, `OpeningHour`, `VenuePhoto`, `Event`, `VenuePost` | Everyone | Manager (own venue) | Manager | Manager; administrator |
| `Article`, `Page` | Everyone (published) | Administrator | Administrator | Administrator |
| `PushSubscription` | Self | Self | Never | Self |
| `Report` | Administrator | Signed-in user | Administrator (handling) | Administrator |
| `Consent` | Self; administrator | System, at sign-up | Never (new version) | Never (proof) |
| `AuditLog` | Administrator | System | Never | Never |

## Data validation

- Email: valid format, unique, 180 characters maximum.
- Password: 12 to 256 characters, with one uppercase letter, one lowercase letter, one digit and one special character.
- Nickname: 3 to 40 characters, letters, digits, hyphens and underscores.
- Player: civility, name, first name, date of birth and city required. GDPR consent is traced in `consent`.
- Session: future date at creation, `max_players` ≥ 2, one place only. At launch, the place is a venue. If a game is attached, `max_players` does not exceed its `max_players`.
- Venue: name, address, city and type required. SIRET of 14 digits, unique when filled in.
- Participation: one per player and session. An accepted participant, or the organiser, can leave a review.
- Review: whole rating from 1 to 5, comment of 2000 characters maximum. A game review: once per game and per session. A venue review: once per session. A player rating: both took part in the same session, and no self-rating.
- Posts: four posts per month and per venue, with the full professional area (P1). Events are unlimited.
- Message: 1000 characters maximum. The private channel only links the organiser and the venue manager.
- Game: at least one game type, `min_players` ≤ `max_players`.
- Favourite games: 10 at most per player, the same game only once.
- Article and page: unique title and slug.
- Home session: out of scope. If added later, address and city are required, and only an approximate area is shown.

## Retention and deletion

- **Erased**: the home address, 30 days after the session.
- **Kept**: past sessions (anonymised), reviews (author anonymised), game catalogue.
- **Deleted**: the account's personal data at the user's request, notifications after 90 days.
- **Exportable**: profile, participations, reviews and favourite games as JSON (GDPR).
- **Audit log**: kept 12 months, never edited.
- **Consents**: version and date kept as GDPR proof; retention period to define.

## Open points

1. SIRET validation: automatic or manual? To be decided later; attaching a venue created by the team stays blocked until it is decided.

## Migrations and initial data

1. Every schema change goes through a Doctrine migration (`php bin/console make:migration`), reviewed before commit.
2. Messaging (`message`, `message_read`) is created by a launch migration. Reviews, invitations, player ratings, articles, pages, venue posts (`venue_post`), push subscriptions (`push_subscription`) and the audit log are created in P1. Reports (`report`) and consents (`consent`) are created at launch.
3. Initial data (fixtures): starter game catalogue with its game types, venue types and services, 2 test venues, an administrator account created outside the repository.
4. A migration never drops a column in a single step: first the column is no longer used, then it is dropped in a later migration.
