# Parcours de l'appli

**En bref** : ce document liste les écrans, les parcours (étapes numérotées), et ce qui se passe à chaque action (succès, erreur, état vide). Sert de référence avant de coder un écran.

## Points d'entrée

1. Ouvrir le site web ou la PWA installée (accès direct).
2. Suivre un lien partagé vers une rencontre, une fiche de jeu ou un lieu (lien profond).
3. Recevoir un email : rencontre rejointe, rappel, annulation. Notification web push avec la PWA (P1).
4. Scanner le QR code d'une affiche dans un lieu partenaire.

## Liste des écrans

| Écran | Rôle | Données nécessaires |
| --- | --- | --- |
| Accueil | Rencontres proches et prochaines, jeux mis en avant | Rencontres à venir, localisation (facultative) |
| Recherche de rencontres | Filtrer par jeu, lieu, date, nombre de places | Rencontres, jeux, lieux |
| Détail d'une rencontre | Voir le jeu, le lieu, les participants ; rejoindre | Rencontre, participants, statut de l'utilisateur |
| Créer une rencontre | Choisir un jeu, un lieu, une date, un nombre de places | Jeux, lieux, utilisateur connecté |
| Gestion des demandes (organisateur) | Accepter ou refuser les joueurs qui demandent à rejoindre | Demandes, participants |
| Catalogue de jeux | Parcourir et filtrer les jeux | Jeux (nom, catégorie, joueurs, durée, niveau) |
| Fiche de jeu | Description, avis, rencontres liées | Jeu, avis, rencontres |
| Carte d'exploration | Carte des lieux et des rencontres ; filtres par catégorie et ville ; recherche par mots-clés | Lieux publics, rencontres |
| Fiche de lieu | Adresse, horaires, jeux, événements, rencontres du lieu | Lieu, rencontres |
| Connexion / inscription | Créer ou retrouver son compte | Identifiants |
| Réinitialisation du mot de passe | Recevoir un lien par email | Email |
| Onboarding | Présentation, choix facultatif de jeux préférés, localisation facultative | Jeux, utilisateur connecté |
| Profil | Infos personnelles, jeux favoris, rencontres passées et à venir | Utilisateur, jeux favoris, rencontres |
| Paramètres | Compte, préférences d'email, export et suppression du compte | Utilisateur |
| Inscription professionnelle | Créer le compte d'un lieu (gratuit au lancement) | Identifiants, infos du lieu |
| Tableau de bord du lieu | Gérer la fiche : horaires, jeux, événements et soirées récurrentes, publications, photos, avis. Statistiques hors périmètre | Lieu, événements, avis |
| Blog et actualités | Lire les articles publiés | Articles publiés |
| Pages éditoriales | Lire les pages « À propos » et informations pratiques | Pages éditoriales |
| Contact | Formulaire avec choix du sujet, puis page de confirmation | Sujets : question, bug, partenariat, presse, autre |
| Groupe de la rencontre (P1) | Lien vers le groupe externe et export calendrier, réservés aux participants acceptés | Lien du groupe, date de la rencontre |
| Mentions légales et cookies | CGU, mentions légales, politique de cookies | Pages légales |
| Back office (administrateur) | Catalogue, articles, pages, modération, comptes, journal d'audit. Interface web séparée, réservée à `ROLE_ADMIN` | Données de gestion |

## Parcours principaux

**Trouver et rejoindre une rencontre**

1. Accueil → « Rechercher ».
2. Choisir les filtres.
3. Recherche de rencontres → ouvrir une rencontre.
4. Détail → « Rejoindre ».
5. Succès : « Je participe ».

**Créer une rencontre**

1. Accueil → « Créer ».
2. Remplir le formulaire → « Publier ».
3. Succès : la rencontre apparaît dans la recherche.

**Inscrire son lieu (gestionnaire)**

1. Connexion ou inscription → « Inscrire mon lieu ».
2. Inscription professionnelle → valider.
3. Succès : fiche créée, en attente d'activation.

