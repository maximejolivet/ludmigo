# Backlog planning

**En bref** : 62 stories planifiées, 119 points, 9 lots. Par où commencer : le lot 1 (8 stories, 15 points), dans l'ordre du tableau.

Instantané du 2026-12-29, généré à partir de `docs/08_EPICS.md` (81 stories). Les étapes suivent `docs/09_IMPLEMENTATION_PLAN.md`. À régénérer si les épiques changent.

## Estimations et ordre de réalisation

- **Tailles** : S = 1 point, M = 2, L = 3. XL n'est pas utilisé : une story trop grande se découpe d'abord.
- **Lots** : regroupement de l'ordre de réalisation, par étape du plan puis par numéro de story. Un lot ne coupe jamais une story. Les lots ne contiennent ni durée ni date.
- **Hors lots** : les 5 stories P2 nouvelles (décision en attente) et les stories hors périmètre.

Total : 62 stories planifiées, 119 points, en 9 lots.

| Lot | Stories | Points | Étapes couvertes |
| --- | --- | --- | --- |
| 1 | 8 | 15 | 2, 3, 4 |
| 2 | 7 | 14 | 3, 4 |
| 3 | 8 | 15 | 3, 4 |
| 4 | 8 | 15 | 4 |
| 5 | 8 | 15 | 2, 4 |
| 6 | 8 | 15 | 1, 2, 4, 5 |
| 7 | 7 | 13 | 4, 5 |
| 8 | 7 | 15 | 2, 4, 5 |
| 9 | 1 | 2 | 5 |

| Étape | Total | P0 | P1 | P2 | Hors périmètre |
| --- | --- | --- | --- | --- | --- |
| 1 : mise en place du projet | 1 | 1 | 0 | 0 | 0 |
| 2 : données et authentification | 4 | 2 | 2 | 0 | 0 |
| 3 : parcours utilisateur principal | 14 | 14 | 0 | 0 | 0 |
| 4 : compléments de lancement, puis P1 | 34 | 11 | 23 | 0 | 0 |
| 5 : qualité | 9 | 5 | 4 | 0 | 0 |
| Décisions à prendre : stories P2 ajoutées au benchmark | 5 | 0 | 0 | 5 | 0 |
| Hors périmètre | 14 | 0 | 0 | 4 | 10 |

## Étape 1 : mise en place du projet

| ID | Épique | Story | Priorité | Étape d'origine | Taille | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| E10-S7 | E10 Qualité de la plateforme | En tant qu'utilisateur, je veux que mes données personnelles soient hébergées en France, afin qu'elles soient protégées. | P0 | 1 | S | 6 |

## Étape 2 : données et authentification

| ID | Épique | Story | Priorité | Étape d'origine | Taille | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| E1-S1 | E1 Compte et profil | En tant que visiteur, je veux m'inscrire, me connecter et réinitialiser mon mot de passe, afin d'accéder à mon compte. | P0 | 2 | M | 1 |
| E9-S1 | E9 Espace professionnel | En tant que responsable de lieu, je veux créer un compte professionnel gratuit pour mon lieu, afin de le publier sur la plateforme. | P1 | 2, 4 | M | 5 |
| E10-S4 | E10 Qualité de la plateforme | En tant que propriétaire de la plateforme, je veux que l'API vérifie la propriété de chaque ressource en écriture et limite les tentatives de connexion, afin de protéger les comptes et les données. | P0 | 2, 5 | M | 6 |
| E15-S1 | E15 Back office et administration | En tant qu'administrateur, je veux des comptes avec des droits différents, afin que chaque membre de l'équipe ne fasse que ce dont il a besoin. | P1 | 2 | M | 8 |

## Étape 3 : parcours utilisateur principal

