# Epics et user stories

**En bref** : 17 epics, environ 80 stories. Chaque story a un identifiant `E<epic>-S<story>`, à utiliser dans les commits et les pull requests. Exemple : `feat(api): E4-S2 rejoindre une rencontre`. Les stories P0 vont au lancement, les P1 juste après, les P2 plus tard.

**Lire** : chaque epic commence par une ligne « En bref ». Les stories en tableau gardent : l'identifiant, la story, l'étape du plan et la priorité.

## E1 : Compte et profil (P0)

**En bref** : inscription, profil, RGPD et onboarding.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E1-S1 | En tant que visiteur, je veux m'inscrire, me connecter et réinitialiser mon mot de passe, afin d'accéder à mon compte. | 2 | P0 |
| E1-S2 | En tant que visiteur, je veux choisir de recevoir ou non la newsletter à l'inscription, et recevoir un email de bienvenue, afin de savoir à quoi j'ai consenti. | 4 | P1 |
| E1-S3 | En tant que joueur, je veux gérer mon profil (pseudo, ville) et mes paramètres, afin que les autres joueurs sachent qui je suis. | 4 | P0 |
| E1-S4 | En tant que joueur, je veux exporter ou supprimer mon compte, afin de garder le contrôle de mes données personnelles (RGPD). | 4 | P0 |
| E1-S5 | En tant que nouveau joueur, je veux un onboarding court après mon inscription (présentation, jeux préférés, localisation), que je peux passer étape par étape, afin de démarrer sans effort. | 4 | P0 |

## E2 : Catalogue de jeux (P0)

**En bref** : parcourir, filtrer, voir un jeu, favoris. Les règles et l'achat viendront plus tard.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E2-S1 | En tant que joueur débutant, je veux parcourir des jeux adaptés aux débutants, afin de choisir un jeu à découvrir sans connaître les règles à l'avance. | 3 | P0 |
| E2-S2 | En tant que joueur, je veux filtrer les jeux par catégorie, nombre de joueurs, durée et niveau, afin de trouver un jeu adapté au groupe. | 3 | P0 |
| E2-S3 | En tant que joueur, je veux voir la page d'un jeu avec sa description, afin de décider de rejoindre une rencontre autour de ce jeu. | 3 | P0 |
| E2-S4 | En tant que joueur, je veux lire une explication des règles sur la page d'un jeu, afin d'apprendre un jeu sans l'acheter. | - | Hors périmètre |
| E2-S5 | En tant que joueur, je veux un lien depuis la page d'un jeu vers la fiche produit de la boutique, afin d'acheter le jeu après l'avoir découvert. | 4 | P1 |
| E2-S6 | En tant que joueur, je veux choisir et gérer mes jeux favoris (10 au maximum) depuis mon profil, afin de retrouver les jeux que j'aime. | 4 | P0 |

## E3 : Lieux et carte d'exploration (P0)