**Publier un événement (gestionnaire de lieu)**

1. Tableau de bord du lieu → « Événements » → « Créer ».
2. Remplir → publier.
3. Succès : l'événement apparaît sur la fiche du lieu.

## Parcours alternatifs

- **Annuler sa participation** : Détail → « Quitter » → confirmer → retour à la liste.
- **Modifier une rencontre** : Détail → « Modifier » (organisateur seul) → formulaire de création en mode édition.
- **Rejoindre sans être connecté** : « Rejoindre » → connexion → retour automatique au Détail.
- **Passer une étape d'onboarding** : « Plus tard » sur la sélection des jeux préférés.
- **Valider un joueur** : Détail → « Demandes » → « Accepter » ou « Refuser ». Le joueur est prévenu par notification.
- **Donner un avis** : fiche de jeu ou de lieu → « Donner un avis » (seulement après une participation acceptée) → note et commentaire → retour à la fiche.
- **Envoyer une demande de contact** : Contact → choix du sujet → formulaire → page de confirmation.
- **Annuler sa rencontre** : Détail → « Annuler la rencontre » (organisateur seul) → confirmer → participants prévenus par email.
- **Signaler un contenu** : avis, profil ou rencontre → « Signaler » → motif → confirmer.
- **Gérer ses jeux favoris** : Profil → « Jeux favoris » → ajouter ou retirer (10 au maximum) → retour au profil.
- **Exporter ou supprimer son compte** : Paramètres → « Exporter mes données » ou « Supprimer mon compte » → confirmer.
- **Programmer une soirée récurrente** : Tableau de bord → « Événements » → « Créer » → répétition (par exemple chaque jeudi) → publier.

## Détail des actions

Pour chaque action : déclencheur, validation, chargement, succès, erreur, écran suivant.

| Action | Déclencheur | Validation | Chargement | Succès | Erreur | Écran suivant |
| --- | --- | --- | --- | --- | --- | --- |
| Rejoindre une rencontre | Bouton « Rejoindre » | Connecté et place libre | Bouton désactivé, spinner | Participant ajouté, compteur mis à jour | « Complet » ou « Échec, réessayez » | Détail (mis à jour) |
| Demander à rejoindre (validation manuelle) | Bouton « Demander à rejoindre » | Connecté, place libre | Bouton désactivé | « Demande envoyée » ; place prise seulement après acceptation | « Échec, réessayez » | Détail (demande en attente) |
| Quitter une rencontre | Bouton « Quitter » | Confirmation | Bouton désactivé | Participant retiré | Échec réseau | Détail |
| Créer une rencontre | Bouton « Publier » | Jeu, lieu, date future, places ≥ 2 | Bouton désactivé | Confirmation | Champs en erreur sous le formulaire | Détail de la rencontre |
| Accepter ou refuser un joueur | Boutons « Accepter » et « Refuser » | Rencontre non commencée | Bouton désactivé | Liste mise à jour, joueur notifié | Échec réseau | Demandes |
| Annuler une rencontre | Bouton « Annuler la rencontre » | Organisateur, confirmation | Bouton désactivé | Rencontre annulée, participants prévenus par email | Échec réseau | Détail |
| Inscription | Bouton « Créer mon compte » | Champs valides, âge et CGU cochés | Bouton actif : à l'envoi, les erreurs s'affichent sous chaque champ | Code demandé par email, puis connecté | Email déjà utilisé, champ invalide, code faux ou expiré | Accueil |
| Connexion | Bouton « Se connecter » | Email et mot de passe renseignés | Bouton actif : à l'envoi, les erreurs s'affichent sous chaque champ | Code demandé par email, puis connecté | « Identifiants incorrects » (les deux champs en rouge) ; code faux ou expiré sous le champ | Écran précédent ou Accueil |
| Réinitialiser le mot de passe | Lien « Mot de passe oublié » | Email valide | Bouton actif : à l'envoi, l'erreur s'affiche sous le champ | « Email envoyé » (message neutre) | Erreur réseau | Connexion |
| Publier un avis | Bouton « Donner un avis » | Participation acceptée à la rencontre ; une fois par jeu et par rencontre (et une fois par lieu et par rencontre) | Bouton désactivé | Avis affiché | « Avis impossible sans participation » | Fiche |
| Publier un événement (lieu) | Bouton « Publier » | Titre, date future | Bouton désactivé | Événement visible sur la fiche du lieu | Champs en erreur | Tableau de bord |
| Programmer une soirée récurrente (lieu) | Bouton « Publier » | Titre, date future, règle de répétition valide | Bouton désactivé | Chaque occurrence visible comme une rencontre | Champs en erreur | Tableau de bord |
| Envoyer le formulaire de contact | Bouton « Envoyer » | Sujet, nom, email, message | Bouton désactivé | Page de confirmation | Champs en erreur | Confirmation |
| Signaler un contenu | Bouton « Signaler » | Connecté, motif renseigné | Bouton désactivé | « Signalement envoyé » | « Échec, réessayez » | Écran d'origine |
| Exporter mes données | Bouton « Exporter mes données » | Connecté | Bouton désactivé | Fichier de données téléchargé | Échec réseau | Paramètres |
| Ajouter un jeu favori | Bouton « Ajouter aux favoris » | Connecté, 10 favoris au maximum | Bouton désactivé | Jeu ajouté au profil | « Limite de 10 jeux atteinte » ou « Échec, réessayez » | Profil |