| ID | Épique | Story | Priorité | Étape d'origine | Taille | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| E2-S1 | E2 Catalogue de jeux | En tant que joueur débutant, je veux parcourir des jeux adaptés aux débutants, afin de choisir un jeu à découvrir sans connaître les règles à l'avance. | P0 | 3 | S | 1 |
| E2-S2 | E2 Catalogue de jeux | En tant que joueur, je veux filtrer les jeux par catégorie, nombre de joueurs, durée et niveau, afin de trouver un jeu adapté au groupe. | P0 | 3 | M | 1 |
| E2-S3 | E2 Catalogue de jeux | En tant que joueur, je veux voir la page d'un jeu avec sa description, afin de décider de rejoindre une rencontre autour de ce jeu. | P0 | 3 | S | 1 |
| E3-S1 | E3 Lieux et carte d'exploration | En tant que joueur, je veux voir les lieux de jeu et les rencontres sur une carte interactive, afin de savoir où jouer près de chez moi. | P0 | 3 | L | 2 |
| E3-S2 | E3 Lieux et carte d'exploration | En tant que joueur, je veux que chaque rencontre soit rattachée à un lieu public affiché sur la carte, afin qu'aucune adresse privée ne soit exposée. | P0 | 3 | M | 2 |
| E3-S3 | E3 Lieux et carte d'exploration | En tant que joueur, je veux filtrer la carte par catégorie (bar à jeux, ludothèque, association, boutique, bar ou café) et par ville, afin de voir les lieux qui m'intéressent. | P0 | 3 | M | 2 |
| E3-S5 | E3 Lieux et carte d'exploration | En tant que joueur, je veux voir la page d'un lieu avec son adresse, ses horaires, ses jeux, ses événements et ses photos, afin de préparer ma venue. | P0 | 3 | M | 2 |
| E4-S1 | E4 Rencontres | En tant que joueur, je veux chercher une rencontre près de chez moi, afin de rejoindre une table ce soir. | P0 | 3 | M | 3 |
| E4-S2 | E4 Rencontres | En tant que joueur, je veux rejoindre une rencontre ouverte et non complète, afin de jouer avec d'autres. | P0 | 3 | L | 3 |
| E4-S3 | E4 Rencontres | En tant que visiteur, je veux être redirigé vers la connexion depuis le bouton « Rejoindre » et revenir sur la rencontre, afin de ne pas perdre ma place. | P0 | 3 | S | 3 |
| E4-S4 | E4 Rencontres | En tant que joueur, je veux quitter une rencontre que j'ai rejointe, afin de libérer ma place pour quelqu'un d'autre. | P0 | 3 | S | 3 |
| E4-S5 | E4 Rencontres | En tant qu'organisateur, je veux créer une rencontre avec un jeu, un lieu, une date et un nombre de places, afin de réunir des joueurs. | P0 | 3 | M | 3 |
| E4-S6 | E4 Rencontres | En tant qu'organisateur, je veux accepter ou refuser les joueurs qui demandent à rejoindre, ou les laisser rejoindre automatiquement, afin de choisir qui vient. | P0 | 3 | M | 3 |
| E4-S8 | E4 Rencontres | En tant qu'organisateur, je veux annuler une rencontre, afin que les participants soient prévenus. | P0 | 3 | M | 3 |

## Étape 4 : compléments de lancement, puis P1