**En bref** : carte des lieux et rencontres, filtres, page de lieu. Visibilité des joueurs, suggestions et filtres de date en P2.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E3-S1 | En tant que joueur, je veux voir les lieux de jeu et les rencontres sur une carte interactive, afin de savoir où jouer près de chez moi. | 3 | P0 |
| E3-S2 | En tant que joueur, je veux que chaque rencontre soit rattachée à un lieu public affiché sur la carte, afin qu'aucune adresse privée ne soit exposée. | 3 | P0 |
| E3-S3 | En tant que joueur, je veux filtrer la carte par catégorie (bar à jeux, ludothèque, association, boutique, bar ou café) et par ville, afin de voir les lieux qui m'intéressent. | 3 | P0 |
| E3-S4 | En tant que joueur, je veux chercher sur la carte par mots-clés, afin de trouver rapidement un lieu ou un jeu. | 4 | P1 |
| E3-S5 | En tant que joueur, je veux voir la page d'un lieu avec son adresse, ses horaires, ses jeux, ses événements et ses photos, afin de préparer ma venue. | 3 | P0 |
| E3-S6 | En tant que joueur, je veux voir sur la carte les joueurs qui ont choisi de se rendre visibles, afin de trouver des joueurs près de chez moi. La visibilité doit être validée au regard du RGPD avant mise en ligne. | — | P2 |
| E3-S7 | En tant que joueur connecté, je veux proposer un lieu ou un évènement, afin de compléter la carte. La proposition est validée par l'équipe avant publication. | — | P2 |
| E3-S8 | En tant que joueur, je veux signaler une erreur sur la fiche d'un lieu, afin que la fiche reste exacte. | — | P2 |
| E3-S9 | En tant que joueur, je veux filtrer les évènements par date (aujourd'hui, 7 jours, ce mois-ci, tout à venir), afin de trouver une soirée qui me convient. | — | P2 |

**Critères d'acceptation** (stories P2, à valider) :

- **E3-S6** : étant donné un joueur qui n'a pas choisi d'être visible, quand la carte des joueurs s'affiche, alors il n'apparaît ni sur la carte ni dans la liste.
- **E3-S6** : étant donné un joueur visible, quand un autre visiteur consulte la carte, alors seuls son pseudonyme et sa ville sont affichés, jamais son nom ni son adresse.
- **E3-S7** : étant donné un visiteur non connecté, quand il clique sur « Suggérer un lieu », alors il est redirigé vers la connexion et revient sur la carte.
- **E3-S7** : étant donné une proposition de lieu ou d'évènement, quand l'équipe ne l'a pas validée, alors elle n'apparaît pas sur la carte.
- **E3-S8** : étant donné une fiche de lieu, quand un joueur clique sur « Suggérer une correction », alors la correction est transmise à l'équipe et la fiche ne change qu'après validation.
- **E3-S9** : étant donné la liste des évènements, quand un joueur choisit « 7 jours », alors seuls les évènements des sept prochains jours sont affichés, selon le fuseau horaire du lieu.
- **E3-S9** : étant donné un évènement récurrent, quand le filtre « ce mois-ci » est choisi, alors chaque occurrence du mois apparaît séparément.

## E4 : Rencontres (P0)

**En bref** : le cœur du P0. Trouver, rejoindre, quitter, créer, valider, annuler une rencontre.

C'est le parcours central du P0 : « trouver et rejoindre une rencontre » (étape 3 du plan d'implémentation).

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E4-S1 | En tant que joueur, je veux chercher une rencontre près de chez moi, afin de rejoindre une table ce soir. | 3 | P0 |
| E4-S2 | En tant que joueur, je veux rejoindre une rencontre ouverte et non complète, afin de jouer avec d'autres. | 3 | P0 |
| E4-S3 | En tant que visiteur, je veux être redirigé vers la connexion depuis le bouton « Rejoindre » et revenir sur la rencontre, afin de ne pas perdre ma place. | 3 | P0 |
| E4-S4 | En tant que joueur, je veux quitter une rencontre que j'ai rejointe, afin de libérer ma place pour quelqu'un d'autre. | 3 | P0 |
| E4-S5 | En tant qu'organisateur, je veux créer une rencontre avec un jeu, un lieu, une date et un nombre de places, afin de réunir des joueurs. | 3 | P0 |
| E4-S6 | En tant qu'organisateur, je veux accepter ou refuser les joueurs qui demandent à rejoindre, ou les laisser rejoindre automatiquement, afin de choisir qui vient. | 3 | P0 |
| E4-S7 | En tant qu'organisateur, je veux proposer un jeu absent du catalogue, afin que ma rencontre puisse l'utiliser. | 4 | P1 |
| E4-S8 | En tant qu'organisateur, je veux annuler une rencontre, afin que les participants soient prévenus. | 3 | P0 |
| E4-S9 | En tant que joueur débutant, je veux repérer les rencontres et les jeux « débutants bienvenus », afin d'oser venir sans connaître les règles. | 4 | P1 |
| E4-S10 | En tant que joueur, je veux inviter un joueur inscrit ou une personne par email à ma rencontre, afin de compléter ma table. | 4 | P1 |

**Critères d'acceptation** (issus du PRD) :

- **E4-S2** : étant donné un utilisateur connecté sur une rencontre ouverte et non complète, quand il clique sur « Rejoindre », alors il apparaît dans la liste des participants et le nombre de places disponibles baisse de un.
- **E4-S2** : étant donné une rencontre complète, quand un utilisateur tente de la rejoindre, alors le bouton est désactivé et un message indique « Complet ».
- **E4-S3** : étant donné un visiteur non connecté, quand il clique sur « Rejoindre », alors il est redirigé vers la connexion et revient sur la rencontre.
- **E4-S1** : étant donné une recherche sans résultat, quand la liste s'affiche, alors un message propose d'élargir le rayon ou la date.
- **E4-S6** : étant donné une rencontre en validation manuelle, quand un joueur demande à rejoindre, alors la place n'est prise qu'à partir du moment où l'organisateur accepte.
- **E4-S5** : tout joueur inscrit peut créer une rencontre (décision prise dans le PRD).

## E5 : Avis et notes (P1)

**En bref** : noter un jeu, un lieu, un joueur. Seulement après une participation acceptée.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E5-S1 | En tant que joueur, je veux noter et commenter un jeu ou un lieu après avoir participé à une partie, afin d'aider les autres à choisir. | 4 | P1 |
| E5-S2 | En tant que joueur, je veux lire les avis sur la page d'un jeu ou d'un lieu, afin de les juger avant de rejoindre une rencontre. | 4 | P1 |
| E5-S3 | En tant que joueur, je veux noter les autres participants d'une rencontre à laquelle j'ai pris part, afin d'aider à choisir qui inviter. | 4 | P1 |

## E6 : Collection personnelle (hors périmètre)

**En bref** : hors périmètre. Gardé en réserve.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E6-S1 | En tant que joueur, je veux marquer des jeux comme possédés ou souhaités, afin d'organiser mes jeux. | 4 | Hors périmètre |
| E6-S2 | En tant que joueur, je veux voir les jeux possédés par les personnes de mes rencontres, afin de proposer un jeu. | 4 | Hors périmètre |

