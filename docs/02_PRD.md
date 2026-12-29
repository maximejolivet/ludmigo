# Document d'exigences produit (PRD)

**En bref** : le P0 permet de trouver et rejoindre une rencontre. Le P1 enrichit. Le P2 ajoute les revenus. Ce qui n'est pas listé est hors périmètre.

## Produit

**Ludmigo**, « Démocratisons le jeu ! » : une plateforme communautaire. Elle sert à partager et découvrir les jeux de société, et à faciliter la rencontre entre joueurs et lieux de jeu.

## Utilisateurs cibles

- **Joueurs de 18 à 34 ans** (cible principale) : trouver des partenaires, découvrir des jeux et des lieux, rencontrer des gens. Gratuit.
- **Lieux de jeu** : bars et cafés avec une offre de jeux, bars à jeux, ludothèques, associations, boutiques spécialisées. Ils présentent leur lieu, publient leurs événements et posts, gèrent leurs jeux. Inscription gratuite au lancement.
- **Partenaires** (éditeurs, boutiques spécialisées) : cherchent de la visibilité. Ils ne sont pas utilisateurs au lancement. Les partenariats viendront plus tard.
- Journalistes et investisseurs : audiences de communication, pas des utilisateurs.

**Personas** (synthèse de l'étude de marché) :

- **Joueur** : 18 à 34 ans, aime jouer, vient d'arriver en ville, ne connaît aucun partenaire. Il veut des rencontres fiables et des lieux à découvrir, sans être forcément passionné.
- **Lieu** : gérant de bar ou d'association. Il veut proposer des jeux sans être spécialiste, avec un petit budget com, et être vu par une audience qualifiée.
- **Éditeur ou boutique** : veut gagner en visibilité auprès des joueurs.

**Rôles retenus** :

- **Organisateur** : joueur inscrit, ou professionnel qui crée une rencontre. Un professionnel n'organise que dans un lieu qu'il gère.
- **Lieu** : compte professionnel (`ROLE_PLACE`). Un professionnel peut gérer plusieurs lieux. Un lieu peut exister sans compte : l'équipe Ludmigo crée alors sa fiche. Elle est rattachée à un compte pro après validation du SIRET.

## Problème et solution actuelle

- **Problème** : trouver des personnes et une table pour jouer est difficile, surtout en arrivant dans une ville. Les bars à jeux sont rares et souvent complets. Les lieux n'ont pas de moyen direct d'atteindre une audience qualifiée.
- **Solution actuelle** : groupes de réseaux sociaux, bouche-à-oreille, lieux de jeu existants.

## Marché

*Plusieurs chiffres sont anciens (2016, 2019) ou sans source. Vérifiez-les avant tout usage public.*

- **Marché** : le jeu de société progresse en France, premier marché européen devant l'Allemagne. 87 % des Français disent jouer, dont 46 % des 18-34 ans. Environ 100 000 passionnés jouent très souvent.
- **Lieux** : 60 à 80 bars à jeux en France. Environ 500 ludothèques réunies par l'ALF. 37 437 débits de boissons en 2016. Les bars à jeux se développent, et beaucoup de boutiques ont un espace de jeu.
- **Événements** : festivals et salons en croissance. Le festival Rennes en jeux 2019 a accueilli plus de 5 000 visiteurs. Une centaine de personnes n'ont pas pu entrer, faute de place.
- **Positionnement** : une plateforme géolocalisée et gratuite pour les joueurs. Elle relie rencontres physiques et visibilité des lieux, sur le web, sans application à télécharger.

## Objectif et indicateurs de réussite

- **Objectif** : un joueur trouve et rejoint une rencontre autour d'un jeu, dans un lieu dédié ou un bar partenaire. Les lieux atteignent une audience qualifiée.
- **Première année** :
  - 3 000 à 5 000 inscriptions de joueurs ;
  - inscriptions de lieux. La cible de 540 clients payants concerne l'abonnement (P2), pas l'inscription gratuite du lancement (P0).
- **Indicateurs** (cibles de départ, à revoir après trois mois) :
  - 30 rencontres rejointes par semaine ;
  - 40 % des joueurs rejoignent une deuxième rencontre ;
  - 10 lieux actifs.

## Priorités

Chaque palier fonctionne seul et prépare le suivant. **P0** : trouver et rejoindre. **P1** : enrichir. **P2** : revenus. « Hors périmètre » : pas planifié pour l'instant.

| Priorité | Contenu |
| --- | --- |
| **P0, lancement** | Compte, onboarding, profil, jeux favoris, export et suppression du compte, catalogue de jeux, carte et lieux publics, rencontres, conversation de groupe par rencontre, messagerie privée organisateur-lieu, soirées récurrentes des bars partenaires, notifications par email et des nouveaux messages, outil d'administration minimal, signalement et modération minimale, qualité et conformité |
| **P1, juste après le lancement** | Avis et notes, invitations à une rencontre, profil de lieu minimal, espace professionnel complet, blog et pages éditoriales, contact simple, lien vers la boutique, application web installable (PWA), lien de groupe externe et export calendrier, badge « débutants bienvenus », newsletter et email de bienvenue, notifications dans l'application avec la PWA, recherche par mots-clés, mode hors ligne, back office avec journal, analyse d'audience et SEO |
| **P2, évolutions** | Abonnements professionnels avec paiement en ligne (Stripe), levée de la limite de publications, chèque cadeau, tarification selon la capacité et la ville du lieu |
| **Hors périmètre** | Application mobile native, gamification, collection personnelle, rencontres chez un particulier (le modèle les prévoit déjà), statistiques du lieu, explications des règles, formulaire de contact complet, notifications de rencontres à proximité |

## Périmètre de lancement

- Le lancement couvre le **P0**. Il inclut les emails, la saisie du catalogue, des lieux et des soirées, et la modération minimale.
- Le reste du P1 suit tout de suite après.
- **Pour éviter un démarrage à vide** : 5 à 10 bars partenaires proposent des soirées récurrentes dès le premier jour. Un événement de lieu se rejoint comme une rencontre.
- Le lancement ne couvre que des **lieux publics**.

## Fonctionnalités principales

Ce tableau liste les fonctionnalités P0 et P1.

- **Priorité** : P0 = nécessaire au lancement ; P1 = juste après.
- **Étape** : étape du plan d'implémentation. 1 = mise en place, 2 = données et authentification, 3 = parcours principal, 4 = compléments, 5 = qualité, 6 = mise en ligne. « 2, 4 » = construit en deux temps.
- **Epics** : l'epic qui contient les user stories.

| Fonctionnalité | Bénéfice utilisateur | Priorité | Étape | Epics |
| --- | --- | --- | --- | --- |
| Compte (inscription, connexion, réinitialisation du mot de passe) | Être identifié | P0 | 2 | E1 |
| Profil, paramètres, export et suppression du compte (RGPD) | Gérer ses données | P0 | 4 | E1 |
| Onboarding (présentation, choix facultatif de jeux préférés, localisation facultative) | Démarrer sans effort | P0 | 4 | E1 |
| Catalogue de jeux (liste, filtres par catégorie, joueurs, durée et niveau, fiche d'un jeu) | Découvrir et choisir un jeu | P0 | 3 | E2 |
| Jeux favoris (choisir et gérer ses jeux préférés, 10 au maximum) | Retrouver les jeux que l'on aime | P0 | 4 | E2 |
| Carte d'exploration et lieux publics (carte, filtres par catégorie et ville, fiche d'un lieu) | Trouver où jouer près de chez soi | P0 | 3 | E3 |
| Rencontres (chercher, créer, rejoindre, quitter, annuler ; l'organisateur valide les participants) | Trouver des partenaires de jeu | P0 | 3 | E4 |
| Soirées récurrentes des bars partenaires (événement de lieu rejoignable comme une rencontre ; côté joueur seulement, la programmation par le lieu est en P1, E9-S9) | Toujours trouver une table dès le lancement | P0 | 4 | E3, E9 |
| Notifications par email (rencontre rejointe, quittée, annulée, rappel 24 h avant) | Ne rien manquer | P0 | 4 | E7 |
| Profil de lieu minimal (compte pro gratuit, fiche, horaires, jeux, événements ; fiche créée par l'équipe pour un lieu sans compte, rattachée à un compte après validation du SIRET) | Gagner en visibilité | P1 | 2, 4 | E9 |
| Outil d'administration minimal (saisie du catalogue, des lieux et des soirées) | Lancer sans attendre le back office complet | P0 | 4 | E15 |
| Signalement et modération minimale (bouton « Signaler », traitement sous 48 h) | Garder la plateforme sûre | P0 | 4 | E15 |
| Qualité et conformité (accessibilité, responsive, erreurs claires, sécurité, hébergement en France) | Utiliser la plateforme sereinement | P0 | 1, 2, 5 | E10 |
| Avis et notes sur les jeux, les lieux et les joueurs (après une rencontre à laquelle on a participé) | Aider les autres à choisir | P1 | 4 | E5 |
| Espace professionnel complet (publications, avis, rencontres du lieu ; quatre publications par mois et par lieu) | Gérer la présence du lieu | P1 | 4 | E9 |
| Invitations à une rencontre (joueur inscrit, ou adresse email pour une personne sans compte) | Compléter sa table avec ses proches | P1 | 4 | E4 |
| Actualités, blog et pages éditoriales | Rester informé, être trouvé sur les moteurs de recherche | P1 | 4 | E11 |
| Formulaire de contact simple (choix du sujet) | Contacter Ludmigo | P1 | 4 | E14 |
| Lien vers la boutique depuis la fiche d'un jeu (affiliation boutique de jeux de société) | Acheter un jeu après l'avoir découvert | P1 | 4 | E2 |
| Application web installable (PWA) avec notifications web | Accéder à la plateforme en déplacement, sans télécharger d'application | P1 | 4 | E8 |
| Lien vers un groupe externe (WhatsApp, Discord) et export calendrier pour chaque rencontre | | P1 | 4 | E13 |
| Conversation de groupe par rencontre, avec notification des nouveaux messages | Se coordonner dans l'application | P0 | 4 | E13 |
| Messagerie privée entre l'organisateur et le lieu de la rencontre | Échanger avec le lieu dans l'application | P0 | 4 | E13 |
| Badge « débutants bienvenus » sur une rencontre ou un jeu | Oser venir sans connaître les règles | P1 | 4 | E4 |
| Newsletter et email de bienvenue | Rester informé | P1 | 4 | E1 |
| Recherche par mots-clés sur la carte ; jeu suggéré par un joueur, visible après validation | Trouver vite, ne pas être limité par le catalogue | P1 | 4 | E3, E4 |
| Données en cache et bannière réseau hors ligne | Continuer à consulter sans réseau | P1 | 5 | E10 |
| Back office : comptes avec droits et journal (actions de l'administration, toutes les suppressions) | Contrôle et traçabilité | P1 | 2, 5 | E15 |
| Analyse d'audience (Matomo ou Plausible, Search Console) et SEO technique | Mesurer le trafic, être trouvé | P1 | 5 | E16 |

## Évolutions (P2)

Prévu, mais pas dans le lancement. La conception viendra plus tard. Les prix ne sont pas fixés.

- **Abonnements pros avec paiement en ligne** : deux niveaux, option annuelle possible. Ils incluent le tableau de bord, la levée de la limite de publications (quatre par mois avec l'espace pro complet en P1 ; les événements restent illimités) et le chèque cadeau. L'inscription du lieu reste gratuite au lancement.
- **Chèque cadeau** : acheter des jeux dans une boutique partenaire, lié à un abonnement.
- **Tarification** selon la capacité d'accueil et la ville du lieu.
- **Partenariats avec des éditeurs indépendants** et **dropshipping** : revenus futurs possibles.
- **Carte des joueurs** : afficher les joueurs qui se rendent visibles (pseudonyme et ville), avec un bouton « Me rendre visible ». Priorité à décider. La visibilité doit être validée au regard du RGPD avant mise en ligne.
- **Suggestion de lieu ou d'événement** : un joueur connecté propose, l'équipe valide avant publication. Priorité à décider.
- **Suggestion de correction** : un joueur signale une erreur sur la fiche d'un lieu. Priorité à décider.
- **Filtres de date** des événements : aujourd'hui, 7 jours, ce mois-ci, tout à venir. Priorité à décider.
- **Revendication d'un lieu** : le gérant d'un lieu existant revendique sa fiche, en plus du rattachement par l'équipe après validation du SIRET. Priorité à décider.
- **Vocabulaire** : « tablée » est un synonyme de « rencontre ». « Rencontre » reste le terme retenu.

## Hors périmètre

- Rencontres payantes ou billetterie.
- Rencontres chez un particulier. Le lancement reste limité aux lieux publics. Le modèle de données les prévoit pour plus tard.
- Gamification et récompenses des partenaires.
- Messagerie privée entre deux utilisateurs. La conversation de groupe et la messagerie organisateur-lieu sont en P0.
- Application mobile native. La PWA couvre le besoin au départ.
- Collection personnelle.
- Non planifiés : explications des règles sur la fiche d'un jeu, notifications de nouvelles rencontres à proximité, statistiques du lieu, formulaire de contact complet.
- Réservation de tables avec gestion de stock.
- Internationalisation : interface en français seulement. France seulement pour l'instant.

## Contraintes

- Plateforme web **responsive**, de 360×640 à 1920×1080 pixels.
- **Accessibilité** : contraste suffisant, titres hiérarchisés, intitulés de liens explicites, attributs `role`, `alt` et `title`.
- **Données personnelles** : RGPD (export et suppression du compte). Hébergement en France (prévu).
- **Navigateurs** : les deux dernières versions de Chrome, Firefox, Safari et Edge. Internet Explorer n'est pas supporté (obsolète).
- **Paiement** : Stripe, pour les abonnements (P2). Aucun paquet de paiement avant validation par le porteur du projet.
- **Adresse à domicile** (plus tard) : effacée 30 jours après la partie. Jamais affichée.

## Décisions prises

- Utilisation **gratuite** pour les joueurs.
- Tout joueur inscrit peut créer une rencontre. Un professionnel peut en créer dans un lieu qu'il gère.
- **Avis** : lié à une rencontre à laquelle le joueur a participé. Un avis par jeu et par rencontre, un avis par lieu et par rencontre, une note par participant et par rencontre. On ne se note pas soi-même.
- **Publications** : avec l'espace pro complet (P1), quatre par mois et par lieu. La limite saute avec un abonnement payant (P2). Les événements restent illimités.
- Connexion avec Google ou Facebook : retirée du périmètre.
- L'organisateur valide les participants, manuellement ou automatiquement, selon le réglage de la rencontre.
- Inscription pro gratuite au lancement.
- Abonnements et chèque cadeau : évolution, sans prix pour l'instant.
- Lancement dans la grande région Ouest pour l'instant.
- Lieux publics seulement : pas de rencontre chez un particulier.
- **Modération** : avis et profils publiés sans validation préalable. Bouton « Signaler ». L'administrateur traite sous 48 h (masquer, supprimer, suspendre un compte). Charte de bonne conduite dans les CGU.
- Le web sort en premier, avec une PWA. L'application native viendra plus tard.
- Gamification et collection personnelle : hors périmètre. La messagerie de la rencontre est en P0. La messagerie privée entre deux utilisateurs reste hors périmètre.
- Analyse d'audience : outil sans consentement (Matomo ou Plausible).

## User stories

- En tant que joueur débutant, je veux parcourir des jeux adaptés aux débutants, pour choisir un jeu à découvrir sans connaître la règle (E2-S1).
- En tant que joueur, je veux voir les lieux et les rencontres sur une carte, pour trouver une table ce soir (E3-S1).
- En tant qu'organisateur, je veux créer une rencontre avec un jeu, un lieu, une date et un nombre de places, pour réunir des joueurs (E4-S5).
- En tant qu'organisateur, je veux valider les joueurs qui demandent à rejoindre ma rencontre, pour choisir qui vient (E4-S6).
- En tant que joueur, je veux noter et commenter un jeu ou un lieu après y avoir joué, pour aider les autres à choisir (E5-S1).
- En tant que responsable de lieu, je veux créer un compte pro gratuit et publier mes événements, pour que les joueurs me trouvent (E9-S1, E9-S4).
- En tant que responsable de lieu, je veux indiquer mes horaires et mes informations, pour que les joueurs préparent leur venue (E9-S2).
- En tant que visiteur, je veux contacter Ludmigo par un formulaire où je choisis un sujet, pour obtenir la bonne réponse (E14-S1).
- En tant qu'administrateur, je veux que chaque action d'administration et chaque suppression soient journalisées, pour retracer ce qui s'est passé (E15-S2).
- En tant que joueur, je veux quitter une rencontre rejointe, pour libérer ma place (E4-S4).
- En tant qu'organisateur, je veux annuler ma rencontre, pour prévenir les participants (E4-S8).
- En tant que joueur, je veux un email quand je rejoins ou quitte une rencontre, quand elle est annulée, et un rappel 24 h avant, pour ne rien manquer (E7-S1, E7-S2).
- En tant que joueur, je veux rejoindre une soirée récurrente d'un bar partenaire, pour trouver une table dès mon inscription (E9-S9, E4-S2).
- En tant que joueur, je veux exporter ou supprimer mon compte, pour garder le contrôle de mes données (RGPD) (E1-S4).
- En tant que nouveau joueur, je veux un onboarding court, que je peux passer étape par étape, pour démarrer sans effort (E1-S5).
- En tant que joueur, je veux choisir et gérer mes jeux favoris, pour retrouver les jeux que j'aime (E2-S6).
- En tant que joueur, je veux signaler un avis, un profil ou une rencontre, pour que la plateforme reste sûre (E15-S3).
- En tant qu'administrateur, je veux saisir le catalogue, les lieux et les soirées récurrentes depuis un outil minimal, pour lancer sans attendre le back office complet (E15-S4).
- En tant que joueur, je veux inviter un joueur inscrit ou une personne par email à ma rencontre, pour compléter ma table (E4-S10).
- En tant que joueur, je veux noter les autres participants d'une rencontre à laquelle j'ai pris part, pour aider à choisir qui inviter (E5-S3).
- En tant que participant validé, je veux écrire dans la conversation de ma rencontre, pour me coordonner (E13-S1).
- En tant qu'organisateur, je veux échanger avec le lieu de ma rencontre dans un canal privé, pour régler les détails (E13-S4).
- En tant que responsable de lieu, je veux gérer plusieurs établissements depuis le même compte, pour présenter tous mes lieux (E9-S10).

## Critères d'acceptation

### Rencontres

- Étant donné un utilisateur connecté sur une rencontre ouverte et non complète, quand il clique sur « Rejoindre », alors il apparaît dans la liste des participants et la place disponible diminue de un.
- Étant donné une rencontre complète, quand un utilisateur tente de la rejoindre, alors le bouton est désactivé et un message indique « Complet ».
- Étant donné un visiteur non connecté, quand il clique sur « Rejoindre », alors il est redirigé vers la connexion puis revient sur la rencontre.
- Étant donné une recherche sans résultat, quand la liste s'affiche, alors un message propose d'élargir le rayon ou la date.
- Étant donné une rencontre en validation manuelle, quand un joueur demande à rejoindre, alors la place n'est prise qu'à partir du moment où l'organisateur accepte.
- Étant donné une rencontre affichée sur la carte, alors elle est rattachée à un lieu public.
- Étant donné un joueur dont la participation n'a pas été acceptée, ou dont la rencontre n'a pas encore eu lieu, quand il tente de commenter le jeu ou le lieu, alors le formulaire d'avis n'est pas disponible.
- Étant donné un joueur qui a rejoint une rencontre, quand il la quitte, alors sa place se libère et le nombre de places disponibles augmente de un.
- Étant donné un joueur déjà inscrit à une rencontre, quand il tente de la rejoindre à nouveau, alors l'action est refusée et un message l'indique.
- Étant donné une rencontre en validation automatique et non complète, quand un joueur clique sur « Rejoindre », alors sa place est prise immédiatement.
- Étant donné une rencontre, quand l'organisateur l'annule, alors elle n'est plus proposée et chaque participant reçoit un email d'annulation.
- Étant donné un participant à une rencontre qui a lieu dans 24 heures, quand l'échéance arrive, alors il reçoit un email de rappel.
- Étant donné un organisateur qui crée une rencontre, quand il saisit une date passée, moins de 2 places, ou plus de places que le maximum de joueurs du jeu, alors la création est refusée avec un message explicite.
- Étant donné une soirée récurrente saisie par l'équipe pour un bar partenaire, quand elle est enregistrée, alors chaque occurrence apparaît comme une rencontre que l'on peut rejoindre.
- Étant donné une conversation de groupe, quand un utilisateur qui n'est ni l'organisateur ni un participant accepté tente de la lire ou d'y écrire, alors l'accès est refusé.
- Étant donné un professionnel qui ne gère pas un lieu, quand il tente d'y créer une rencontre, alors la création est refusée.

### Avis

- Étant donné un joueur qui a participé à une rencontre qui a eu lieu, quand il note un autre participant, alors l'avis est enregistré. Quand il tente de se noter lui-même ou de noter quelqu'un qui n'était pas à la rencontre, alors l'action est refusée.
- Étant donné un joueur qui a déjà donné un avis sur un jeu pour une rencontre, quand il tente un second avis sur ce jeu pour la même rencontre, alors l'action est refusée avec un message explicite.

### Compte, données et onboarding

- Étant donné un joueur connecté, quand il demande l'export de ses données, alors il reçoit un fichier de ses données personnelles. Quand il demande la suppression, alors ses données personnelles sont supprimées et ses rencontres passées sont anonymisées, dans un délai maximal d'un mois.
- Étant donné un nouvel utilisateur qui termine son inscription, alors un onboarding lui est proposé. Chaque étape (jeux préférés, localisation) peut être passée sans bloquer l'accès à la plateforme.
- Étant donné un joueur connecté qui ajoute un jeu à ses favoris, alors le jeu apparaît dans son profil. Au-delà de 10 jeux, l'ajout est refusé avec un message explicite.

### Lieux et publications

- Étant donné un lieu qui a déjà quatre publications dans le mois, quand il tente d'en publier une cinquième, alors la publication est refusée avec un message explicite. Les événements ne sont pas soumis à cette limite.

### Signalement

- Étant donné un avis, un profil ou une rencontre, quand un joueur clique sur « Signaler », alors le signalement est visible par l'administrateur, qui le traite sous 48 heures et peut masquer le contenu.

### Invitations

- Étant donné une invitation envoyée à une adresse email, quand la personne crée un compte avec cette adresse, alors l'invitation est rattachée à son compte.

## Risques

- **Communauté trop petite** : sans joueurs actifs, peu de rencontres et peu de lieux rejoints. Réponses prévues : inscription gratuite, soirées récurrentes dans 5 à 10 bars dès le lancement, avantages pour les joueurs actifs.
- **Acquisition des lieux** : les lieux doivent être démarchés. Le démarrage repose sur une équipe commerciale, une démo sur tablette et un argumentaire clair. L'inscription gratuite baisse le frein.
- **Modération et données personnelles** : politique de signalement décidée (voir Décisions prises). Le RGPD se prend en compte dès la conception.

## Questions ouvertes

1. Quel modèle économique pour les abonnements des lieux (offres, prix) ?
2. Quelle source ouverte pour le catalogue de jeux, et sous quelles conditions de licence ?
3. Notifications dans l'application (nouvelle rencontre, validation, événement, conversation, nouveauté) : décidées pour le P1, avec la PWA. En P0, les notifications partent par email, y compris pour les nouveaux messages.
4. La validation du SIRET se fait-elle automatiquement, ou à la main par l'équipe ?
5. Combien de temps garde-t-on l'email d'une personne invitée qui ne s'inscrit pas ?

**Décidé** : rencontres payantes, collection personnelle, gamification et application native hors périmètre. Le web sort en premier, avec une PWA.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Product Requirements Document (PRD)

**In short**: P0 lets a player find and join a meetup. P1 enriches. P2 adds revenue. Anything not listed is out of scope.

## Product

**Ludmigo**, "Démocratisons le jeu!" (Let's democratise board gaming): a community platform. It shares and discovers board games, and makes it easier for players and game venues to meet.

## Target users

- **Players aged 18 to 34** (main target): find partners, discover games and venues, meet people. Free.
- **Game venues**: bars and cafés with a game offer, game bars, game libraries, associations, specialist shops. They present their venue, publish events and posts, and manage their games. Free sign-up at launch.
- **Partners** (publishers, specialist shops): look for visibility. Not users at launch. Partnerships come later.
- Journalists and investors: communication audiences, not users.

**Personas** (summary of the market study):

- **Player**: aged 18 to 34, likes playing, has just moved to a city, knows no playing partners. Wants reliable meetups and venues to discover, without being an enthusiast.
- **Venue**: bar or association manager. Wants to offer games without being a specialist, on a small communication budget, and to be seen by a qualified audience.
- **Publisher or shop**: wants more visibility among players.

**Roles**:

- **Organiser**: registered player, or professional who creates a meetup. A professional only organises in a venue they manage.
- **Venue**: professional account (`ROLE_PLACE`). A professional can manage several venues. A venue can exist without an account: the Ludmigo team creates its page. It is attached to a professional account after SIRET validation.

## Problem and current solution

- **Problem**: finding people and a table to play is hard, especially after moving to a new city. Game bars are rare and often full. Venues have no direct way to reach a qualified audience.
- **Current solution**: social network groups, word of mouth, existing game venues.

## Market

*Several figures are old (2016, 2019) or unsourced. Check them before any public use.*

- **Market**: board gaming is growing in France, the first European market ahead of Germany. 87% of French people say they play, 46% of them aged 18 to 34. About 100,000 enthusiasts play very often.
- **Venues**: 60 to 80 game bars in France. About 500 game libraries (ludothèques) gathered by the ALF. 37,437 drinking establishments in 2016. Game bars are expanding, and many shops have a play area.
- **Events**: festivals and shows are growing. The 2019 Rennes en jeux festival welcomed over 5,000 visitors. About a hundred people could not get in for lack of space.
- **Positioning**: a free, geolocated platform for players. It links physical meetups and venue visibility, on the web, with no app to download.

## Goal and success indicators

- **Goal**: a player finds and joins a meetup around a game, in a dedicated venue or a partner bar. Venues reach a qualified audience.
- **Year 1**:
  - 3,000 to 5,000 player sign-ups;
  - venue sign-ups. The 540 paying-client target concerns subscriptions (P2), not the free launch sign-up (P0).
- **Indicators** (starting targets, review after three months):
  - 30 meetups joined per week;
  - 40% of players join a second meetup;
  - 10 active venues.

## Priorities

Each tier works on its own and prepares the next. **P0**: find and join. **P1**: enrich. **P2**: revenue. "Out of scope": not planned for now.

| Priority | Contents |
| --- | --- |
| **P0, launch** | Account, onboarding, profile, favourite games, account export and deletion, game catalogue, map and public venues, meetups, group conversation per meetup, organiser-venue private messaging, recurring evenings in partner bars, email notifications and new-message notifications, minimal admin tool, reporting and minimal moderation, quality and compliance |
| **P1, right after launch** | Reviews and ratings, meetup invitations, minimal venue profile, full professional area, blog and editorial pages, simple contact, link to the shop, installable web app (PWA), external group link and calendar export, "beginners welcome" badge, newsletter and welcome email, in-app notifications with the PWA, keyword search, offline mode, back office with log, analytics and SEO |
| **P2, evolutions** | Professional subscriptions with online payment (Stripe), lifting of the publication limit, gift card, pricing based on the venue's capacity and city |
| **Out of scope** | Native mobile app, gamification, personal collection, meetups at a private home (the data model already allows them), venue statistics, rules explanations, full contact form, nearby-meetup notifications |

## Launch scope

- The launch covers **P0**. It includes emails, entering the catalogue, venues and evenings, and minimal moderation.
- The rest of P1 follows right after.
- **To avoid an empty start**: 5 to 10 partner bars offer recurring evenings from day one. A venue event is joined like a meetup.
- The launch covers **public venues** only.

## Main features

This table lists the P0 and P1 features.

- **Priority**: P0 = needed for launch; P1 = right after.
- **Step**: step of the implementation plan. 1 = setup, 2 = data and authentication, 3 = main flow, 4 = additions, 5 = quality, 6 = go live. "2, 4" = built in two stages.
- **Epics**: the epic that holds the user stories.

| Feature | User benefit | Priority | Step | Epics |
| --- | --- | --- | --- | --- |
| Account (sign-up, sign-in, password reset) | Be identified | P0 | 2 | E1 |
| Profile, settings, account export and deletion (GDPR) | Manage your data | P0 | 4 | E1 |
| Onboarding (welcome, optional choice of favourite games, optional location) | Get started with no effort | P0 | 4 | E1 |
| Game catalogue (list, filters by category, players, duration and level, game page) | Discover and choose a game | P0 | 3 | E2 |
| Favourite games (choose and manage your favourite games, 10 at most) | Find the games you like | P0 | 4 | E2 |
| Exploration map and public venues (map, filters by category and city, venue page) | Find where to play near you | P0 | 3 | E3 |
| Meetups (search, create, join, leave, cancel; the organiser validates participants) | Find playing partners | P0 | 3 | E4 |
| Recurring evenings in partner bars (venue event joinable like a meetup; player side only, venue-side scheduling is P1, E9-S9) | Always find a table from launch | P0 | 4 | E3, E9 |
| Email notifications (meetup joined, left, cancelled, reminder 24 h before) | Miss nothing | P0 | 4 | E7 |
| Minimal venue profile (free professional account, page, opening hours, games, events; page created by the team for a venue without an account, attached to an account after SIRET validation) | Gain visibility | P1 | 2, 4 | E9 |
| Minimal admin tool (entering the catalogue, venues and evenings) | Launch without waiting for the full back office | P0 | 4 | E15 |
| Reporting and minimal moderation ("Report" button, handled within 48 h) | Keep the platform safe | P0 | 4 | E15 |
| Quality and compliance (accessibility, responsive, clear errors, security, hosting in France) | Use the platform with peace of mind | P0 | 1, 2, 5 | E10 |
| Reviews and ratings of games, venues and players (after a meetup you took part in) | Help others choose | P1 | 4 | E5 |
| Full professional area (posts, reviews, venue meetups; four posts per month and per venue) | Manage the venue's presence | P1 | 4 | E9 |
| Meetup invitations (registered player, or email address for a person without an account) | Complete your table with friends | P1 | 4 | E4 |
| News, blog and editorial pages | Stay informed, be found on search engines | P1 | 4 | E11 |
| Simple contact form (choice of subject) | Contact Ludmigo | P1 | 4 | E14 |
| Link to the shop from a game page (board game shop affiliation) | Buy a game after discovering it | P1 | 4 | E2 |
| Installable web app (PWA) with web notifications | Use the platform on the move, without downloading an app | P1 | 4 | E8 |
| Link to an external group (WhatsApp, Discord) and calendar export for each meetup | | P1 | 4 | E13 |
| Group conversation for each meetup, with new-message notifications | Coordinate inside the application | P0 | 4 | E13 |
| Private messaging between the organiser and the meetup's venue | Talk with the venue inside the application | P0 | 4 | E13 |
| "Beginners welcome" badge on a meetup or a game | Dare to come without knowing the rules | P1 | 4 | E4 |
| Newsletter and welcome email | Stay informed | P1 | 4 | E1 |
| Keyword search on the map; game suggested by a player, visible after validation | Find quickly, not be limited by the catalogue | P1 | 4 | E3, E4 |
| Cached data and offline network banner | Keep browsing without a network | P1 | 5 | E10 |
| Back office: accounts with rights and log (administration actions, all deletions) | Control and traceability | P1 | 2, 5 | E15 |
| Analytics (Matomo or Plausible, Search Console) and technical SEO | Measure traffic, be found | P1 | 5 | E16 |

## Evolutions (P2)

Planned, not part of the launch. Design comes later. Subscription prices are not set.

- **Professional subscriptions with online payment**: two tiers, annual option possible. Tiers include the dashboard, lifting of the publication limit (four per month with the full professional area in P1; events stay unlimited), and the gift card. Venue sign-up stays free at launch.
- **Gift card** to buy games in a partner shop, tied to a subscription.
- **Subscription pricing** based on the venue's capacity and city.
- **Partnerships with independent publishers** and **dropshipping**: possible future revenue.
- **Player map**: show players who chose to be visible (pseudonym and city), with a "Make me visible" button. Priority to be decided. Visibility must be checked against GDPR before going live.
- **Place or event suggestion**: a logged-in player proposes, the team validates before publication. Priority to be decided.
- **Correction suggestion**: a player reports an error on a venue page. Priority to be decided.
- **Event date filters**: today, 7 days, this month, all upcoming. Priority to be decided.
- **Venue claim**: the manager of an existing venue claims its page, in addition to the team attaching it after SIRET validation. Priority to be decided.
- **Vocabulary**: "tablée" is a synonym of "meetup" (rencontre). "Rencontre" stays the term in use.

## Out of scope

- Paid meetups or ticketing.
- Meetups at a private home. The launch is limited to public venues; the data model allows them for later.
- Gamification and partner rewards.
- Private messaging between two users. Group conversation and organiser-venue messaging are P0.
- Native mobile app. The PWA covers the need at first.
- Personal collection.
- Not planned: rules explanations on a game page, notifications of new nearby meetups, venue statistics, full contact form.
- Table booking with stock management.
- Internationalisation: French interface only. France only for now.

## Constraints

- **Responsive** web platform, from 360×640 to 1920×1080 pixels.
- **Accessibility**: enough contrast, consistent heading levels, explicit link labels, `role`, `alt` and `title` attributes.
- **Personal data**: GDPR (account export and deletion). Hosting in France (planned).
- **Browsers**: the last two versions of Chrome, Firefox, Safari and Edge. Internet Explorer is not supported (obsolete).
- **Payment**: Stripe, for the P2 subscriptions. No payment package before the project owner validates it.
- **Home address** (later): erased 30 days after the meetup. Never displayed.

## Decisions made

- Use is **free** for players.
- Any registered player can create a meetup. A professional can create one in a venue they manage.
- **Reviews**: tied to a meetup the player took part in. One review per game and per meetup, one review per venue and per meetup, one rating per participant and per meetup. Nobody rates themselves.
- **Posts**: with the full professional area (P1), four per month and per venue. The limit is lifted by a paid subscription (P2). Events stay unlimited.
- Google or Facebook sign-in: removed from scope.
- The organiser validates participants, manually or automatically, depending on the meetup's setting.
- Professional sign-up: free at launch.
- Subscriptions and gift card: an evolution, no price yet.
- The launch covers the Grand Ouest region for now.
- Public venues only: no meetup at a private home.
- **Moderation**: reviews and profiles published without prior validation. "Report" button. The administrator handles reports within 48 h (hide, delete, suspend an account). Code of conduct in the terms of use.
- The web ships first, with a PWA. The native app comes later.
- Gamification and personal collection: out of scope. Meetup messaging is P0. Private messaging between two users stays out of scope.
- Analytics: a tool that needs no consent (Matomo or Plausible).

## User stories

- As a beginner player, I want to browse beginner-friendly games, so that I can pick a game to discover without knowing the rules (E2-S1).
- As a player, I want to see venues and meetups on a map, so that I can find a table tonight (E3-S1).
- As an organiser, I want to create a meetup with a game, a venue, a date and a number of seats, so that I can gather players (E4-S5).
- As an organiser, I want to validate the players who ask to join my meetup, so that I choose who comes (E4-S6).
- As a player, I want to rate and comment on a game or a venue after playing there, so that I help others choose (E5-S1).
- As a venue manager, I want to create a free professional account and publish my events, so that players find me (E9-S1, E9-S4).
- As a venue manager, I want to give my opening hours and general information, so that players can prepare their visit (E9-S2).
- As a visitor, I want to contact Ludmigo through a form where I choose a subject, so that I get an answer to the right question (E14-S1).
- As an administrator, I want every administration action and every deletion logged, so that I can trace what happened (E15-S2).
- As a player, I want to leave a meetup I joined, so that I free my seat (E4-S4).
- As an organiser, I want to cancel my meetup, so that participants are warned (E4-S8).
- As a player, I want an email when I join or leave a meetup, when it is cancelled, and a reminder 24 h before, so that I miss nothing (E7-S1, E7-S2).
- As a player, I want to join a recurring evening in a partner bar, so that I find a table as soon as I sign up (E9-S9, E4-S2).
- As a player, I want to export or delete my account, so that I keep control of my data (GDPR) (E1-S4).
- As a new player, I want a short onboarding that I can skip step by step, so that I get started with no effort (E1-S5).
- As a player, I want to choose and manage my favourite games, so that I find the games I like (E2-S6).
- As a player, I want to report a review, a profile or a meetup, so that the platform stays safe (E15-S3).
- As an administrator, I want to enter the catalogue, venues and recurring evenings from a minimal tool, so that the platform can launch without waiting for the full back office (E15-S4).
- As a player, I want to invite a registered player or a person by email to my meetup, so that I complete my table (E4-S10).
- As a player, I want to rate the other participants of a meetup I took part in, so that I help others choose whom to invite (E5-S3).
- As a validated participant, I want to write in my meetup's conversation, so that I coordinate with the others (E13-S1).
- As an organiser, I want to talk with my meetup's venue in a private channel, so that I settle the details (E13-S4).
- As a venue manager, I want to manage several venues from the same account, so that I present all my venues (E9-S10).

## Acceptance criteria

### Meetups

- Given a signed-in user on an open meetup that is not full, when they click "Join", then they appear in the participant list and the available seats drop by one.
- Given a full meetup, when a user tries to join it, then the button is disabled and a message says "Full".
- Given a visitor who is not signed in, when they click "Join", then they are redirected to sign-in and then return to the meetup.
- Given a search with no result, when the list is displayed, then a message suggests widening the radius or the date.
- Given a meetup in manual validation, when a player asks to join, then the seat is taken only once the organiser accepts.
- Given a meetup shown on the map, then it is attached to a public venue.
- Given a player whose participation was not accepted, or whose meetup has not taken place yet, when they try to comment on the game or venue, then the review form is not available.
- Given a player who joined a meetup, when they leave it, then their seat is freed and the available seats go up by one.
- Given a player already registered for a meetup, when they try to join it again, then the action is refused and a message says so.
- Given a meetup in automatic validation that is not full, when a player clicks "Join", then their seat is taken immediately.
- Given a meetup, when the organiser cancels it, then it is no longer offered and each participant receives a cancellation email.
- Given a participant in a meetup taking place in 24 hours, when the deadline arrives, then they receive a reminder email.
- Given an organiser creating a meetup, when they enter a past date, fewer than 2 seats, or more seats than the game's maximum number of players, then the creation is refused with an explicit message.
- Given a recurring evening entered by the team for a partner bar, when it is saved, then each occurrence appears as a meetup that can be joined.
- Given a group conversation, when a user who is neither the organiser nor an accepted participant tries to read or write in it, then access is refused.
- Given a professional who does not manage a venue, when they try to create a meetup there, then the creation is refused.

### Reviews

- Given a player who took part in a meetup that has taken place, when they rate another participant, then the rating is saved. When they try to rate themselves or someone who was not at the meetup, then the action is refused.
- Given a player who has already reviewed a game for a meetup, when they try a second review of that game for the same meetup, then the action is refused with an explicit message.

### Account, data and onboarding

- Given a signed-in player, when they ask for an export of their data, then they receive a file of their personal data. When they ask for deletion, then their personal data is deleted and their past meetups are anonymised, within one month at most.
- Given a new user who finishes signing up, then an onboarding is offered. Each step (favourite games, location) can be skipped without blocking access to the platform.
- Given a signed-in player who adds a game to their favourites, then the game appears in their profile. Beyond 10 games, the addition is refused with an explicit message.

### Venues and posts

- Given a venue that already has four posts this month, when it tries to publish a fifth, then the publication is refused with an explicit message. Events are not subject to this limit.

### Reporting

- Given a review, a profile or a meetup, when a player clicks "Report", then the report is visible to the administrator, who handles it within 48 hours and can hide the content.

### Invitations

- Given an invitation sent to an email address, when the person creates an account with that address, then the invitation is attached to their account.

## Risks

- **Community too small**: without active players, few meetups happen and few venues are joined. Planned answers: free sign-up, recurring evenings in 5 to 10 partner bars from launch, perks for active players.
- **Venue acquisition**: venues must be prospected. Start relies on a sales team, a tablet demo and a clear pitch. Free sign-up lowers the barrier.
- **Moderation and personal data**: reporting policy decided (see Decisions made). GDPR is considered from the design stage.

## Open questions

1. What business model for venue subscriptions (offers, prices)?
2. Which open source for the game catalogue, and under which licence terms?
3. In-app notifications (new meetup, validation, event, conversation, news): decided for P1, with the PWA. In P0, notifications are sent by email, including new messages.
4. Is SIRET validation automatic, or done by hand by the team?
5. How long should we keep the email of an invited person who does not sign up?

**Decided**: paid meetups, personal collection, gamification and the native app are out of scope. The web ships first, with a PWA.