| ID | Épique | Story | Priorité | Étape d'origine | Taille | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| E1-S2 | E1 Compte et profil | En tant que visiteur, je veux choisir de recevoir ou non la newsletter à l'inscription, et recevoir un email de bienvenue, afin de savoir à quoi j'ai consenti. | P1 | 4 | M | 1 |
| E1-S3 | E1 Compte et profil | En tant que joueur, je veux gérer mon profil (pseudo, ville) et mes paramètres, afin que les autres joueurs sachent qui je suis. | P0 | 4 | M | 1 |
| E1-S4 | E1 Compte et profil | En tant que joueur, je veux exporter ou supprimer mon compte, afin de garder le contrôle de mes données personnelles (RGPD). | P0 | 4 | L | 1 |
| E1-S5 | E1 Compte et profil | En tant que nouveau joueur, je veux un onboarding court après mon inscription (présentation, jeux préférés, localisation), que je peux passer étape par étape, afin de démarrer sans effort. | P0 | 4 | M | 1 |
| E2-S5 | E2 Catalogue de jeux | En tant que joueur, je veux un lien depuis la page d'un jeu vers la fiche produit de la boutique, afin d'acheter le jeu après l'avoir découvert. | P1 | 4 | S | 2 |
| E2-S6 | E2 Catalogue de jeux | En tant que joueur, je veux choisir et gérer mes jeux favoris (10 au maximum) depuis mon profil, afin de retrouver les jeux que j'aime. | P0 | 4 | M | 2 |
| E3-S4 | E3 Lieux et carte d'exploration | En tant que joueur, je veux chercher sur la carte par mots-clés, afin de trouver rapidement un lieu ou un jeu. | P1 | 4 | M | 2 |
| E4-S7 | E4 Rencontres | En tant qu'organisateur, je veux proposer un jeu absent du catalogue, afin que ma rencontre puisse l'utiliser. | P1 | 4 | M | 3 |
| E4-S9 | E4 Rencontres | En tant que joueur débutant, je veux repérer les rencontres et les jeux « débutants bienvenus », afin d'oser venir sans connaître les règles. | P1 | 4 | S | 4 |
| E4-S10 | E4 Rencontres | En tant que joueur, je veux inviter un joueur inscrit ou une personne par email à ma rencontre, afin de compléter ma table. | P1 | 4 | M | 4 |
| E5-S1 | E5 Avis et notes | En tant que joueur, je veux noter et commenter un jeu ou un lieu après avoir participé à une partie, afin d'aider les autres à choisir. | P1 | 4 | M | 4 |
| E5-S2 | E5 Avis et notes | En tant que joueur, je veux lire les avis sur la page d'un jeu ou d'un lieu, afin de les juger avant de rejoindre une rencontre. | P1 | 4 | S | 4 |
| E5-S3 | E5 Avis et notes | En tant que joueur, je veux noter les autres participants d'une rencontre à laquelle j'ai pris part, afin d'aider à choisir qui inviter. | P1 | 4 | M | 4 |
| E7-S1 | E7 Notifications | En tant que joueur, je veux être prévenu quand je rejoins ou quitte une rencontre, ou quand elle est annulée, afin de ne rien manquer. | P0 | 4 | M | 4 |
| E7-S2 | E7 Notifications | En tant que joueur, je veux un rappel avant une rencontre, afin de ne pas l'oublier. | P0 | 4 | M | 4 |
| E8-S2 | E8 Application web installable | En tant que joueur, je veux installer le site sur mon téléphone et recevoir des notifications dans l'application et sur le web, afin d'accéder à la plateforme en mobilité sans télécharger d'application. | P1 | 4 | L | 4 |
| E9-S2 | E9 Espace professionnel | En tant que responsable de lieu, je veux gérer la fiche de mon lieu (horaires, informations générales, photos), afin que les joueurs sachent ce que propose mon lieu. | P1 | 4 | M | 5 |
| E9-S3 | E9 Espace professionnel | En tant que responsable de lieu, je veux lister les jeux disponibles chez moi, afin que les joueurs sachent à quoi ils peuvent jouer. | P1 | 4 | M | 5 |
| E9-S4 | E9 Espace professionnel | En tant que responsable de lieu, je veux publier des événements (soirées jeux, quiz, promotions), afin de toucher une audience qualifiée. | P1 | 4 | M | 5 |
| E9-S5 | E9 Espace professionnel | En tant que responsable de lieu, je veux publier des publications sur la fiche de mon lieu, afin que les joueurs suivent ce qui s'y passe. | P1 | 4 | M | 5 |
| E9-S6 | E9 Espace professionnel | En tant que responsable de lieu, je veux voir les avis laissés sur mon lieu, afin de savoir ce que pensent les joueurs. | P1 | 4 | S | 5 |
| E9-S7 | E9 Espace professionnel | En tant que responsable de lieu, je veux voir les rencontres organisées chez moi, afin de piloter mes soirées de jeu. | P1 | 4 | S | 5 |
| E9-S9 | E9 Espace professionnel | En tant que responsable de lieu, je veux programmer une soirée récurrente (par exemple chaque jeudi), afin que chaque occurrence soit une rencontre que les joueurs peuvent rejoindre. | P1 | 4 | L | 5 |
| E9-S10 | E9 Espace professionnel | En tant que responsable de lieu, je veux gérer plusieurs établissements depuis le même compte, afin de présenter tous mes lieux. | P1 | 4 | M | 6 |
| E11-S1 | E11 Contenus et actualités | En tant qu'administrateur, je veux publier des actualités et des articles de blog avec texte, photos, vidéos et infographies, afin que le blog attire des joueurs. | P1 | 4 | M | 7 |
| E11-S2 | E11 Contenus et actualités | En tant que visiteur, je veux lire le blog sans m'inscrire, afin de découvrir Ludmigo. | P1 | 4 | S | 7 |
| E11-S3 | E11 Contenus et actualités | En tant qu'administrateur, je veux gérer les pages éditoriales (à propos, informations pratiques), afin que l'équipe puisse les mettre à jour sans développeur. | P1 | 4 | M | 7 |
| E13-S1 | E13 Coordination du groupe et messagerie de la rencontre | En tant que participant validé, je veux une conversation de groupe pour chaque rencontre, afin de me coordonner avec les autres joueurs. | P0 | 4 | L | 7 |
| E13-S2 | E13 Coordination du groupe et messagerie de la rencontre | En tant que joueur, je veux être prévenu quand quelqu'un écrit dans la conversation de ma rencontre, afin de ne pas manquer un changement. | P0 | 4 | M | 7 |
| E13-S3 | E13 Coordination du groupe et messagerie de la rencontre | En tant que participant validé, je veux un lien vers le groupe externe de la rencontre (WhatsApp, Discord) et un export calendrier, afin de me coordonner et de ne pas oublier la date. | P1 | 4 | M | 7 |
| E13-S4 | E13 Coordination du groupe et messagerie de la rencontre | En tant qu'organisateur, je veux échanger avec le lieu de ma rencontre dans un canal privé, afin de régler les détails avec le lieu. | P0 | 4 | L | 8 |
| E14-S1 | E14 Formulaire de contact | En tant que visiteur, je veux contacter Ludmigo par un formulaire où je choisis un sujet, et voir une page de confirmation, afin de savoir que ma demande est envoyée. | P1 | 4 | S | 8 |
| E15-S3 | E15 Back office et administration | En tant qu'administrateur, je veux modérer les avis et les profils, afin que la plateforme reste sûre. Politique : publication sans validation préalable, bouton « Signaler » sur chaque avis, profil et rencontre, traitement sous 48 h par l'administrateur (masquer, supprimer, suspendre un compte). | P0 | 4 | L | 8 |
| E15-S4 | E15 Back office et administration | En tant qu'administrateur, je veux saisir et modifier le catalogue de jeux, les lieux et les soirées récurrentes depuis un outil d'administration minimal, afin de lancer la plateforme sans attendre le back office complet. | P0 | 4 | L | 8 |