## E7 : Notifications (P0, puis hors périmètre)

**En bref** : emails de rencontre et rappel 24 h avant, en P0. Les alertes de proximité sont hors périmètre.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E7-S1 | En tant que joueur, je veux être prévenu quand je rejoins ou quitte une rencontre, ou quand elle est annulée, afin de ne rien manquer. | 4 | P0 |
| E7-S2 | En tant que joueur, je veux un rappel avant une rencontre, afin de ne pas l'oublier. | 4 | P0 |
| E7-S3 | En tant que joueur, je veux être prévenu des nouvelles rencontres près de chez moi, afin de les rejoindre vite. | - | Hors périmètre |

## E8 : Application web installable (P1) et application native (hors périmètre)

**En bref** : le web sort d'abord, avec une PWA. L'application native attendra.

Décision : le web sort en premier avec une PWA ; l'application native est hors périmètre.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E8-S1 | En tant que joueur, je veux les parcours principaux (trouver et rejoindre une rencontre, profil) sur iOS et Android (application native), afin d'accéder à la plateforme en mobilité. | - | Hors périmètre |
| E8-S2 | En tant que joueur, je veux installer le site sur mon téléphone et recevoir des notifications dans l'application et sur le web, afin d'accéder à la plateforme en mobilité sans télécharger d'application. | 4 | P1 |

## E9 : Espace professionnel (P1)

**En bref** : un lieu se crée gratuitement, gère sa fiche, ses jeux, ses événements, ses soirées. Quatre publications par mois ; événements illimités. Les abonnements viennent en E17.

L'inscription professionnelle est gratuite et fait partie de l'espace professionnel (P1). Le profil de lieu minimal (E9-S1 à E9-S4) et l'espace professionnel complet (publications, avis et rencontres du lieu : E9-S5 à E9-S7) sont en P1. Un lieu publie quatre publications par mois au maximum ; les événements restent illimités. Les abonnements sont une évolution (voir E17).

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E9-S1 | En tant que responsable de lieu, je veux créer un compte professionnel gratuit pour mon lieu, afin de le publier sur la plateforme. | 2, 4 | P1 |
| E9-S2 | En tant que responsable de lieu, je veux gérer la fiche de mon lieu (horaires, informations générales, photos), afin que les joueurs sachent ce que propose mon lieu. | 4 | P1 |
| E9-S3 | En tant que responsable de lieu, je veux lister les jeux disponibles chez moi, afin que les joueurs sachent à quoi ils peuvent jouer. | 4 | P1 |
| E9-S4 | En tant que responsable de lieu, je veux publier des événements (soirées jeux, quiz, promotions), afin de toucher une audience qualifiée. | 4 | P1 |
| E9-S5 | En tant que responsable de lieu, je veux publier des publications sur la fiche de mon lieu, afin que les joueurs suivent ce qui s'y passe. | 4 | P1 |
| E9-S6 | En tant que responsable de lieu, je veux voir les avis laissés sur mon lieu, afin de savoir ce que pensent les joueurs. | 4 | P1 |
| E9-S7 | En tant que responsable de lieu, je veux voir les rencontres organisées chez moi, afin de piloter mes soirées de jeu. | 4 | P1 |
| E9-S8 | En tant que responsable de lieu, je veux voir des statistiques sur la visibilité de mon lieu, afin de mesurer l'effet de ma présence sur la plateforme. | - | Hors périmètre |
| E9-S9 | En tant que responsable de lieu, je veux programmer une soirée récurrente (par exemple chaque jeudi), afin que chaque occurrence soit une rencontre que les joueurs peuvent rejoindre. | 4 | P1 |
| E9-S10 | En tant que responsable de lieu, je veux gérer plusieurs établissements depuis le même compte, afin de présenter tous mes lieux. | 4 | P1 |
| E9-S11 | En tant que responsable de lieu, je veux revendiquer la fiche d'un lieu existant, afin de la gérer. Cela complète le rattachement par l'équipe après validation du SIRET. | — | P2 |

**Critères d'acceptation** (story P2, à valider) :

- **E9-S11** : étant donné une fiche de lieu déjà rattachée à un compte, quand un autre compte demande à la revendiquer, alors la demande est refusée et la fiche ne change pas.
- **E9-S11** : étant donné une fiche créée par l'équipe sans compte, quand un responsable la revendique et que son SIRET est validé, alors la fiche lui est rattachée et il peut la gérer.
- **E9-S11** : étant donné une demande de revendication en attente, quand elle n'est pas traitée dans le délai fixé par l'équipe, alors elle expire et la fiche reste sans propriétaire.

## E10 : Qualité de la plateforme (transversal)

**En bref** : erreurs claires, accessibilité, responsive, sécurité, hébergement en France. Ces stories conditionnent la fin de chaque étape.