## Règles de navigation

- **Onglets (mobile)** : Accueil, Rechercher, Créer, Jeux, Profil.
- **Bouton retour** : revient à l'écran précédent. Après une connexion lancée depuis une action, revient à cette action.
- **Liens profonds** : `/rencontres/:id`, `/jeux/:id`, `/lieux/:id` s'ouvrent directement, même non connecté (lecture seule).
- **Accès gestionnaire** : l'onglet « Mon lieu » n'apparaît que pour un compte `ROLE_PLACE`.
- **Back office** : web seulement, réservé à `ROLE_ADMIN`.

## États vides et bloqués

- **Aucune rencontre trouvée** : message, et proposition d'élargir la zone ou la date.
- **Localisation refusée** : recherche par ville saisie à la place.
- **Hors ligne** : bandeau « Pas de connexion ». Données en cache en lecture seule. Actions d'écriture désactivées.
- **Session expirée** : redirection vers la connexion, avec « Reconnectez-vous ».
- **Rencontre supprimée ou annulée** : écran « Cette rencontre n'est plus disponible », avec un lien vers la recherche.
- **Lieu en attente d'activation** : fiche visible seulement par son gestionnaire, avec « Votre lieu est en cours de validation ».
- **Aucun événement ou article** : message neutre, avec un lien vers la carte ou le blog.
- **Demande en attente** : le bouton devient « Demande envoyée », désactivé.

## Première utilisation

1. Écran de bienvenue : une phrase, un bouton « Découvrir ».
2. Inscription : email, mot de passe, pseudo, puis code reçu par email.
3. Choix facultatif de jeux préférés : 3 suggérés (passable), enregistrés dans le profil.
4. Autorisation de localisation : facultative, expliquée.
5. Arrivée sur l'Accueil, avec les rencontres proches.
6. Bandeau de cookies sur le web : accepter, refuser ou ignorer. Sans choix, aucun cookie non essentiel n'est déposé.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# App flow

**In short**: this document lists the screens, the flows (numbered steps) and what happens on each action (success, error, empty state). Use it as the reference before coding a screen.

## Entry points

1. Open the website or the installed PWA (direct access).
2. Follow a shared link to a meetup, a game page or a venue (deep link).
3. Receive an email: meetup joined, reminder, cancellation. Web push notification with the PWA (P1).
4. Scan the QR code on a poster in a partner venue.

## Screen list