## Étape 5 : qualité

| ID | Épique | Story | Priorité | Étape d'origine | Taille | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| E10-S1 | E10 Qualité de la plateforme | En tant qu'utilisateur, je veux des messages d'erreur clairs en français, sans détail technique, afin de savoir quoi faire. | P0 | 5 | S | 6 |
| E10-S2 | E10 Qualité de la plateforme | En tant qu'utilisateur, je veux pouvoir utiliser les parcours principaux au clavier et avec un lecteur d'écran, afin que la plateforme soit accessible. | P0 | 5 | L | 6 |
| E10-S3 | E10 Qualité de la plateforme | En tant qu'utilisateur mobile, je veux voir les données en cache et une bannière réseau hors ligne, afin de comprendre l'état de l'application. | P1 | 5 | M | 6 |
| E10-S5 | E10 Qualité de la plateforme | En tant qu'utilisateur, je veux que la plateforme s'adapte de 360×640 à 1920×1080 pixels, afin de l'utiliser sur mon téléphone comme sur mon ordinateur. | P0 | 5 | M | 6 |
| E10-S6 | E10 Qualité de la plateforme | En tant qu'utilisateur, je veux un contraste suffisant, une hiérarchie de titres claire, des intitulés de liens explicites et les attributs `role`, `alt` et `title`, afin que la plateforme soit accessible aux personnes en situation de handicap. | P0 | 5 | M | 6 |
| E10-S8 | E10 Qualité de la plateforme | En tant qu'utilisateur, je veux que la plateforme fonctionne dans les deux dernières versions de Chrome, Firefox, Safari et Edge, afin de pouvoir l'utiliser. | P0 | 5 | S | 7 |
| E15-S2 | E15 Back office et administration | En tant qu'administrateur, je veux un journal de chaque action de l'administration et de chaque suppression, avec l'auteur et la date, afin de retracer ce qui s'est passé. | P1 | 5 | M | 8 |
| E16-S1 | E16 Analyse d'audience et SEO | En tant que propriétaire de la plateforme, je veux Matomo ou Plausible et Search Console configurés, avec des événements sur les boutons de validation des formulaires (inscription, participation à une rencontre), afin de mesurer le trafic et les conversions. | P1 | 5 | S | 8 |
| E16-S2 | E16 Analyse d'audience et SEO | En tant que propriétaire de la plateforme, je veux un sitemap, des balises meta et un balisage SEO, afin que les pages soient trouvées par les moteurs de recherche. | P1 | 5 | M | 9 |

## Décisions à prendre : stories P2 ajoutées au benchmark

| ID | Épique | Story | Priorité | Étape d'origine | Taille | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| E3-S6 | E3 Lieux et carte d'exploration | En tant que joueur, je veux voir sur la carte les joueurs qui ont choisi de se rendre visibles, afin de trouver des joueurs près de chez moi. La visibilité doit être validée au regard du RGPD avant mise en ligne. | P2 | — | M | à décider |
| E3-S7 | E3 Lieux et carte d'exploration | En tant que joueur connecté, je veux proposer un lieu ou un évènement, afin de compléter la carte. La proposition est validée par l'équipe avant publication. | P2 | — | L | à décider |
| E3-S8 | E3 Lieux et carte d'exploration | En tant que joueur, je veux signaler une erreur sur la fiche d'un lieu, afin que la fiche reste exacte. | P2 | — | M | à décider |
| E3-S9 | E3 Lieux et carte d'exploration | En tant que joueur, je veux filtrer les évènements par date (aujourd'hui, 7 jours, ce mois-ci, tout à venir), afin de trouver une soirée qui me convient. | P2 | — | M | à décider |
| E9-S11 | E9 Espace professionnel | En tant que responsable de lieu, je veux revendiquer la fiche d'un lieu existant, afin de la gérer. Cela complète le rattachement par l'équipe après validation du SIRET. | P2 | — | L | à décider |

## Hors périmètre