Ces stories ne sont pas des fonctionnalités visibles, mais elles font partie des critères de fin de chaque étape.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E10-S1 | En tant qu'utilisateur, je veux des messages d'erreur clairs en français, sans détail technique, afin de savoir quoi faire. | 5 | P0 |
| E10-S2 | En tant qu'utilisateur, je veux pouvoir utiliser les parcours principaux au clavier et avec un lecteur d'écran, afin que la plateforme soit accessible. | 5 | P0 |
| E10-S3 | En tant qu'utilisateur mobile, je veux voir les données en cache et une bannière réseau hors ligne, afin de comprendre l'état de l'application. | 5 | P1 |
| E10-S4 | En tant que propriétaire de la plateforme, je veux que l'API vérifie la propriété de chaque ressource en écriture et limite les tentatives de connexion, afin de protéger les comptes et les données. | 2, 5 | P0 |
| E10-S5 | En tant qu'utilisateur, je veux que la plateforme s'adapte de 360×640 à 1920×1080 pixels, afin de l'utiliser sur mon téléphone comme sur mon ordinateur. | 5 | P0 |
| E10-S6 | En tant qu'utilisateur, je veux un contraste suffisant, une hiérarchie de titres claire, des intitulés de liens explicites et les attributs `role`, `alt` et `title`, afin que la plateforme soit accessible aux personnes en situation de handicap. | 5 | P0 |
| E10-S7 | En tant qu'utilisateur, je veux que mes données personnelles soient hébergées en France, afin qu'elles soient protégées. | 1 | P0 |
| E10-S8 | En tant qu'utilisateur, je veux que la plateforme fonctionne dans les deux dernières versions de Chrome, Firefox, Safari et Edge, afin de pouvoir l'utiliser. | 5 | P0 |

## E11 : Contenus et actualités (P1)

**En bref** : blog et pages éditoriales, gérés par l'équipe sans développeur.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E11-S1 | En tant qu'administrateur, je veux publier des actualités et des articles de blog avec texte, photos, vidéos et infographies, afin que le blog attire des joueurs. | 4 | P1 |
| E11-S2 | En tant que visiteur, je veux lire le blog sans m'inscrire, afin de découvrir Ludmigo. | 4 | P1 |
| E11-S3 | En tant qu'administrateur, je veux gérer les pages éditoriales (à propos, informations pratiques), afin que l'équipe puisse les mettre à jour sans développeur. | 4 | P1 |

## E12 : Gamification (hors périmètre)