| Screen | Role | Data needed |
| --- | --- | --- |
| Home | Nearby and upcoming meetups, featured games | Upcoming meetups, location (optional) |
| Meetup search | Filter by game, venue, date, number of seats | Meetups, games, venues |
| Meetup detail | See the game, the venue, the participants; join | Meetup, participants, user status |
| Create a meetup | Choose a game, a venue, a date, a number of seats | Games, venues, signed-in user |
| Request management (organiser) | Accept or refuse the players who ask to join | Requests, participants |
| Game catalogue | Browse and filter games | Games (name, category, players, duration, level) |
| Game page | Description, reviews, related meetups | Game, reviews, meetups |
| Exploration map | Map of venues and meetups; filters by category and city; keyword search | Public venues, meetups |
| Venue page | Address, hours, games, events, venue meetups | Venue, meetups |
| Sign-in / sign-up | Create or recover an account | Credentials |
| Password reset | Receive a link by email | Email |
| Onboarding | Welcome, optional choice of favourite games, optional location | Games, signed-in user |
| Profile | Personal info, favourite games, past and upcoming meetups | User, favourite games, meetups |
| Settings | Account, email preferences, account export and deletion | User |
| Professional sign-up | Create a venue's account (free at launch) | Credentials, venue information |
| Venue dashboard | Manage the page: hours, games, events and recurring evenings, posts, photos, reviews. Statistics out of scope | Venue, events, reviews |
| Blog and news | Read published articles | Published articles |
| Editorial pages | Read the "About" and practical information pages | Editorial pages |
| Contact | Form with a choice of subject, then a confirmation page | Subjects: question, bug, partnership, press, other |
| Meetup group (P1) | Link to the external group and calendar export, for accepted participants only | Group link, meetup date |
| Legal notice and cookies | Terms of use, legal notice, cookie policy | Legal pages |
| Back office (administrator) | Catalogue, articles, pages, moderation, accounts, audit log. Separate web interface, reserved for `ROLE_ADMIN` | Management data |

## Main flows

**Find and join a meetup**

1. Home → "Search".
2. Choose the filters.
3. Meetup search → open a meetup.
4. Detail → "Join".
5. Success: "You are taking part".

**Create a meetup**

1. Home → "Create".
2. Fill in the form → "Publish".
3. Success: the meetup appears in the search.

**Register a venue (manager)**

1. Sign in or sign up → "Register my venue".
2. Professional sign-up → submit.
3. Success: page created, awaiting activation.

**Publish an event (venue manager)**

1. Venue dashboard → "Events" → "Create".
2. Fill in → publish.
3. Success: the event appears on the venue page.

## Alternative flows

- **Cancel your participation**: Meetup detail → "Leave" → confirm → back to the list.
- **Edit a meetup**: Detail → "Edit" (organiser only) → creation form in edit mode.
- **Join without being signed in**: "Join" → sign-in → automatic return to the Meetup detail.
- **Skip an onboarding step**: "Later" on the favourite games selection.
- **Validate a player**: Meetup detail → "Requests" → "Accept" or "Refuse". The player is notified.
- **Leave a review**: game or venue page → "Leave a review" (only after an accepted participation) → rating and comment → back to the page.
- **Send a contact request**: Contact → choice of subject → form → confirmation page.
- **Cancel your meetup**: Meetup detail → "Cancel the meetup" (organiser only) → confirm → participants warned by email.
- **Report content**: review, profile or meetup → "Report" → reason → confirm.
- **Manage your favourite games**: Profile → "Favourite games" → add or remove (10 at most) → back to the profile.
- **Export or delete your account**: Settings → "Export my data" or "Delete my account" → confirm.
- **Schedule a recurring evening**: Venue dashboard → "Events" → "Create" → repetition (for example every Thursday) → publish.

## Action details

For each action: trigger, validation, loading, success, error, next screen.