| ID | Épique | Story | Priorité | Étape d'origine | Taille | Lot |
| --- | --- | --- | --- | --- | --- | --- |
| E2-S4 | E2 Catalogue de jeux | En tant que joueur, je veux lire une explication des règles sur la page d'un jeu, afin d'apprendre un jeu sans l'acheter. | Hors périmètre | - | — | — |
| E6-S1 | E6 Collection personnelle | En tant que joueur, je veux marquer des jeux comme possédés ou souhaités, afin d'organiser mes jeux. | Hors périmètre | 4 | — | — |
| E6-S2 | E6 Collection personnelle | En tant que joueur, je veux voir les jeux possédés par les personnes de mes rencontres, afin de proposer un jeu. | Hors périmètre | 4 | — | — |
| E7-S3 | E7 Notifications | En tant que joueur, je veux être prévenu des nouvelles rencontres près de chez moi, afin de les rejoindre vite. | Hors périmètre | - | — | — |
| E8-S1 | E8 Application web installable | En tant que joueur, je veux les parcours principaux (trouver et rejoindre une rencontre, profil) sur iOS et Android (application native), afin d'accéder à la plateforme en mobilité. | Hors périmètre | - | — | — |
| E9-S8 | E9 Espace professionnel | En tant que responsable de lieu, je veux voir des statistiques sur la visibilité de mon lieu, afin de mesurer l'effet de ma présence sur la plateforme. | Hors périmètre | - | — | — |
| E12-S1 | E12 Gamification | En tant que joueur, je veux des tâches hebdomadaires (organiser une rencontre, écrire un article, donner un avis sur un lieu) qui rapportent des points, afin de rester actif sur la plateforme. | Hors périmètre | 4 | — | — |
| E12-S2 | E12 Gamification | En tant que joueur, je veux voir mes points et ma progression, afin de savoir ce que je peux gagner. | Hors périmètre | 4 | — | — |
| E12-S3 | E12 Gamification | En tant que joueur, je veux gagner des récompenses offertes par les partenaires (réduction dans un lieu, bon d'achat, jeu offert), afin que mon activité me rapporte des avantages (financement à définir). | Hors périmètre | 4 | — | — |
| E14-S2 | E14 Formulaire de contact | En tant que visiteur, je veux un formulaire complet avec des champs adaptés au sujet, afin que ma demande arrive à la bonne personne. | Hors périmètre | - | — | — |
| E17-S1 | E17 Évolutions | En tant que responsable de lieu, je veux souscrire à une formule professionnelle avec paiement en ligne, avec une option annuelle, afin de débloquer davantage de fonctionnalités. | P2 | - | — | — |
| E17-S2 | E17 Évolutions | En tant que joueur, je veux acheter un chèque cadeau pour des jeux d'une boutique de jeux de société partenaire, afin d'offrir un jeu ou d'en choisir un moi-même. | P2 | - | — | — |
| E17-S3 | E17 Évolutions | En tant que propriétaire de la plateforme, je veux adapter le prix des abonnements à la capacité d'accueil et à la ville de chaque lieu, afin que l'offre corresponde à chaque lieu. | P2 | - | — | — |
| E17-S4 | E17 Évolutions | En tant que propriétaire de la plateforme, je veux des partenariats avec des éditeurs indépendants et une offre de dropshipping, afin de générer de nouveaux revenus. | P2 | - | — | — |

---

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Backlog planning

**In short**: 62 planned stories, 119 points, 9 batches. Where to start: batch 1 (8 stories, 15 points), in table order.

Snapshot of 2026-12-29, generated from `docs/08_EPICS.md` (81 stories). Steps follow `docs/09_IMPLEMENTATION_PLAN.md`. Regenerate if the epics change.

## Estimates and order of work

- **Sizes**: S = 1 point, M = 2, L = 3. XL is not used: a story that large is split first.
- **Batches**: grouping of the order of work, by plan step then by story number. A batch never splits a story. Batches contain no duration or date.
- **Outside batches**: the 5 new P2 stories (decision pending) and out-of-scope stories.

Total: 62 planned stories, 119 points, in 9 batches.

| Batch | Stories | Points | Steps covered |
| --- | --- | --- | --- |
| 1 | 8 | 15 | 2, 3, 4 |
| 2 | 7 | 14 | 3, 4 |
| 3 | 8 | 15 | 3, 4 |
| 4 | 8 | 15 | 4 |
| 5 | 8 | 15 | 2, 4 |
| 6 | 8 | 15 | 1, 2, 4, 5 |
| 7 | 7 | 13 | 4, 5 |
| 8 | 7 | 15 | 2, 4, 5 |
| 9 | 1 | 2 | 5 |

| Step | Total | P0 | P1 | P2 | Out of scope |
| --- | --- | --- | --- | --- | --- |
| 1: project setup | 1 | 1 | 0 | 0 | 0 |
| 2: data and authentication | 4 | 2 | 2 | 0 | 0 |
| 3: main user flow | 14 | 14 | 0 | 0 | 0 |
| 4: launch additions, then P1 | 34 | 11 | 23 | 0 | 0 |
| 5: quality | 9 | 5 | 4 | 0 | 0 |
| Decisions to take: P2 stories added from the benchmark | 5 | 0 | 0 | 5 | 0 |
| Out of scope | 14 | 0 | 0 | 4 | 10 |

## Step 1: project setup

| ID | Epic | Story | Priority | Original step | Size | Batch |
| --- | --- | --- | --- | --- | --- | --- |
| E10-S7 | E10 Platform quality | As a user, I want my personal data to be hosted in France, so that it is protected. | P0 | 1 | S | 6 |

## Step 2: data and authentication

| ID | Epic | Story | Priority | Original step | Size | Batch |
| --- | --- | --- | --- | --- | --- | --- |
| E1-S1 | E1 Account and profile | As a visitor, I want to sign up, sign in and reset my password, so that I can access my account. | P0 | 2 | M | 1 |
| E9-S1 | E9 Professional area | As a venue manager, I want to create a free professional account for my venue, so that I can publish it on the platform. | P1 | 2, 4 | M | 5 |
| E10-S4 | E10 Platform quality | As the platform owner, I want the API to check ownership of every resource on write and to limit sign-in attempts, so that accounts and data are protected. | P0 | 2, 5 | M | 6 |
| E15-S1 | E15 Back office and administration | As an administrator, I want accounts with different rights, so that each team member only does what they need. | P1 | 2 | M | 8 |

## Step 3: main user flow

| ID | Epic | Story | Priority | Original step | Size | Batch |
| --- | --- | --- | --- | --- | --- | --- |
| E2-S1 | E2 Game catalogue | As a beginner player, I want to browse beginner-friendly games, so that I can pick a game to discover without knowing the rules in advance. | P0 | 3 | S | 1 |
| E2-S2 | E2 Game catalogue | As a player, I want to filter games by category, number of players, duration and level, so that I find a game that fits the group. | P0 | 3 | M | 1 |
| E2-S3 | E2 Game catalogue | As a player, I want to see a game's page with its description, so that I can decide to join a meetup around that game. | P0 | 3 | S | 1 |
| E3-S1 | E3 Venues and exploration map | As a player, I want to see game venues and meetups on an interactive map, so that I know where to play near me. | P0 | 3 | L | 2 |
| E3-S2 | E3 Venues and exploration map | As a player, I want every meetup to be attached to a public venue shown on the map, so that no private address is exposed. | P0 | 3 | M | 2 |
| E3-S3 | E3 Venues and exploration map | As a player, I want to filter the map by category (game bar, game library, association, shop, bar or café) and by city, so that I see the venues that interest me. | P0 | 3 | M | 2 |
| E3-S5 | E3 Venues and exploration map | As a player, I want to see a venue's page with its address, hours, games, events and photos, so that I can prepare my visit. | P0 | 3 | M | 2 |
| E4-S1 | E4 Meetups | As a player, I want to search for a meetup near me, so that I can join a table tonight. | P0 | 3 | M | 3 |
| E4-S2 | E4 Meetups | As a player, I want to join an open meetup that is not full, so that I can play with others. | P0 | 3 | L | 3 |
| E4-S3 | E4 Meetups | As a visitor, I want to be redirected to sign-in from the "Join" button and return to the meetup, so that I do not lose my seat. | P0 | 3 | S | 3 |
| E4-S4 | E4 Meetups | As a player, I want to leave a meetup I joined, so that I free my seat for someone else. | P0 | 3 | S | 3 |
| E4-S5 | E4 Meetups | As an organiser, I want to create a meetup with a game, a venue, a date and a number of seats, so that I can gather players. | P0 | 3 | M | 3 |
| E4-S6 | E4 Meetups | As an organiser, I want to accept or refuse the players who ask to join, or let them join automatically, so that I choose who comes. | P0 | 3 | M | 3 |
| E4-S8 | E4 Meetups | As an organiser, I want to cancel a meetup, so that participants are warned. | P0 | 3 | M | 3 |

## Step 4: launch additions, then P1

| ID | Epic | Story | Priority | Original step | Size | Batch |
| --- | --- | --- | --- | --- | --- | --- |
| E1-S2 | E1 Account and profile | As a visitor, I want to choose whether to receive the newsletter at sign-up, and receive a welcome email, so that I know what I consented to. | P1 | 4 | M | 1 |
| E1-S3 | E1 Account and profile | As a player, I want to manage my profile (nickname, city) and my settings, so that other players know who I am. | P0 | 4 | M | 1 |
| E1-S4 | E1 Account and profile | As a player, I want to export or delete my account, so that I keep control of my personal data (GDPR). | P0 | 4 | L | 1 |
| E1-S5 | E1 Account and profile | As a new player, I want a short onboarding after sign-up (welcome, favourite games, location) that I can skip step by step, so that I get started with no effort. | P0 | 4 | M | 1 |
| E2-S5 | E2 Game catalogue | As a player, I want a link from a game's page to the shop's product page, so that I can buy the game after discovering it. | P1 | 4 | S | 2 |
| E2-S6 | E2 Game catalogue | As a player, I want to choose and manage my favourite games (10 at most) from my profile, so that I find the games I like. | P0 | 4 | M | 2 |
| E3-S4 | E3 Venues and exploration map | As a player, I want to search the map by keyword, so that I quickly find a venue or a game. | P1 | 4 | M | 2 |
| E4-S7 | E4 Meetups | As an organiser, I want to suggest a game that is not in the catalogue, so that my meetup can use it. | P1 | 4 | M | 3 |
| E4-S9 | E4 Meetups | As a beginner player, I want to spot the "beginners welcome" meetups and games, so that I dare to come without knowing the rules. | P1 | 4 | S | 4 |
| E4-S10 | E4 Meetups | As a player, I want to invite a registered player or a person by email to my meetup, so that I complete my table. | P1 | 4 | M | 4 |
| E5-S1 | E5 Reviews and ratings | As a player, I want to rate and comment on a game or a venue after taking part in a game, so that I help others choose. | P1 | 4 | M | 4 |
| E5-S2 | E5 Reviews and ratings | As a player, I want to read the reviews on a game's or venue's page, so that I can judge them before joining a meetup. | P1 | 4 | S | 4 |
| E5-S3 | E5 Reviews and ratings | As a player, I want to rate the other participants of a meetup I took part in, so that I help others choose whom to invite. | P1 | 4 | M | 4 |
| E7-S1 | E7 Notifications | As a player, I want to be warned when I join or leave a meetup, or when it is cancelled, so that I miss nothing. | P0 | 4 | M | 4 |
| E7-S2 | E7 Notifications | As a player, I want a reminder before a meetup, so that I do not forget it. | P0 | 4 | M | 4 |
| E8-S2 | E8 Installable web app | As a player, I want to install the site on my phone and receive in-app and web notifications, so that I can access the platform on the move without downloading an app. | P1 | 4 | L | 4 |
| E9-S2 | E9 Professional area | As a venue manager, I want to manage my venue's page (hours, general information, photos), so that players know what my venue offers. | P1 | 4 | M | 5 |
| E9-S3 | E9 Professional area | As a venue manager, I want to list the games available at my venue, so that players know what they can play. | P1 | 4 | M | 5 |
| E9-S4 | E9 Professional area | As a venue manager, I want to publish events (game evenings, quizzes, promotions), so that I reach a qualified audience. | P1 | 4 | M | 5 |
| E9-S5 | E9 Professional area | As a venue manager, I want to publish posts on my venue's page, so that players follow what happens there. | P1 | 4 | M | 5 |
| E9-S6 | E9 Professional area | As a venue manager, I want to see the reviews left on my venue, so that I know what players think. | P1 | 4 | S | 5 |
| E9-S7 | E9 Professional area | As a venue manager, I want to see the meetups organised at my venue, so that I can run my game evenings. | P1 | 4 | S | 5 |
| E9-S9 | E9 Professional area | As a venue manager, I want to schedule a recurring evening (for example every Thursday), so that each occurrence is a meetup that players can join. | P1 | 4 | L | 5 |
| E9-S10 | E9 Professional area | As a venue manager, I want to manage several venues from the same account, so that I present all my venues. | P1 | 4 | M | 6 |
| E11-S1 | E11 Content and news | As an administrator, I want to publish news and blog articles with text, photos, videos and infographics, so that the blog attracts players. | P1 | 4 | M | 7 |
| E11-S2 | E11 Content and news | As a visitor, I want to read the blog without signing up, so that I discover Ludmigo. | P1 | 4 | S | 7 |
| E11-S3 | E11 Content and news | As an administrator, I want to manage the editorial pages (about, practical information), so that the team can update them without a developer. | P1 | 4 | M | 7 |
| E13-S1 | E13 Group coordination and meetup messaging | As a validated participant, I want a group conversation for each meetup, so that I can coordinate with the other players. | P0 | 4 | L | 7 |
| E13-S2 | E13 Group coordination and meetup messaging | As a player, I want to be warned when someone writes in my meetup's conversation, so that I do not miss a change. | P0 | 4 | M | 7 |
| E13-S3 | E13 Group coordination and meetup messaging | As a validated participant, I want a link to the meetup's external group (WhatsApp, Discord) and a calendar export, so that I can coordinate and not forget the date. | P1 | 4 | M | 7 |
| E13-S4 | E13 Group coordination and meetup messaging | As an organiser, I want to talk with my meetup's venue in a private channel, so that I settle the details with the venue. | P0 | 4 | L | 8 |
| E14-S1 | E14 Contact form | As a visitor, I want to contact Ludmigo through a form where I choose a subject, and see a confirmation page, so that I know my request was sent. | P1 | 4 | S | 8 |
| E15-S3 | E15 Back office and administration | As an administrator, I want to moderate reviews and profiles, so that the platform stays safe. Policy: publication without prior validation, "Report" button on every review, profile and meetup, handled within 48 h by the administrator (hide, delete, suspend an account). | P0 | 4 | L | 8 |
| E15-S4 | E15 Back office and administration | As an administrator, I want to enter and edit the game catalogue, venues and recurring evenings from a minimal admin tool, so that the platform can launch without waiting for the full back office. | P0 | 4 | L | 8 |

## Step 5: quality

| ID | Epic | Story | Priority | Original step | Size | Batch |
| --- | --- | --- | --- | --- | --- | --- |
| E10-S1 | E10 Platform quality | As a user, I want clear error messages in French, with no technical detail, so that I know what to do. | P0 | 5 | S | 6 |
| E10-S2 | E10 Platform quality | As a user, I want to use the main flows with a keyboard and a screen reader, so that the platform is accessible. | P0 | 5 | L | 6 |
| E10-S3 | E10 Platform quality | As a mobile user, I want to see cached data and an offline network banner, so that I understand the state of the application. | P1 | 5 | M | 6 |
| E10-S5 | E10 Platform quality | As a user, I want the platform to adapt from 360×640 to 1920×1080 pixels, so that I can use it on my phone as well as my computer. | P0 | 5 | M | 6 |
| E10-S6 | E10 Platform quality | As a user, I want sufficient contrast, a clear heading hierarchy, explicit link labels and the `role`, `alt` and `title` attributes, so that the platform is accessible to people with disabilities. | P0 | 5 | M | 6 |
| E10-S8 | E10 Platform quality | As a user, I want the platform to work in the last two versions of Chrome, Firefox, Safari and Edge, so that I can use it. | P0 | 5 | S | 7 |
| E15-S2 | E15 Back office and administration | As an administrator, I want a log of every administration action and every deletion, with the author and the date, so that I can trace what happened. | P1 | 5 | M | 8 |
| E16-S1 | E16 Analytics and SEO | As the platform owner, I want Matomo or Plausible and Search Console configured, with events on form submit buttons (sign-up, joining a meetup), so that I measure traffic and conversions. | P1 | 5 | S | 8 |
| E16-S2 | E16 Analytics and SEO | As the platform owner, I want a sitemap, meta tags and SEO markup, so that pages are found by search engines. | P1 | 5 | M | 9 |

## Decisions to take: P2 stories added from the benchmark

| ID | Epic | Story | Priority | Original step | Size | Batch |
| --- | --- | --- | --- | --- | --- | --- |
| E3-S6 | E3 Venues and exploration map | As a player, I want to see on the map the players who chose to be visible, so that I can find players near me. Visibility must be checked against GDPR before going live. | P2 | — | M | to decide |
| E3-S7 | E3 Venues and exploration map | As a logged-in player, I want to propose a venue or an event, so that I can complete the map. The suggestion is validated by the team before publication. | P2 | — | L | to decide |
| E3-S8 | E3 Venues and exploration map | As a player, I want to report an error on a venue's page, so that the page stays accurate. | P2 | — | M | to decide |
| E3-S9 | E3 Venues and exploration map | As a player, I want to filter events by date (today, 7 days, this month, all upcoming), so that I find an evening that suits me. | P2 | — | M | to decide |
| E9-S11 | E9 Professional area | As a venue manager, I want to claim an existing venue's page, so that I can manage it. This complements the team attaching it to an account after SIRET validation. | P2 | — | L | to decide |

## Out of scope

| ID | Epic | Story | Priority | Original step | Size | Batch |
| --- | --- | --- | --- | --- | --- | --- |
| E2-S4 | E2 Game catalogue | As a player, I want to read an explanation of the rules on a game's page, so that I can learn a game without buying it. | Out of scope | - | — | — |
| E6-S1 | E6 Personal collection | As a player, I want to mark games as owned or wanted, so that I organise my games. | Out of scope | 4 | — | — |
| E6-S2 | E6 Personal collection | As a player, I want to see the games owned by the people in my meetups, so that I can suggest a game. | Out of scope | 4 | — | — |
| E7-S3 | E7 Notifications | As a player, I want to be warned of new meetups near me, so that I can join them quickly. | Out of scope | - | — | — |
| E8-S1 | E8 Installable web app | As a player, I want the main flows (find and join a meetup, profile) on iOS and Android (native app), so that I can access the platform on the move. | Out of scope | - | — | — |
| E9-S8 | E9 Professional area | As a venue manager, I want to see statistics on my venue's visibility, so that I can measure the effect of my presence on the platform. | Out of scope | - | — | — |
| E12-S1 | E12 Gamification | As a player, I want weekly tasks (organise a meetup, write an article, review a venue) that earn points, so that I stay active on the platform. | Out of scope | 4 | — | — |
| E12-S2 | E12 Gamification | As a player, I want to see my points and my progress, so that I know what I can earn. | Out of scope | 4 | — | — |
| E12-S3 | E12 Gamification | As a player, I want to earn rewards offered by partners (a discount at a venue, a voucher, a free game), so that my activity brings me benefits (funding to be defined). | Out of scope | 4 | — | — |
| E14-S2 | E14 Contact form | As a visitor, I want a full form with fields adapted to the subject, so that my request reaches the right person. | Out of scope | - | — | — |
| E17-S1 | E17 Evolutions | As a venue manager, I want to subscribe to a professional plan with online payment, with an annual option, so that I unlock more features. | P2 | - | — | — |
| E17-S2 | E17 Evolutions | As a player, I want to buy a gift card for games from a partner board game shop, so that I can give a game or choose one myself. | P2 | - | — | — |
| E17-S3 | E17 Evolutions | As the platform owner, I want to adapt subscription prices to each venue's capacity and city, so that the offer fits each venue. | P2 | - | — | — |
| E17-S4 | E17 Evolutions | As the platform owner, I want partnerships with independent publishers and a dropshipping offer, so that I generate new revenue. | P2 | - | — | — |