**En bref** : points, tâches et récompenses. Hors périmètre.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E12-S1 | En tant que joueur, je veux des tâches hebdomadaires (organiser une rencontre, écrire un article, donner un avis sur un lieu) qui rapportent des points, afin de rester actif sur la plateforme. | 4 | Hors périmètre |
| E12-S2 | En tant que joueur, je veux voir mes points et ma progression, afin de savoir ce que je peux gagner. | 4 | Hors périmètre |
| E12-S3 | En tant que joueur, je veux gagner des récompenses offertes par les partenaires (réduction dans un lieu, bon d'achat, jeu offert), afin que mon activité me rapporte des avantages (financement à définir). | 4 | Hors périmètre |

## E13 : Coordination du groupe et messagerie de la rencontre (P0, puis P1)

**En bref** : conversation de groupe par rencontre, messagerie avec le lieu, et liens externes en P1.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E13-S1 | En tant que participant validé, je veux une conversation de groupe pour chaque rencontre, afin de me coordonner avec les autres joueurs. | 4 | P0 |
| E13-S2 | En tant que joueur, je veux être prévenu quand quelqu'un écrit dans la conversation de ma rencontre, afin de ne pas manquer un changement. | 4 | P0 |
| E13-S3 | En tant que participant validé, je veux un lien vers le groupe externe de la rencontre (WhatsApp, Discord) et un export calendrier, afin de me coordonner et de ne pas oublier la date. | 4 | P1 |
| E13-S4 | En tant qu'organisateur, je veux échanger avec le lieu de ma rencontre dans un canal privé, afin de régler les détails avec le lieu. | 4 | P0 |

## E14 : Formulaire de contact (P1)

**En bref** : un formulaire simple avec choix du sujet. Le formulaire complet est hors périmètre.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E14-S1 | En tant que visiteur, je veux contacter Ludmigo par un formulaire où je choisis un sujet, et voir une page de confirmation, afin de savoir que ma demande est envoyée. | 4 | P1 |
| E14-S2 | En tant que visiteur, je veux un formulaire complet avec des champs adaptés au sujet, afin que ma demande arrive à la bonne personne. | - | Hors périmètre |

## E15 : Back office et administration (P0, puis P1)

**En bref** : outil minimal pour saisir le catalogue, les lieux et les soirées ; modération sous 48 h ; comptes et journal en P1.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E15-S1 | En tant qu'administrateur, je veux des comptes avec des droits différents, afin que chaque membre de l'équipe ne fasse que ce dont il a besoin. | 2 | P1 |
| E15-S2 | En tant qu'administrateur, je veux un journal de chaque action de l'administration et de chaque suppression, avec l'auteur et la date, afin de retracer ce qui s'est passé. | 5 | P1 |
| E15-S3 | En tant qu'administrateur, je veux modérer les avis et les profils, afin que la plateforme reste sûre. Politique : publication sans validation préalable, bouton « Signaler » sur chaque avis, profil et rencontre, traitement sous 48 h par l'administrateur (masquer, supprimer, suspendre un compte). | 4 | P0 |
| E15-S4 | En tant qu'administrateur, je veux saisir et modifier le catalogue de jeux, les lieux et les soirées récurrentes depuis un outil d'administration minimal, afin de lancer la plateforme sans attendre le back office complet. | 4 | P0 |

## E16 : Analyse d'audience et SEO (P1)

**En bref** : mesure sans consentement, sitemap et balises meta.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E16-S1 | En tant que propriétaire de la plateforme, je veux Matomo ou Plausible et Search Console configurés, avec des événements sur les boutons de validation des formulaires (inscription, participation à une rencontre), afin de mesurer le trafic et les conversions. | 5 | P1 |
| E16-S2 | En tant que propriétaire de la plateforme, je veux un sitemap, des balises meta et un balisage SEO, afin que les pages soient trouvées par les moteurs de recherche. | 5 | P1 |

## E17 : Évolutions (P2)

**En bref** : abonnements pros, chèque cadeau, tarification, partenariats. Prévu, pas planifié. Prix non fixés.

Ces stories sont prévues mais ne font pas partie du lancement. Elles n'ont pas encore d'étape d'implémentation, et les prix des abonnements ne sont pas fixés.

| ID | Story | Étape | Priorité |
| --- | --- | --- | --- |
| E17-S1 | En tant que responsable de lieu, je veux souscrire à une formule professionnelle avec paiement en ligne, avec une option annuelle, afin de débloquer davantage de fonctionnalités. | - | P2 |
| E17-S2 | En tant que joueur, je veux acheter un chèque cadeau pour des jeux d'une boutique de jeux de société partenaire, afin d'offrir un jeu ou d'en choisir un moi-même. | - | P2 |
| E17-S3 | En tant que propriétaire de la plateforme, je veux adapter le prix des abonnements à la capacité d'accueil et à la ville de chaque lieu, afin que l'offre corresponde à chaque lieu. | - | P2 |
| E17-S4 | En tant que propriétaire de la plateforme, je veux des partenariats avec des éditeurs indépendants et une offre de dropshipping, afin de générer de nouveaux revenus. | - | P2 |

## Couverture du PRD

| Fonctionnalité du PRD | Epic |
| --- | --- |
| Compte utilisateur | E1 |
| Catalogue de jeux | E2 |
| Carte d'exploration et lieux de jeu | E3 |
| Rencontres | E4 |
| Avis et notes | E5 |
| Collection personnelle | E6 |
| Notifications | E7 |
| Application web installable et application native | E8 |
| Compte professionnel et tableau de bord | E9 |
| Qualité de la plateforme | E10 |
| Actualités, blog et pages éditoriales | E11 |
| Gamification | E12 |
| Coordination du groupe et messagerie | E13 |
| Formulaire de contact | E14 |
| Back office | E15 |
| Analyse d'audience et SEO | E16 |
| Évolutions (abonnements, chèque cadeau) | E17 |

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Epics and user stories

**In short**: 17 epics, about 80 stories. Each story has an identifier `E<epic>-S<story>`, to use in commits and pull requests. Example: `feat(api): E4-S2 join a meetup`. P0 stories go to launch, P1 right after, P2 later.

**How to read**: each epic opens with an "In short" line. The story tables keep: the identifier, the story, the plan step and the priority.

## E1: Account and profile (P0)

**In short**: sign-up, profile, GDPR and onboarding.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E1-S1 | As a visitor, I want to sign up, sign in and reset my password, so that I can access my account. | 2 | P0 |
| E1-S2 | As a visitor, I want to choose whether to receive the newsletter at sign-up, and receive a welcome email, so that I know what I consented to. | 4 | P1 |
| E1-S3 | As a player, I want to manage my profile (nickname, city) and my settings, so that other players know who I am. | 4 | P0 |
| E1-S4 | As a player, I want to export or delete my account, so that I keep control of my personal data (GDPR). | 4 | P0 |
| E1-S5 | As a new player, I want a short onboarding after sign-up (welcome, favourite games, location) that I can skip step by step, so that I get started with no effort. | 4 | P0 |

## E2: Game catalogue (P0)

**In short**: browse, filter, view a game, favourites. Rules and purchase come later.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E2-S1 | As a beginner player, I want to browse beginner-friendly games, so that I can pick a game to discover without knowing the rules in advance. | 3 | P0 |
| E2-S2 | As a player, I want to filter games by category, number of players, duration and level, so that I find a game that fits the group. | 3 | P0 |
| E2-S3 | As a player, I want to see a game's page with its description, so that I can decide to join a meetup around that game. | 3 | P0 |
| E2-S4 | As a player, I want to read an explanation of the rules on a game's page, so that I can learn a game without buying it. | - | Out of scope |
| E2-S5 | As a player, I want a link from a game's page to the shop's product page, so that I can buy the game after discovering it. | 4 | P1 |
| E2-S6 | As a player, I want to choose and manage my favourite games (10 at most) from my profile, so that I find the games I like. | 4 | P0 |

## E3: Venues and exploration map (P0)

**In short**: map of venues and meetups, filters, venue page. Player visibility, suggestions and date filters are P2.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E3-S1 | As a player, I want to see game venues and meetups on an interactive map, so that I know where to play near me. | 3 | P0 |
| E3-S2 | As a player, I want every meetup to be attached to a public venue shown on the map, so that no private address is exposed. | 3 | P0 |
| E3-S3 | As a player, I want to filter the map by category (game bar, game library, association, shop, bar or café) and by city, so that I see the venues that interest me. | 3 | P0 |
| E3-S4 | As a player, I want to search the map by keyword, so that I quickly find a venue or a game. | 4 | P1 |
| E3-S5 | As a player, I want to see a venue's page with its address, hours, games, events and photos, so that I can prepare my visit. | 3 | P0 |
| E3-S6 | As a player, I want to see on the map the players who chose to be visible, so that I can find players near me. Visibility must be checked against GDPR before going live. | — | P2 |
| E3-S7 | As a logged-in player, I want to propose a venue or an event, so that I can complete the map. The suggestion is validated by the team before publication. | — | P2 |
| E3-S8 | As a player, I want to report an error on a venue's page, so that the page stays accurate. | — | P2 |
| E3-S9 | As a player, I want to filter events by date (today, 7 days, this month, all upcoming), so that I find an evening that suits me. | — | P2 |

**Acceptance criteria** (P2 stories, to validate):

- **E3-S6**: given a player who has not chosen to be visible, when the player map is displayed, then the player appears neither on the map nor in the list.
- **E3-S6**: given a visible player, when another visitor views the map, then only the pseudonym and city are shown, never the name or the address.
- **E3-S7**: given a logged-out visitor, when they click "Suggest a venue", then they are redirected to sign-in and return to the map.
- **E3-S7**: given a venue or event suggestion, when the team has not validated it, then it does not appear on the map.
- **E3-S8**: given a venue page, when a player clicks "Suggest a correction", then the correction is sent to the team and the page changes only after validation.
- **E3-S9**: given the event list, when a player chooses "7 days", then only events in the next seven days are shown, according to the venue's time zone.
- **E3-S9**: given a recurring event, when the "this month" filter is chosen, then each occurrence of the month appears separately.

## E4: Meetups (P0)

**In short**: the core of P0. Find, join, leave, create, validate, cancel a meetup.

This is the core flow of P0: "find and join a meetup" (step 3 of the implementation plan).

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E4-S1 | As a player, I want to search for a meetup near me, so that I can join a table tonight. | 3 | P0 |
| E4-S2 | As a player, I want to join an open meetup that is not full, so that I can play with others. | 3 | P0 |
| E4-S3 | As a visitor, I want to be redirected to sign-in from the "Join" button and return to the meetup, so that I do not lose my seat. | 3 | P0 |
| E4-S4 | As a player, I want to leave a meetup I joined, so that I free my seat for someone else. | 3 | P0 |
| E4-S5 | As an organiser, I want to create a meetup with a game, a venue, a date and a number of seats, so that I can gather players. | 3 | P0 |
| E4-S6 | As an organiser, I want to accept or refuse the players who ask to join, or let them join automatically, so that I choose who comes. | 3 | P0 |
| E4-S7 | As an organiser, I want to suggest a game that is not in the catalogue, so that my meetup can use it. | 4 | P1 |
| E4-S8 | As an organiser, I want to cancel a meetup, so that participants are warned. | 3 | P0 |
| E4-S9 | As a beginner player, I want to spot the "beginners welcome" meetups and games, so that I dare to come without knowing the rules. | 4 | P1 |
| E4-S10 | As a player, I want to invite a registered player or a person by email to my meetup, so that I complete my table. | 4 | P1 |

**Acceptance criteria** (from the PRD):

- **E4-S2**: given a signed-in user on an open meetup that is not full, when they click "Join", then they appear in the participant list and the available seats drop by one.
- **E4-S2**: given a full meetup, when a user tries to join it, then the button is disabled and a message says "Full".
- **E4-S3**: given a visitor who is not signed in, when they click "Join", then they are redirected to sign-in and return to the meetup.
- **E4-S1**: given a search with no result, when the list is displayed, then a message suggests widening the radius or the date.
- **E4-S6**: given a meetup in manual validation, when a player asks to join, then the seat is taken only once the organiser accepts.
- **E4-S5**: any registered player can create a meetup (decision made in the PRD).

## E5: Reviews and ratings (P1)

**In short**: rate a game, a venue, a player. Only after an accepted participation.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E5-S1 | As a player, I want to rate and comment on a game or a venue after taking part in a game, so that I help others choose. | 4 | P1 |
| E5-S2 | As a player, I want to read the reviews on a game's or venue's page, so that I can judge them before joining a meetup. | 4 | P1 |
| E5-S3 | As a player, I want to rate the other participants of a meetup I took part in, so that I help others choose whom to invite. | 4 | P1 |

## E6: Personal collection (out of scope)

**In short**: out of scope. Kept in reserve.

This epic is out of scope and kept in reserve.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E6-S1 | As a player, I want to mark games as owned or wanted, so that I organise my games. | 4 | Out of scope |
| E6-S2 | As a player, I want to see the games owned by the people in my meetups, so that I can suggest a game. | 4 | Out of scope |

## E7: Notifications (P0, then out of scope)

**In short**: meetup emails and a 24 h reminder in P0. Nearby alerts are out of scope.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E7-S1 | As a player, I want to be warned when I join or leave a meetup, or when it is cancelled, so that I miss nothing. | 4 | P0 |
| E7-S2 | As a player, I want a reminder before a meetup, so that I do not forget it. | 4 | P0 |
| E7-S3 | As a player, I want to be warned of new meetups near me, so that I can join them quickly. | - | Out of scope |

## E8: Installable web app (P1) and native app (out of scope)

**In short**: the web ships first, with a PWA. The native app waits.

Decision: the web ships first with a PWA; the native app is out of scope.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E8-S1 | As a player, I want the main flows (find and join a meetup, profile) on iOS and Android (native app), so that I can access the platform on the move. | - | Out of scope |
| E8-S2 | As a player, I want to install the site on my phone and receive in-app and web notifications, so that I can access the platform on the move without downloading an app. | 4 | P1 |

## E9: Professional area (P1)

**In short**: a venue signs up for free, manages its page, games, events and evenings. Four posts a month; events unlimited. Subscriptions are in E17.

Professional sign-up is free and is part of the professional area (P1). The minimal venue profile (E9-S1 to E9-S4) and the full professional area (posts, reviews and meetups of the venue: E9-S5 to E9-S7) are P1. A venue publishes four posts per month at most; events remain unlimited. Subscriptions are an evolution (see E17).

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E9-S1 | As a venue manager, I want to create a free professional account for my venue, so that I can publish it on the platform. | 2, 4 | P1 |
| E9-S2 | As a venue manager, I want to manage my venue's page (hours, general information, photos), so that players know what my venue offers. | 4 | P1 |
| E9-S3 | As a venue manager, I want to list the games available at my venue, so that players know what they can play. | 4 | P1 |
| E9-S4 | As a venue manager, I want to publish events (game evenings, quizzes, promotions), so that I reach a qualified audience. | 4 | P1 |
| E9-S5 | As a venue manager, I want to publish posts on my venue's page, so that players follow what happens there. | 4 | P1 |
| E9-S6 | As a venue manager, I want to see the reviews left on my venue, so that I know what players think. | 4 | P1 |
| E9-S7 | As a venue manager, I want to see the meetups organised at my venue, so that I can run my game evenings. | 4 | P1 |
| E9-S8 | As a venue manager, I want to see statistics on my venue's visibility, so that I can measure the effect of my presence on the platform. | - | Out of scope |
| E9-S9 | As a venue manager, I want to schedule a recurring evening (for example every Thursday), so that each occurrence is a meetup that players can join. | 4 | P1 |
| E9-S10 | As a venue manager, I want to manage several venues from the same account, so that I present all my venues. | 4 | P1 |
| E9-S11 | As a venue manager, I want to claim an existing venue's page, so that I can manage it. This complements the team attaching it to an account after SIRET validation. | — | P2 |

**Acceptance criteria** (P2 story, to validate):

- **E9-S11**: given a venue page already attached to an account, when another account claims it, then the claim is refused and the page does not change.
- **E9-S11**: given a page created by the team without an account, when a manager claims it and the SIRET is validated, then the page is attached to them and they can manage it.
- **E9-S11**: given a pending claim, when it is not processed within the deadline set by the team, then it expires and the page stays without an owner.

## E10: Platform quality (cross-cutting)

**In short**: clear errors, accessibility, responsive design, security, hosting in France. These stories gate the end of each step.

These stories are not visible features, but they are part of the completion criteria of every step.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E10-S1 | As a user, I want clear error messages in French, with no technical detail, so that I know what to do. | 5 | P0 |
| E10-S2 | As a user, I want to use the main flows with a keyboard and a screen reader, so that the platform is accessible. | 5 | P0 |
| E10-S3 | As a mobile user, I want to see cached data and an offline network banner, so that I understand the state of the application. | 5 | P1 |
| E10-S4 | As the platform owner, I want the API to check ownership of every resource on write and to limit sign-in attempts, so that accounts and data are protected. | 2, 5 | P0 |
| E10-S5 | As a user, I want the platform to adapt from 360×640 to 1920×1080 pixels, so that I can use it on my phone as well as my computer. | 5 | P0 |
| E10-S6 | As a user, I want sufficient contrast, a clear heading hierarchy, explicit link labels and the `role`, `alt` and `title` attributes, so that the platform is accessible to people with disabilities. | 5 | P0 |
| E10-S7 | As a user, I want my personal data to be hosted in France, so that it is protected. | 1 | P0 |
| E10-S8 | As a user, I want the platform to work in the last two versions of Chrome, Firefox, Safari and Edge, so that I can use it. | 5 | P0 |

## E11: Content and news (P1)

**In short**: blog and editorial pages, managed by the team without a developer.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E11-S1 | As an administrator, I want to publish news and blog articles with text, photos, videos and infographics, so that the blog attracts players. | 4 | P1 |
| E11-S2 | As a visitor, I want to read the blog without signing up, so that I discover Ludmigo. | 4 | P1 |
| E11-S3 | As an administrator, I want to manage the editorial pages (about, practical information), so that the team can update them without a developer. | 4 | P1 |

## E12: Gamification (out of scope)

**In short**: points, tasks and rewards. Out of scope.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E12-S1 | As a player, I want weekly tasks (organise a meetup, write an article, review a venue) that earn points, so that I stay active on the platform. | 4 | Out of scope |
| E12-S2 | As a player, I want to see my points and my progress, so that I know what I can earn. | 4 | Out of scope |
| E12-S3 | As a player, I want to earn rewards offered by partners (a discount at a venue, a voucher, a free game), so that my activity brings me benefits (funding to be defined). | 4 | Out of scope |

## E13: Group coordination and meetup messaging (P0, then P1)

**In short**: a group conversation per meetup, messaging with the venue, and external links in P1.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E13-S1 | As a validated participant, I want a group conversation for each meetup, so that I can coordinate with the other players. | 4 | P0 |
| E13-S2 | As a player, I want to be warned when someone writes in my meetup's conversation, so that I do not miss a change. | 4 | P0 |
| E13-S3 | As a validated participant, I want a link to the meetup's external group (WhatsApp, Discord) and a calendar export, so that I can coordinate and not forget the date. | 4 | P1 |
| E13-S4 | As an organiser, I want to talk with my meetup's venue in a private channel, so that I settle the details with the venue. | 4 | P0 |

## E14: Contact form (P1)

**In short**: a simple form with a choice of subject. The full form is out of scope.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E14-S1 | As a visitor, I want to contact Ludmigo through a form where I choose a subject, and see a confirmation page, so that I know my request was sent. | 4 | P1 |
| E14-S2 | As a visitor, I want a full form with fields adapted to the subject, so that my request reaches the right person. | - | Out of scope |

## E15: Back office and administration (P0, then P1)

**In short**: a minimal tool to enter the catalogue, venues and evenings; moderation within 48 h; accounts and log in P1.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E15-S1 | As an administrator, I want accounts with different rights, so that each team member only does what they need. | 2 | P1 |
| E15-S2 | As an administrator, I want a log of every administration action and every deletion, with the author and the date, so that I can trace what happened. | 5 | P1 |
| E15-S3 | As an administrator, I want to moderate reviews and profiles, so that the platform stays safe. Policy: publication without prior validation, "Report" button on every review, profile and meetup, handled within 48 h by the administrator (hide, delete, suspend an account). | 4 | P0 |
| E15-S4 | As an administrator, I want to enter and edit the game catalogue, venues and recurring evenings from a minimal admin tool, so that the platform can launch without waiting for the full back office. | 4 | P0 |

## E16: Analytics and SEO (P1)

**In short**: measurement without consent, sitemap and meta tags.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E16-S1 | As the platform owner, I want Matomo or Plausible and Search Console configured, with events on form submit buttons (sign-up, joining a meetup), so that I measure traffic and conversions. | 5 | P1 |
| E16-S2 | As the platform owner, I want a sitemap, meta tags and SEO markup, so that pages are found by search engines. | 5 | P1 |

## E17: Evolutions (P2)

**In short**: pro subscriptions, gift card, pricing, partnerships. Planned, not scheduled. Prices not set.

These stories are planned but are not part of the launch. They have no implementation step yet, and subscription prices are not set.

| ID | Story | Step | Priority |
| --- | --- | --- | --- |
| E17-S1 | As a venue manager, I want to subscribe to a professional plan with online payment, with an annual option, so that I unlock more features. | - | P2 |
| E17-S2 | As a player, I want to buy a gift card for games from a partner board game shop, so that I can give a game or choose one myself. | - | P2 |
| E17-S3 | As the platform owner, I want to adapt subscription prices to each venue's capacity and city, so that the offer fits each venue. | - | P2 |
| E17-S4 | As the platform owner, I want partnerships with independent publishers and a dropshipping offer, so that I generate new revenue. | - | P2 |

## PRD coverage

| PRD feature | Epic |
| --- | --- |
| User account | E1 |
| Game catalogue | E2 |
| Exploration map and game venues | E3 |
| Meetups | E4 |
| Reviews and ratings | E5 |
| Personal collection | E6 |
| Notifications | E7 |
| Installable web app and native app | E8 |
| Professional account and dashboard | E9 |
| Platform quality | E10 |
| News, blog and editorial pages | E11 |
| Gamification | E12 |
| Group coordination and messaging | E13 |
| Contact form | E14 |
| Back office | E15 |
| Analytics and SEO | E16 |
| Evolutions (subscriptions, gift card) | E17 |