| Action | Trigger | Validation | Loading | Success | Error | Next screen |
| --- | --- | --- | --- | --- | --- | --- |
| Join a meetup | "Join" button | Signed in and seat available | Button disabled, spinner | Participant added, counter updated | "Full" or "Failed, try again" | Detail (updated) |
| Ask to join (manual validation) | "Ask to join" button | Signed in, seat available | Button disabled | "Request sent"; seat taken only after acceptance | "Failed, try again" | Detail (request pending) |
| Leave a meetup | "Leave" button | Confirmation | Button disabled | Participant removed | Network failure | Detail |
| Create a meetup | "Publish" button | Game, venue, future date, seats ≥ 2 | Button disabled | Confirmation | Fields in error under the form | Meetup detail |
| Accept or refuse a player | "Accept" and "Refuse" buttons | Meetup not started | Button disabled | List updated, player notified | Network failure | Requests |
| Cancel a meetup | "Cancel the meetup" button | Organiser, confirmation | Button disabled | Meetup cancelled, participants warned by email | Network failure | Detail |
| Sign-up | "Create my account" button | Valid fields, age and terms ticked | Button active: on submit, errors show under each field | Code requested by email, then signed in | Email already used, invalid field, wrong or expired code | Home |
| Sign-in | "Sign in" button | Email and password filled in | Button active: on submit, errors show under each field | Code requested by email, then signed in | "Incorrect credentials" (both fields in red); wrong or expired code under the field | Previous screen or Home |
| Reset the password | "Forgot password" link | Valid email | Button active: on submit, the error shows under the field | "Email sent" (neutral message) | Network error | Sign-in |
| Publish a review | "Leave a review" button | Accepted participation in the meetup; once per game and per meetup (and once per venue and per meetup) | Button disabled | Review displayed | "Review impossible without participation" | Page |
| Publish an event (venue) | "Publish" button | Title, future date | Button disabled | Event visible on the venue page | Fields in error | Dashboard |
| Schedule a recurring evening (venue) | "Publish" button | Title, future date, valid repetition rule | Button disabled | Each occurrence visible as a meetup | Fields in error | Dashboard |
| Send the contact form | "Send" button | Subject, name, email, message | Button disabled | Confirmation page | Fields in error | Confirmation |
| Report content | "Report" button | Signed in, reason filled in | Button disabled | "Report sent" | "Failed, try again" | Original screen |
| Export my data | "Export my data" button | Signed in | Button disabled | Data file downloaded | Network failure | Settings |
| Add a favourite game | "Add to favourites" button | Signed in, 10 favourites at most | Button disabled | Game added to the profile | "Limit of 10 games reached" or "Failed, try again" | Profile |

## Navigation rules

- **Tabs (mobile)**: Home, Search, Create, Games, Profile.
- **Back button**: returns to the previous screen. After signing in from an action, returns to that action.
- **Deep links**: `/rencontres/:id`, `/jeux/:id`, `/lieux/:id` open directly, even signed out (read-only).
- **Venue manager access**: the "My venue" tab appears only for a `ROLE_PLACE` account.
- **Back office**: web only, reserved for `ROLE_ADMIN`.

## Empty and blocked states

- **No meetup found**: a message, and a suggestion to widen the area or the date.
- **Location refused**: search by typed city instead.
- **Offline**: "No connection" banner. Cached data read-only. Write actions disabled.
- **Session expired**: redirect to sign-in, with "Please sign in again".
- **Meetup deleted or cancelled**: "This meetup is no longer available", with a link to the search.
- **Venue awaiting activation**: page visible only to its manager, with "Your venue is being validated".
- **No event or article**: neutral message, with a link to the map or the blog.
- **Request pending**: the button becomes "Request sent", disabled.

## First use

1. Welcome screen: one sentence, a "Discover" button.
2. Sign-up: email, password, nickname, then the code received by email.
3. Optional choice of favourite games: 3 suggested (can be skipped), saved to the profile.
4. Location permission: optional, explained.
5. Arrival on Home, with nearby meetups.
6. Cookie banner on the web: accept, refuse or ignore. Without a choice, no non-essential cookie is set.
