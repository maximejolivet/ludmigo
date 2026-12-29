# Document d'exigences produit (PRD)

## Produit

**Ludmigo**, « Démocratisons le jeu ! » : une plateforme communautaire pour partager et découvrir les jeux de société, et faciliter la rencontre entre joueurs et lieux de jeu.

## Utilisateurs cibles

- **Joueurs de 18 à 34 ans** (cible principale) : veulent trouver des partenaires de jeu, découvrir des jeux et de nouveaux lieux, et rencontrer des personnes autour des jeux de société. Utilisation gratuite.
- **Lieux de jeu** : bars et cafés avec une offre de jeux, bars à jeux, ludothèques, associations et boutiques spécialisées. Ils présentent leur lieu, publient leurs événements et leurs publications, et gèrent leurs jeux. L'inscription est gratuite au lancement.
- **Partenaires** (éditeurs, boutiques spécialisées) : recherchent de la visibilité. Ils ne sont pas utilisateurs de la plateforme au lancement ; les partenariats viendront plus tard.
- Les journalistes et les investisseurs sont des audiences de communication, pas des utilisateurs de la plateforme.

**Personas** (synthèse de l'étude de marché) :

- **Joueur** : une personne de 18 à 34 ans qui aime jouer, vient d'arriver dans une ville et ne connaît pas de partenaires de jeu. Elle cherche des rencontres fiables et des lieux à découvrir, sans forcément être passionnée.
- **Lieu** : un gérant de bar ou d'association qui veut proposer des jeux sans être spécialiste, avec un budget de communication limité, et qui veut être visible auprès d'une audience qualifiée.
- **Éditeur ou boutique** : un partenaire qui veut gagner en visibilité auprès des joueurs.

**Rôles retenus** :

- Un **organisateur** est un joueur inscrit ou un professionnel qui crée une rencontre. Un professionnel n'organise que dans un lieu qu'il gère.
- Un **lieu** est un compte professionnel (`ROLE_PLACE`). Un professionnel peut gérer plusieurs lieux. Un lieu peut exister sans compte : l'équipe Ludmigo crée alors sa fiche. Elle est rattachée à un compte professionnel après validation du SIRET.

## Problème et solution actuelle

- **Problème** : il est difficile pour un joueur de trouver des personnes et une table pour jouer, surtout s'il arrive dans une ville. Les bars à jeux sont rares et souvent complets. Les lieux n'ont pas de moyen direct d'atteindre une audience qualifiée.
- **Solution actuelle** : groupes de réseaux sociaux, bouche-à-oreille, lieux de jeu existants.

## Marché

*Plusieurs chiffres ci-dessous sont anciens (2016, 2019) ou sans source : à vérifier avant tout usage public.*

- **Marché** : le jeu de société est en croissance en France, premier marché européen devant l'Allemagne. 87 % des Français déclarent jouer, dont 46 % de 18 à 34 ans. Environ 100 000 passionnés jouent très régulièrement.
- **Lieux** : 60 à 80 bars à jeux en France ; environ 500 ludothèques réunies par l'ALF ; 37 437 débits de boissons en 2016. Les bars à jeux sont en expansion, et beaucoup de boutiques spécialisées proposent un espace de jeu.
- **Événements** : les festivals et salons se développent. Le festival de Rennes en jeux 2019 a accueilli plus de 5 000 visiteurs, et une centaine de personnes n'ont pas pu entrer faute de place.
- **Positionnement** : une plateforme géolocalisée et gratuite pour les joueurs, qui relie les rencontres physiques et la visibilité des lieux, accessible sur le web sans application à télécharger.

## Objectif et indicateurs de réussite

- **Objectif** : permettre à un joueur de trouver et rejoindre une rencontre autour d'un jeu, dans un lieu dédié ou un bar partenaire, et permettre aux lieux d'atteindre une audience qualifiée.
- **Première année** :
  - 3 000 à 5 000 inscriptions de joueurs.
  - Inscriptions de lieux. La cible de 540 clients payants concerne la phase d'abonnement (P2), pas l'inscription gratuite du lancement (P0).
- **Indicateurs produit** (cibles de départ, à réviser après trois mois) :
  - 30 rencontres rejointes par semaine.
  - 40 % des joueurs rejoignent une deuxième rencontre.
  - 10 lieux actifs sur la plateforme.

## Priorités

Le produit se construit par priorités. Chaque palier est utilisable seul et prépare le suivant : le P0 permet de trouver et rejoindre une rencontre, le P1 enrichit l'expérience, le P2 ajoute les revenus. « Hors périmètre » veut dire que la fonctionnalité n'est pas planifiée pour l'instant.

| Priorité | Contenu |
| --- | --- |
| **P0, lancement** | Compte, onboarding, profil, jeux favoris, export et suppression du compte, catalogue de jeux, carte et lieux publics, rencontres, conversation de groupe par rencontre, messagerie privée entre l'organisateur et le lieu, soirées récurrentes des bars partenaires, notifications par email et des nouveaux messages, outil d'administration minimal, signalement et modération minimale, qualité et conformité |
| **P1, juste après le lancement** | Avis et notes, invitations à une rencontre, profil de lieu minimal, espace professionnel complet, blog et pages éditoriales, contact simple, lien vers la boutique, application web installable (PWA), lien de groupe externe et export calendrier, badge « débutants bienvenus », newsletter et email de bienvenue, notifications dans l'application avec la PWA, recherche par mots-clés, mode hors ligne, back office avec journal, analyse d'audience et SEO |
| **P2, évolutions** | Abonnements professionnels avec paiement en ligne (Stripe), levée de la limite de publications, chèque cadeau, tarification selon la capacité et la ville du lieu |
| **Hors périmètre** | Application mobile native, gamification, collection personnelle, rencontres chez un particulier (le modèle les prévoit déjà), statistiques du lieu, explications des règles, formulaire de contact complet, notifications de rencontres à proximité |

## Périmètre de lancement

Le lancement couvre le P0, qui inclut les notifications par email, la saisie du catalogue, des lieux et des soirées, et la modération minimale. Le reste du P1 suit juste après. Pour éviter un démarrage à vide, 5 à 10 bars partenaires proposent des soirées récurrentes dès le premier jour : un événement de lieu se rejoint comme une rencontre. Le lancement ne couvre que des lieux publics.

## Fonctionnalités principales

Ce tableau liste les fonctionnalités P0 et P1.

- **Priorité** : P0 = nécessaire au lancement ; P1 = juste après le lancement.
- **Étape** : l'étape du plan d'implémentation où la fonctionnalité est construite : 1 = mise en place, 2 = données et authentification, 3 = parcours principal, 4 = compléments, 5 = qualité, 6 = mise en ligne. Deux numéros (« 2, 4 ») veulent dire que la fonctionnalité se construit en deux temps.
- **Epics** : l'epic qui contient les user stories de la fonctionnalité.

| Fonctionnalité | Bénéfice utilisateur | Priorité | Étape | Epics |
| --- | --- | --- | --- | --- |
| Compte (inscription, connexion, réinitialisation du mot de passe) | Être identifié | P0 | 2 | E1 |
| Profil, paramètres, export et suppression du compte (RGPD) | Gérer ses données | P0 | 4 | E1 |
| Onboarding (présentation, choix facultatif de jeux préférés, localisation facultative) | Démarrer sans effort | P0 | 4 | E1 |
| Catalogue de jeux (liste, filtres par catégorie, joueurs, durée et niveau, fiche d'un jeu) | Découvrir et choisir un jeu | P0 | 3 | E2 |
| Jeux favoris (choisir et gérer ses jeux préférés, 10 au maximum) | Retrouver les jeux que l'on aime | P0 | 4 | E2 |
| Carte d'exploration et lieux publics (carte, filtres par catégorie et ville, fiche d'un lieu) | Trouver où jouer près de chez soi | P0 | 3 | E3 |
| Rencontres (chercher, créer, rejoindre, quitter, annuler, l'organisateur valide les participants) | Trouver des partenaires de jeu | P0 | 3 | E4 |
| Soirées récurrentes des bars partenaires (événement de lieu rejoignable comme une rencontre ; côté joueur uniquement, la programmation par le lieu est en P1, E9-S9) | Toujours trouver une table dès le lancement | P0 | 4 | E3, E9 |
| Notifications par email (rencontre rejointe, quittée, annulée, rappel 24 h avant) | Ne rien manquer | P0 | 4 | E7 |
| Profil de lieu minimal (compte professionnel gratuit, fiche, horaires, jeux, événements ; fiche créée par l'équipe pour un lieu sans compte, rattachée à un compte après validation du SIRET) | Gagner en visibilité | P1 | 2, 4 | E9 |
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
| Lien vers un groupe externe (WhatsApp, Discord) et export calendrier pour chaque rencontre |  | P1 | 4 | E13 |
| Conversation de groupe par rencontre, avec notification des nouveaux messages | Se coordonner dans l'application | P0 | 4 | E13 |
| Messagerie privée entre l'organisateur et le lieu de la rencontre | Échanger avec le lieu dans l'application | P0 | 4 | E13 |
| Badge « débutants bienvenus » sur une rencontre ou un jeu | Oser venir sans connaître les règles | P1 | 4 | E4 |
| Newsletter et email de bienvenue | Rester informé | P1 | 4 | E1 |
| Recherche par mots-clés sur la carte ; jeu suggéré par un joueur, visible après validation | Trouver vite, ne pas être limité par le catalogue | P1 | 4 | E3, E4 |
| Données en cache et bannière réseau hors ligne | Continuer à consulter sans réseau | P1 | 5 | E10 |
| Back office : comptes avec droits et journal (actions de l'administration, toutes les suppressions) | Contrôle et traçabilité | P1 | 2, 5 | E15 |
| Analyse d'audience (Matomo ou Plausible, Search Console) et SEO technique | Mesurer le trafic, être trouvé | P1 | 5 | E16 |

## Évolutions (P2)

Ces fonctionnalités sont prévues, mais elles ne font pas partie du lancement. Leur conception se fera à une étape ultérieure, et les prix des abonnements ne sont pas encore fixés.

- **Abonnements professionnels avec paiement en ligne** : deux niveaux, avec une option annuelle possible. Les niveaux incluent le dashboard, la levée de la limite de publications (quatre par mois avec l'espace professionnel complet en P1 ; les événements restent illimités) et le chèque cadeau. L'inscription du lieu reste gratuite au lancement.
- **Chèque cadeau** pour acheter des jeux dans une boutique de jeux de société partenaire, lié à un abonnement.
- **Tarification des abonnements** selon la capacité d'accueil et la ville du lieu.
- **Partenariats avec des éditeurs indépendants** et **dropshipping**, comme pistes de revenus futures.
- **Carte des joueurs** : afficher sur la carte les joueurs qui ont choisi de se rendre visibles (pseudonyme et ville), avec un bouton « Me rendre visible ». Priorité à décider ; la visibilité doit être validée au regard du RGPD avant toute mise en ligne.
- **Suggestion de lieu ou d'évènement** : un joueur connecté propose un lieu ou un évènement, validé par l'équipe avant publication. Priorité à décider.
- **Suggestion de correction** : un joueur signale une erreur sur la fiche d'un lieu. Priorité à décider.
- **Filtres de date des évènements** : aujourd'hui, 7 jours, ce mois-ci, tout à venir. Priorité à décider.
- **Revendication d'un lieu** : le gérant d'un lieu existant revendique sa fiche, en complément du rattachement par l'équipe après validation du SIRET. Priorité à décider.
- **Vocabulaire** : « tablée » est un synonyme de « rencontre », qui reste le terme retenu.

## Hors périmètre

- Rencontres payantes ou billetterie.
- Rencontres chez un particulier (lancement limité aux lieux publics ; le modèle de données les prévoit pour plus tard).
- Gamification et récompenses des partenaires.
- Messagerie privée entre deux utilisateurs. La conversation de groupe et la messagerie organisateur-lieu font partie du P0.
- Application mobile native (la PWA couvre le besoin au départ).
- Collection personnelle.
- Non planifiés (hors périmètre) : explications des règles sur la fiche d'un jeu, notifications de nouvelles rencontres à proximité, statistiques du lieu, formulaire de contact complet.
- Système de réservation de tables avec gestion de stock.
- Internationalisation : l'interface est en français uniquement, et le projet ne couvre que la France pour l'instant.

## Contraintes

- Plateforme web **responsive**, de 360×640 à 1920×1080 pixels.
- **Accessibilité** : contraste suffisant, hiérarchie des titres cohérente, intitulés de liens explicites, attributs `role`, `alt` et `title`.
- **Données personnelles** : RGPD (export et suppression du compte), hébergement en France (prévu).
- **Navigateurs** : les deux dernières versions de Chrome, Firefox, Safari et Edge. Internet Explorer n'est pas supporté, il est obsolète.
- **Paiement** : Stripe, pour les abonnements du P2. Aucun paquet de paiement n'est ajouté avant validation par le porteur du projet.
- **Adresse à domicile** (plus tard) : effacée 30 jours après la partie. Jamais affichée.

## Décisions prises

- L'utilisation est gratuite pour les joueurs.
- Tout joueur inscrit peut créer une rencontre. Un professionnel peut aussi en créer, dans un lieu qu'il gère.
- Un avis est lié à une rencontre à laquelle le joueur a participé : un avis par jeu et par rencontre, un avis par lieu et par rencontre, un avis par joueur noté et par rencontre. Un joueur ne se note pas lui-même.
- Avec l'espace professionnel complet (P1), un lieu publie quatre publications par mois. La limite est levée avec un abonnement payant, prévu en P2. Les événements restent illimités.
- Connexion avec Google ou Facebook : retirée du périmètre.
- L'organisateur valide les participants, manuellement ou automatiquement, selon le réglage de la rencontre.
- L'inscription professionnelle est gratuite au lancement.
- Les abonnements et le chèque cadeau sont une évolution, sans prix pour l'instant.
- Le lancement couvre la grande région Ouest pour l'instant.
- Le lancement ne couvre que des lieux publics : pas de rencontre chez un particulier.
- Modération : avis et profils publiés sans validation préalable, bouton « Signaler », traitement sous 48 h par l'administrateur (masquer, supprimer, suspendre un compte), charte de bonne conduite dans les CGU.
- Le web sort en premier, avec une PWA ; l'application native vient plus tard.
- La gamification et la collection personnelle sont hors périmètre. La messagerie de la rencontre fait partie du P0 ; la messagerie privée entre deux utilisateurs reste hors périmètre.
- L'analyse d'audience utilise un outil sans consentement (Matomo ou Plausible).

## User stories

- En tant que joueur débutant, je veux parcourir des jeux adaptés aux débutants, pour choisir un jeu à découvrir sans connaître la règle au préalable (E2-S1).
- En tant que joueur, je veux voir les lieux de jeu et les rencontres sur une carte, pour trouver une table ce soir (E3-S1).
- En tant qu'organisateur, je veux créer une rencontre avec un jeu, un lieu, une date et un nombre de places, pour réunir des joueurs (E4-S5).
- En tant qu'organisateur, je veux valider les joueurs qui demandent à rejoindre ma rencontre, pour choisir qui vient (E4-S6).
- En tant que joueur, je veux noter et commenter un jeu ou un lieu après y avoir joué, pour aider les autres à choisir (E5-S1).
- En tant que responsable de lieu, je veux créer un compte professionnel gratuit et publier mes événements, pour que les joueurs me trouvent (E9-S1, E9-S4).
- En tant que responsable de lieu, je veux indiquer mes horaires d'ouverture et mes informations générales, pour que les joueurs préparent leur venue (E9-S2).
- En tant que visiteur, je veux contacter Ludmigo par un formulaire où je choisis un sujet, pour obtenir une réponse à la bonne question (E14-S1).
- En tant qu'administrateur, je veux que chaque action de l'administration et chaque suppression soient journalisées, pour retracer ce qui s'est passé (E15-S2).
- En tant que joueur, je veux quitter une rencontre que j'ai rejointe, pour libérer ma place (E4-S4).
- En tant qu'organisateur, je veux annuler ma rencontre, pour prévenir les participants (E4-S8).
- En tant que joueur, je veux recevoir un email quand je rejoins ou quitte une rencontre, quand elle est annulée, et un rappel 24 h avant, pour ne rien manquer (E7-S1, E7-S2).
- En tant que joueur, je veux rejoindre une soirée récurrente d'un bar partenaire, pour trouver une table dès mon inscription (E9-S9, E4-S2).
- En tant que joueur, je veux exporter ou supprimer mon compte, pour garder le contrôle de mes données (RGPD) (E1-S4).
- En tant que nouveau joueur, je veux un onboarding court après mon inscription, que je peux passer étape par étape, pour démarrer sans effort (E1-S5).
- En tant que joueur, je veux choisir et gérer mes jeux favoris, pour retrouver les jeux que j'aime (E2-S6).
- En tant que joueur, je veux signaler un avis, un profil ou une rencontre, pour que la plateforme reste sûre (E15-S3).
- En tant qu'administrateur, je veux saisir le catalogue de jeux, les lieux et les soirées récurrentes depuis un outil minimal, pour lancer la plateforme sans attendre le back office complet (E15-S4).
- En tant que joueur, je veux inviter un joueur inscrit ou une personne par email à ma rencontre, pour compléter ma table (E4-S10).
- En tant que joueur, je veux noter les autres participants d'une rencontre à laquelle j'ai pris part, pour aider à choisir qui inviter (E5-S3).
- En tant que participant validé, je veux écrire dans la conversation de ma rencontre, pour me coordonner avec les autres (E13-S1).
- En tant qu'organisateur, je veux échanger avec le lieu de ma rencontre dans un canal privé, pour régler les détails avec le lieu (E13-S4).
- En tant que responsable de lieu, je veux gérer plusieurs établissements depuis le même compte, pour présenter tous mes lieux (E9-S10).

## Critères d'acceptation

- Étant donné un utilisateur connecté sur une rencontre ouverte et non complète, quand il clique sur « Rejoindre », alors il apparaît dans la liste des participants et la place disponible diminue de un.
- Étant donné une rencontre complète, quand un utilisateur tente de la rejoindre, alors le bouton est désactivé et un message indique « Complet ».
- Étant donné un visiteur non connecté, quand il clique sur « Rejoindre », alors il est redirigé vers la connexion puis revient sur la rencontre.
- Étant donné une recherche sans résultat, quand la liste s'affiche, alors un message propose d'élargir le rayon ou la date.
- Étant donné une rencontre en validation manuelle, quand un joueur demande à rejoindre, alors la place n'est prise qu'à partir du moment où l'organisateur accepte.
- Étant donné une rencontre, quand elle apparaît sur la carte, alors elle est rattachée à un lieu public.
- Étant donné un joueur dont la participation n'a pas été acceptée ou dont la rencontre n'a pas encore eu lieu, quand il tente de commenter le jeu ou le lieu, alors le formulaire d'avis n'est pas disponible.
- Étant donné un joueur qui a rejoint une rencontre, quand il la quitte, alors sa place se libère et le nombre de places disponibles augmente de un.
- Étant donné un joueur déjà inscrit à une rencontre, quand il tente de la rejoindre à nouveau, alors l'action est refusée et un message l'indique.
- Étant donné une rencontre en validation automatique et non complète, quand un joueur clique sur « Rejoindre », alors sa place est prise immédiatement.
- Étant donné une rencontre, quand l'organisateur l'annule, alors elle n'est plus proposée et chaque participant reçoit un email d'annulation.
- Étant donné un participant à une rencontre qui a lieu dans 24 heures, quand l'échéance arrive, alors il reçoit un email de rappel.
- Étant donné un organisateur qui crée une rencontre, quand il saisit une date passée, moins de 2 places ou plus de places que le maximum de joueurs du jeu, alors la création est refusée avec un message explicite.
- Étant donné un joueur connecté, quand il demande l'export de ses données, alors il reçoit un fichier de ses données personnelles ; quand il demande la suppression, alors ses données personnelles sont supprimées et ses rencontres passées sont anonymisées, dans un délai maximal d'un mois.
- Étant donné un avis, un profil ou une rencontre, quand un joueur clique sur « Signaler », alors le signalement est visible par l'administrateur, qui le traite sous 48 heures et peut masquer le contenu.
- Étant donné une soirée récurrente saisie par l'équipe pour un bar partenaire, quand elle est enregistrée, alors chaque occurrence apparaît comme une rencontre que l'on peut rejoindre.
- Étant donné un nouvel utilisateur, quand il termine son inscription, alors un onboarding lui est proposé et chaque étape (jeux préférés, localisation) peut être passée sans bloquer l'accès à la plateforme.
- Étant donné un joueur connecté, quand il ajoute un jeu à ses favoris, alors le jeu apparaît dans son profil ; au-delà de 10 jeux, l'ajout est refusé avec un message explicite.
- Étant donné un joueur qui a participé à une rencontre qui a eu lieu, quand il note un autre participant, alors l'avis est enregistré ; quand il tente de se noter lui-même ou de noter quelqu'un qui n'était pas à la rencontre, alors l'action est refusée.
- Étant donné un joueur qui a déjà donné un avis sur un jeu pour une rencontre, quand il tente un second avis sur ce jeu pour la même rencontre, alors l'action est refusée avec un message explicite.
- Étant donné une conversation de groupe, quand un utilisateur qui n'est ni l'organisateur ni un participant accepté tente de la lire ou d'y écrire, alors l'accès est refusé.
- Étant donné un professionnel qui ne gère pas un lieu, quand il tente de créer une rencontre dans ce lieu, alors la création est refusée.
- Étant donné un lieu qui a déjà quatre publications dans le mois, quand il tente d'en publier une cinquième, alors la publication est refusée avec un message explicite ; les événements ne sont pas soumis à cette limite.
- Étant donné une invitation envoyée à une adresse email, quand la personne crée un compte avec cette adresse, alors l'invitation est rattachée à son compte.

## Risques

- **Communauté trop petite** : sans joueurs actifs, peu de rencontres auront lieu et peu de lieux seront rejoints. Réponses prévues : inscription gratuite, soirées récurrentes dans 5 à 10 bars partenaires dès le lancement, et avantages pour les joueurs actifs.
- **Acquisition des lieux** : les lieux doivent être démarchés. Le démarrage repose sur une équipe commerciale, une démo sur tablette et un argumentaire clair. L'inscription gratuite réduit le frein.
- **Modération et données personnelles** : politique de signalement décidée (voir Décisions prises). La conformité RGPD est à prendre en compte dès la conception.

## Questions ouvertes

1. Quel modèle économique pour les abonnements des lieux (offres et prix) ?
2. Quelle source ouverte pour le catalogue de jeux, et sous quelles conditions de licence ?
3. Notifications dans l'application (nouvelle rencontre, validation, événement, conversation, nouveauté) : décidé en P1, avec la PWA. En P0, les notifications sont envoyées par email, y compris pour les nouveaux messages.
4. La validation du SIRET se fait-elle automatiquement ou à la main par l'équipe ?
5. Combien de temps garder l'email d'une personne invitée qui ne s'inscrit pas ?

Décidé : les rencontres payantes, la collection personnelle, la gamification et l'application native sont hors périmètre ; le web sort en premier, avec une PWA.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Product Requirements Document (PRD)

## Product

**Ludmigo**, "Démocratisons le jeu!" (Let's democratise board gaming): a community platform to share and discover board games, and to make it easier for players and game venues to meet.

## Target users

- **Players aged 18 to 34** (main target): want to find playing partners, discover games and new venues, and meet people around board games. Free to use.
- **Game venues**: bars and cafés with a game offer, game bars, game libraries, associations and specialist shops. They present their venue, publish their events and posts, and manage their games. Sign-up is free at launch.
- **Partners** (publishers, specialist shops): look for visibility. They are not users of the platform at launch; partnerships come later.
- Journalists and investors are communication audiences, not users of the platform.

**Personas** (summary of the market study):

- **Player**: a person aged 18 to 34 who likes playing, has just arrived in a city and does not know any playing partners. They look for reliable meetups and venues to discover, without necessarily being an enthusiast.
- **Venue**: the manager of a bar or association who wants to offer games without being a specialist, with a limited communication budget, and who wants to be visible to a qualified audience.
- **Publisher or shop**: a partner who wants more visibility among players.

**Roles**:

- An **organiser** is a registered player or a professional who creates a meetup. A professional only organises in a venue they manage.
- A **venue** is a professional account (`ROLE_PLACE`). A professional can manage several venues. A venue can exist without an account: the Ludmigo team then creates its page. It is attached to a professional account once the SIRET is validated.

## Problem and current solution

- **Problem**: it is hard for a player to find people and a table to play, especially when arriving in a city. Game bars are rare and often full. Venues have no direct way to reach a qualified audience.
- **Current solution**: social network groups, word of mouth, existing game venues.

## Market

*Several figures below are old (2016, 2019) or unsourced: check them before any public use.*

- **Market**: board gaming is growing in France, the first European market ahead of Germany. 87% of French people say they play, including 46% of those aged 18 to 34. About 100,000 enthusiasts play very regularly.
- **Venues**: 60 to 80 game bars in France; about 500 game libraries (ludothèques) gathered by the ALF; 37,437 drinking establishments in 2016. Game bars are expanding, and many specialist shops offer a play area.
- **Events**: festivals and shows are growing. The 2019 Rennes en jeux festival welcomed more than 5,000 visitors, and about a hundred people could not get in for lack of space.
- **Positioning**: a geolocated, free platform for players, linking physical meetups and venue visibility, available on the web with no app to download.

## Goal and success indicators

- **Goal**: let a player find and join a meetup around a game, in a dedicated venue or a partner bar, and let venues reach a qualified audience.
- **Year 1**:
  - 3,000 to 5,000 player sign-ups.
  - Venue sign-ups. The target of 540 paying clients concerns the subscription phase (P2), not the free sign-up at launch (P0).
- **Product indicators** (starting targets, to review after three months):
  - 30 meetups joined per week.
  - 40% of players join a second meetup.
  - 10 active venues on the platform.

## Priorities

The product is built in priorities. Each tier is usable on its own and prepares the next: P0 lets users find and join a meetup, P1 enriches the experience, P2 adds revenue. "Out of scope" means the feature is not planned for now.

| Priority | Contents |
| --- | --- |
| **P0, launch** | Account, onboarding, profile, favourite games, account export and deletion, game catalogue, map and public venues, meetups, recurring evenings in partner bars, email notifications, meetup group conversation, organiser-venue private messaging, new-message notifications, minimal admin tool, reporting and minimal moderation, quality and compliance |
| **P1, right after launch** | Reviews and ratings, meetup invitations, minimal venue profile, full professional area, blog and editorial pages, simple contact, link to the shop, installable web app (PWA), external group link and calendar export, "beginners welcome" badge, newsletter and welcome email, in-app notifications with the PWA, keyword search, offline mode, back office with log, analytics and SEO |
| **P2, evolutions** | Professional subscriptions with online payment (Stripe), lifting of the publication limit, gift card, pricing based on the venue's capacity and city |
| **Out of scope** | Native mobile app, gamification, personal collection, meetups at a private home (the data model already allows them), venue statistics, rules explanations, full contact form, nearby-meetup notifications |

## Launch scope

The launch covers P0, which includes email notifications, entering the catalogue, venues and evenings, and minimal moderation. The rest of P1 follows right after. To avoid an empty start, 5 to 10 partner bars offer recurring evenings from day one: a venue event is joined like a meetup. The launch covers public venues only.

## Main features

This table lists the P0 and P1 features.

- **Priority**: P0 = needed for the launch; P1 = right after the launch.
- **Step**: the step of the implementation plan where the feature is built: 1 = setup, 2 = data and authentication, 3 = main flow, 4 = additions, 5 = quality, 6 = go live. Two numbers ("2, 4") mean the feature is built in two stages.
- **Epics**: the epic that holds the feature's user stories.

| Feature | User benefit | Priority | Step | Epics |
| --- | --- | --- | --- | --- |
| Account (sign-up, sign-in, password reset) | Be identified | P0 | 2 | E1 |
| Profile, settings, account export and deletion (GDPR) | Manage your data | P0 | 4 | E1 |
| Onboarding (welcome, optional choice of favourite games, optional location) | Get started with no effort | P0 | 4 | E1 |
| Game catalogue (list, filters by category, players, duration and level, game page) | Discover and choose a game | P0 | 3 | E2 |
| Favourite games (choose and manage your favourite games, 10 at most) | Find the games you like | P0 | 4 | E2 |
| Exploration map and public venues (map, filters by category and city, venue page) | Find where to play near you | P0 | 3 | E3 |
| Meetups (search, create, join, leave, cancel, the organiser validates participants) | Find playing partners | P0 | 3 | E4 |
| Recurring evenings in partner bars (venue event joinable like a meetup; player side only, venue-side scheduling is P1, E9-S9) | Always find a table from the launch | P0 | 4 | E3, E9 |
| Email notifications (meetup joined, left, cancelled, reminder 24 h before) | Miss nothing | P0 | 4 | E7 |
| Minimal venue profile (free professional account, page, opening hours, games, events; page created by the team for a venue without an account, attached to an account once the SIRET is validated) | Gain visibility | P1 | 2, 4 | E9 |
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
| Link to an external group (WhatsApp, Discord) and calendar export for each meetup |  | P1 | 4 | E13 |
| Group conversation for each meetup, with new-message notifications | Coordinate inside the application | P0 | 4 | E13 |
| Private messaging between the organiser and the meetup's venue | Talk with the venue inside the application | P0 | 4 | E13 |
| "Beginners welcome" badge on a meetup or a game | Dare to come without knowing the rules | P1 | 4 | E4 |
| Newsletter and welcome email | Stay informed | P1 | 4 | E1 |
| Keyword search on the map; game suggested by a player, visible after validation | Find quickly, not be limited by the catalogue | P1 | 4 | E3, E4 |
| Cached data and offline network banner | Keep browsing without a network | P1 | 5 | E10 |
| Back office: accounts with rights and log (administration actions, all deletions) | Control and traceability | P1 | 2, 5 | E15 |
| Analytics (Matomo or Plausible, Search Console) and technical SEO | Measure traffic, be found | P1 | 5 | E16 |

## Evolutions (P2)

These features are planned, but they are not part of the launch. Their design will come at a later step, and subscription prices are not set yet.

- **Professional subscriptions with online payment**: two tiers, with a possible annual option. The tiers include the dashboard, lifting of the publication limit (four per month with the full professional area in P1; events stay unlimited), and the gift card. Venue sign-up stays free at launch.
- **Gift card** to buy games in a partner board game shop, tied to a subscription.
- **Subscription pricing** based on the venue's capacity and city.
- **Partnerships with independent publishers** and **dropshipping**, as future revenue leads.
- **Player map**: show on the map the players who chose to be visible (pseudonym and city), with a "Make me visible" button. Priority to be decided; the visibility must be checked against GDPR before going live.
- **Place or event suggestion**: a logged-in player proposes a venue or an event, validated by the team before publication. Priority to be decided.
- **Correction suggestion**: a player reports an error on a venue's page. Priority to be decided.
- **Date filters for events**: today, 7 days, this month, all upcoming. Priority to be decided.
- **Venue claim**: the manager of an existing venue claims its page, in addition to the team attaching it to an account after SIRET validation. Priority to be decided.
- **Vocabulary**: "tablée" is a synonym of "meetup" (rencontre), which remains the term in use.

## Out of scope

- Paid meetups or ticketing.
- Meetups at a private home (the launch is limited to public venues; the data model already allows them for later).
- Gamification and partner rewards.
- Private messaging between two users. Group conversation and organiser-venue messaging are part of P0.
- Native mobile app (the PWA covers the need at first).
- Personal collection.
- Not planned (out of scope): rules explanations on a game page, notifications of new nearby meetups, venue statistics, full contact form.
- Table booking system with stock management.
- Internationalisation: the interface is in French only, and the project covers France only for now.

## Constraints

- **Responsive** web platform, from 360×640 to 1920×1080 pixels.
- **Accessibility**: sufficient contrast, consistent heading hierarchy, explicit link labels, `role`, `alt` and `title` attributes.
- **Personal data**: GDPR (account export and deletion), hosting in France (planned).
- **Browsers**: the last two versions of Chrome, Firefox, Safari and Edge. Internet Explorer is not supported, it is obsolete.
- **Payment**: Stripe, for the P2 subscriptions. No payment package is added before the project owner validates it.
- **Home address** (later): erased 30 days after the meetup. Never displayed.

## Decisions made

- Use is free for players.
- Any registered player can create a meetup. A professional can also create one, in a venue they manage.
- A review is linked to a meetup the player took part in: one review per game and per meetup, one review per venue and per meetup, one rating per participant and per meetup. A player cannot rate themselves.
- With the full professional area (P1), a venue publishes four posts per month. The limit is lifted with a paid subscription, planned for P2. Events stay unlimited.
- Google or Facebook sign-in: removed from scope.
- The organiser validates participants, manually or automatically, depending on the meetup's setting.
- Professional sign-up is free at launch.
- Subscriptions and the gift card are an evolution, with no price for now.
- The launch covers the Grand Ouest region for now.
- The launch covers public venues only: no meetup at a private home.
- Moderation: reviews and profiles published without prior validation, "Report" button, handled within 48 h by the administrator (hide, delete, suspend an account), code of conduct in the terms of use.
- The web ships first, with a PWA; the native app comes later.
- Gamification and the personal collection are out of scope. Meetup messaging is part of P0; private messaging between two users stays out of scope.
- Analytics use a tool that needs no consent (Matomo or Plausible).

## User stories

- As a beginner player, I want to browse beginner-friendly games, so that I can pick a game to discover without knowing the rules beforehand (E2-S1).
- As a player, I want to see game venues and meetups on a map, so that I can find a table tonight (E3-S1).
- As an organiser, I want to create a meetup with a game, a venue, a date and a number of seats, so that I can gather players (E4-S5).
- As an organiser, I want to validate the players who ask to join my meetup, so that I choose who comes (E4-S6).
- As a player, I want to rate and comment on a game or a venue after playing there, so that I help others choose (E5-S1).
- As a venue manager, I want to create a free professional account and publish my events, so that players find me (E9-S1, E9-S4).
- As a venue manager, I want to give my opening hours and general information, so that players can prepare their visit (E9-S2).
- As a visitor, I want to contact Ludmigo through a form where I choose a subject, so that I get an answer to the right question (E14-S1).
- As an administrator, I want every administration action and every deletion to be logged, so that I can trace what happened (E15-S2).
- As a player, I want to leave a meetup I joined, so that I free my seat (E4-S4).
- As an organiser, I want to cancel my meetup, so that participants are warned (E4-S8).
- As a player, I want to receive an email when I join or leave a meetup, when it is cancelled, and a reminder 24 h before, so that I miss nothing (E7-S1, E7-S2).
- As a player, I want to join a recurring evening in a partner bar, so that I find a table as soon as I sign up (E9-S9, E4-S2).
- As a player, I want to export or delete my account, so that I keep control of my data (GDPR) (E1-S4).
- As a new player, I want a short onboarding after sign-up that I can skip step by step, so that I get started with no effort (E1-S5).
- As a player, I want to choose and manage my favourite games, so that I find the games I like (E2-S6).
- As a player, I want to report a review, a profile or a meetup, so that the platform stays safe (E15-S3).
- As an administrator, I want to enter the game catalogue, venues and recurring evenings from a minimal tool, so that the platform can launch without waiting for the full back office (E15-S4).
- As a player, I want to invite a registered player or a person by email to my meetup, so that I complete my table (E4-S10).
- As a player, I want to rate the other participants of a meetup I took part in, so that I help others choose whom to invite (E5-S3).
- As a validated participant, I want to write in my meetup's conversation, so that I coordinate with the others (E13-S1).
- As an organiser, I want to talk with my meetup's venue in a private channel, so that I settle the details with the venue (E13-S4).
- As a venue manager, I want to manage several venues from the same account, so that I present all my venues (E9-S10).

## Acceptance criteria

- Given a signed-in user on an open meetup that is not full, when they click "Join", then they appear in the participant list and the available seats drop by one.
- Given a full meetup, when a user tries to join it, then the button is disabled and a message says "Full".
- Given a visitor who is not signed in, when they click "Join", then they are redirected to sign-in and then return to the meetup.
- Given a search with no result, when the list is displayed, then a message suggests widening the radius or the date.
- Given a meetup in manual validation, when a player asks to join, then the seat is taken only once the organiser accepts.
- Given a meetup, when it appears on the map, then it is attached to a public venue.
- Given a player whose participation was not accepted, or whose meetup has not taken place yet, when they try to comment on the game or venue, then the review form is not available.
- Given a player who joined a meetup, when they leave it, then their seat is freed and the available seats go up by one.
- Given a player already registered for a meetup, when they try to join it again, then the action is refused and a message says so.
- Given a meetup in automatic validation that is not full, when a player clicks "Join", then their seat is taken immediately.
- Given a meetup, when the organiser cancels it, then it is no longer offered and each participant receives a cancellation email.
- Given a participant in a meetup taking place in 24 hours, when the deadline arrives, then they receive a reminder email.
- Given an organiser creating a meetup, when they enter a past date, fewer than 2 seats or more seats than the game's maximum number of players, then the creation is refused with an explicit message.
- Given a signed-in player, when they ask for an export of their data, then they receive a file of their personal data; when they ask for deletion, then their personal data is deleted and their past meetups are anonymised, within one month at most.
- Given a review, a profile or a meetup, when a player clicks "Report", then the report is visible to the administrator, who handles it within 48 hours and can hide the content.
- Given a recurring evening entered by the team for a partner bar, when it is saved, then each occurrence appears as a meetup that can be joined.
- Given a new user, when they finish signing up, then an onboarding is offered and each step (favourite games, location) can be skipped without blocking access to the platform.
- Given a signed-in player, when they add a game to their favourites, then the game appears in their profile; beyond 10 games, the addition is refused with an explicit message.
- Given a player who took part in a meetup that has taken place, when they rate another participant, then the rating is saved; when they try to rate themselves or someone who was not at the meetup, then the action is refused.
- Given a player who has already reviewed a game for a meetup, when they try a second review of that game for the same meetup, then the action is refused with an explicit message.
- Given a group conversation, when a user who is neither the organiser nor an accepted participant tries to read or write in it, then access is refused.
- Given a professional who does not manage a venue, when they try to create a meetup there, then the creation is refused.
- Given a venue that already has four posts this month, when it tries to publish a fifth, then the publication is refused with an explicit message; events are not subject to this limit.
- Given an invitation sent to an email address, when the person creates an account with that address, then the invitation is attached to their account.

## Risks

- **Community too small**: without active players, few meetups will take place and few venues will be joined. Planned answers: free sign-up, recurring evenings in 5 to 10 partner bars from the launch, and perks for active players.
- **Venue acquisition**: venues must be prospected. The start relies on a sales team, a tablet demo and a clear pitch. Free sign-up lowers the barrier.
- **Moderation and personal data**: reporting policy decided (see Decisions made). GDPR compliance is to be considered from the design stage.

## Open questions

1. What business model for venue subscriptions (offers and prices)?
2. Which open source for the game catalogue, and under which licence terms?
3. In-app notifications (new meetup, validation, event, conversation, news): decided for P1, with the PWA. In P0, notifications are sent by email, including new messages.
4. Is SIRET validation automatic or done by hand by the team?
5. How long should we keep the email of an invited person who does not sign up?

Decided: paid meetups, the personal collection, gamification and the native app are out of scope; the web ships first, with a PWA.
