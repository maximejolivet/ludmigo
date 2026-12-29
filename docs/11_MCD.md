# MCD Ludmigo

Ludmigo se modélise avec 30 entités et 61 associations pour un lancement entièrement gratuit. Le modèle s'appuie sur le cahier des charges (CDC) et le business plan (BP) de mai 2019, complétés par les décisions de Maxime du 22 décembre 2026 et du 26 décembre 2026.

## Décisions prises

| Sujet | Décision | Effet sur le MCD |
|:-------|:-------------|:-------------|
| Abonnements | Aucun abonnement ni formule au lancement | Formules, abonnements, factures, codes promo et chèques cadeaux retirés |
| Points et cadeaux | Pas au lancement | Missions, points et catalogue retirés |
| Duo | Pas de duo. Chacun s'inscrit avec son compte | Association de deux joueurs retirée |
| Lieu sans compte | Autorisé sur la carte, visible dès sa création. Créé par l'équipe, rattaché à un compte professionnel après validation du SIRET (26/12/2026) | Un établissement peut n'avoir aucun gestionnaire. Attribut siret ajouté à ETABLISSEMENT |
| Plusieurs établissements | Autorisé pour un même professionnel | GERER passe à 0,n |
| Parties d'un professionnel | Autorisées, en plus des événements | ORGANISER part de UTILISATEUR |
| Jeux d'une partie | Zéro, un ou plusieurs | INCLURE est en 0,n |
| Typologies d'un jeu | Une ou plusieurs | CLASSER passe à 1,n |
| Centres d'intérêt | Distincts des typologies | Nouvelle entité CENTRE_INTERET |
| Jeu suggéré | Visible après validation | Nouveau statut dans JEU |
| Caractéristiques d'un jeu | Joueurs min et max, durée, difficulté, image, comme dans le code | JEU enrichi |
| Avis sur les joueurs | Tous les participants peuvent être notés | Nouvelle entité AVIS_JOUEUR |
| Avis sur un jeu ou un lieu | Plusieurs dans le temps, chacun rattaché à la partie où le joueur a participé | Nouvelles entités AVIS_JEU et AVIS_ETABLISSEMENT, associations FONDER_JEU et FONDER_LIEU |
| Messagerie | Maintenue : canal « groupe » et canal « privé » | Canal dans MESSAGE. Conversation de groupe et messagerie organisateur-lieu au lancement (PRD, plan, épique E13) |
| Lieu d'une partie | Toujours un lieu, exactement un : un établissement au lancement ; un domicile chez un particulier est prévu plus tard (hors périmètre) | Contrainte. ACCUEILLIR et LOCALISER inchangés ; LOCALISER est prévu pour plus tard |
| Invitations | Vers un joueur inscrit, ou par email vers un futur joueur | Nouvelle entité INVITATION |
| Blog | L'équipe seulement | REDIGER part de ADMINISTRATEUR |
| Publications | Quatre par mois avec l'espace professionnel complet (P1). Limite levée avec un abonnement payant, prévu plus tard | Contrainte, sans changement de cardinalité |
| Connexion Google ou Facebook | Retirée du périmètre (PRD et épiques) | id_google et id_facebook retirés |
| Adresse du domicile | Effacée 30 jours après la partie | Règle de traitement |
| Comptes | Un même compte peut être joueur et professionnel. Les rôles ne sont plus exclusifs | UTILISATEUR se lie à JOUEUR, PROFESSIONNEL et ADMINISTRATEUR par trois associations un à un (ETRE_*), en remplacement de l'héritage /XT\ |
| Consentements RGPD | La date et la version du texte accepté sont conservées | Entité CONSENTEMENT ; booléens consent_rgpd et consent_newsletter retirés de JOUEUR |
| Réponse à un avis | Un établissement répond une fois à chaque avis | Attributs reponse_etablissement et date_reponse_etablissement sur AVIS_ETABLISSEMENT |
| Signalement | Au lancement : signalement d'un avis, d'un joueur ou d'une partie | Entité SIGNALEMENT ; associations SIGNALER, TRAITER et VISER_* |
| Annulation | La partie peut être annulée, son statut passe à « annulée » | Attribut statut_partie sur PARTIE |
| Soirées récurrentes et débutants | Ajoutées au modèle | Attribut regle_recurrence sur EVENEMENT ; debutants_bienvenus sur PARTIE |
| Notifications lues | Chaque notification peut être marquée comme lue | Attribut lue sur NOTIFICATION |
| Quitter une partie | La participation est supprimée | Pas de statut « quitté » ; pas d'avis sur cette partie ensuite |
| Invitations | Seul l'organisateur envoie une invitation | Contrainte, pas de changement de cardinalité |
| Email d'un invité | Effacé 30 jours après la partie | Règle de traitement |
| Visibilité des notes entre joueurs | Auteur, joueur noté et administrateur seulement | Contrainte |
| Carte des joueurs visibles (E3-S6) | Choix du joueur, à valider au regard du RGPD | Attribut visible_carte sur JOUEUR |
| Suggestions de lieu, d'évènement ou de correction (E3-S7, E3-S8) | Proposées par un joueur connecté, validées par l'équipe | Entité SUGGESTION, liée à ETABLISSEMENT ou EVENEMENT |
| Revendication d'un lieu existant (E9-S11) | Demande d'un compte, traitée par l'équipe après validation du SIRET | Entité REVENDICATION avec statut |
| Occurrences d'une soirée récurrente (E9-S9) | Chaque occurrence est une rencontre rejoignable | Association GENERER entre EVENEMENT et PARTIE |
| Coordonnées du lieu (E3-S1, E4-S1) | Stockées, car la recherche par zone ne peut pas les calculer à chaque requête (à valider) | latitude et longitude sur ETABLISSEMENT |
| Masquage des contenus modérés (E15-S3) | Un administrateur masque un avis, une publication ou un article | Attribut statut_visibilite |
| Médias des articles (E11-S1) | Photos, vidéos et infographies | Entité MEDIA liée à ARTICLE |
| Lien vers le groupe externe (E13-S3) | Lien optionnel pour chaque rencontre | Attribut lien_groupe sur PARTIE |
| Suppression de compte (E1-S4) | Suppression logique, comme dans docs/03 | Attribut date_suppression sur UTILISATEUR |
| Réinitialisation du mot de passe (E1-S1) | Jeton technique | Hors MCD, à ajouter au MPD |
| Page 46 du CDC | Perdue | Les spécifications professionnelles restent partielles |

## 1. MCD en syntaxe Mocodo

Le MCD est découpé en douze vues, une par domaine. Une entité déjà décrite n'est rappelée que par son identifiant. Chaque bloc se colle tel quel dans Mocodo, qui écrit les cardinalités `0N` pour 0,n et `11` pour 1,1.

### Joueurs et jeux

![Joueurs et jeux](mcd/1-joueurs-et-jeux.png)

```
:
:
INTERESSER, 0N JOUEUR, 0N CENTRE_INTERET
CENTRE_INTERET: id_centre_interet, nom_centre_interet
:

VILLE: id_ville, nom_ville
HABITER, 11 JOUEUR, 0N VILLE
JOUEUR: id_joueur, pseudonyme, civilite, nom, prenom, date_naissance, biographie, photo_profil, visible_carte
PREFERER, 0N JOUEUR, 0N TYPOLOGIE
TYPOLOGIE: id_typologie, nom_typologie

:
AIMER, 0N JOUEUR, 0N JEU
SUGGERER, 0N JOUEUR, 01 JEU
:
CLASSER, 1N JEU, 0N TYPOLOGIE

:
:
JEU: id_jeu, nom_jeu, description_jeu, regles, lien_achat, statut_jeu, nb_joueurs_min, nb_joueurs_max, duree_minutes, difficulte, image_jeu
:
:
```

### Parties

![Parties](mcd/2-parties.png)

```
UTILISATEUR: id_utilisateur, email, mot_de_passe, date_suppression
ORGANISER, 0N UTILISATEUR, 11 PARTIE
:
INCLURE, 0N PARTIE, 0N JEU
JEU: id_jeu

JOUEUR: id_joueur
PARTICIPER, 0N JOUEUR, 0N PARTIE: statut_participation
PARTIE: id_partie, titre_partie, description_partie, date_heure_partie, nb_joueurs, mode_validation, adresse_domicile, statut_partie, debutants_bienvenus, lien_groupe
LOCALISER, 01 PARTIE, 0N VILLE
VILLE: id_ville

:
:
:
ACCUEILLIR, 0N ETABLISSEMENT, 01 PARTIE
ETABLISSEMENT: id_etablissement, nom_etablissement, adresse, siret, description_univers, latitude, longitude
```

### Messagerie d'une partie

![Messagerie d'une partie](mcd/3-messagerie.png)

```
:
ENVOYER, 0N UTILISATEUR, 11 MESSAGE
:
:
:

UTILISATEUR: id_utilisateur
LIRE, 0N UTILISATEUR, 0N MESSAGE
MESSAGE: id_message, contenu_message, date_envoi, canal_message
CONTENIR, 0N PARTIE, 11 MESSAGE
PARTIE: id_partie
```

### Invitations

![Invitations](mcd/4-invitations.png)

```
JOUEUR: id_joueur
RECEVOIR, 0N JOUEUR, 01 INVITATION
INVITATION: id_invitation, email_invite, date_invitation, statut_invitation
LANCER, 0N PARTIE, 11 INVITATION
PARTIE: id_partie
```

### Avis sur les jeux et les établissements

![Avis sur les jeux et les établissements](mcd/5-avis-jeux-et-lieux.png)

```
JEU: id_jeu
EVALUER, 11 AVIS_JEU, 0N JEU
AVIS_JEU: id_avis_jeu, note_jeu, commentaire_jeu, date_avis_jeu, statut_visibilite
DONNER, 0N JOUEUR, 11 AVIS_JEU
PARTIE: id_partie
FONDER_JEU, 0N PARTIE, 11 AVIS_JEU

ETABLISSEMENT: id_etablissement
CRITIQUER, 11 AVIS_ETABLISSEMENT, 0N ETABLISSEMENT
AVIS_ETABLISSEMENT: id_avis_etablissement, note_etablissement, commentaire_etablissement, date_avis_etablissement, reponse_etablissement, date_reponse_etablissement, statut_visibilite
DEPOSER, 0N JOUEUR, 11 AVIS_ETABLISSEMENT
FONDER_LIEU, 0N PARTIE, 11 AVIS_ETABLISSEMENT
JOUEUR: id_joueur
```

### Avis sur les joueurs

![Avis sur les joueurs](mcd/5b-avis-joueurs.png)

```
PARTIE: id_partie
SUIVRE, 11 AVIS_JOUEUR, 0N PARTIE
AVIS_JOUEUR: id_avis_joueur, note_joueur, commentaire_joueur, date_avis_joueur, statut_visibilite
EMETTRE, 0N JOUEUR, 11 AVIS_JOUEUR
:

:
:
:
NOTER, 11 AVIS_JOUEUR, 0N JOUEUR
JOUEUR: id_joueur
```

### Fiche établissement

![Fiche établissement](mcd/6-fiche-etablissement.png)

```
VILLE: id_ville
SITUER, 11 ETABLISSEMENT, 0N VILLE
:
PROPOSER, 0N ETABLISSEMENT, 0N SERVICE
SERVICE: id_service, nom_service

TYPE_ETABLISSEMENT: id_type, nom_type
CATEGORISER, 11 ETABLISSEMENT, 0N TYPE_ETABLISSEMENT
ETABLISSEMENT: id_etablissement
OUVRIR, 0N ETABLISSEMENT, 11 HORAIRE
HORAIRE: id_horaire, jour, heure_ouverture, heure_fermeture

PROFESSIONNEL: id_professionnel
GERER, 0N PROFESSIONNEL, 01 ETABLISSEMENT
:
ILLUSTRER, 0N ETABLISSEMENT, 11 PHOTO
PHOTO: id_photo, fichier
```

### Activité d'un établissement

![Activité d'un établissement](mcd/7-activite-etablissement.png)

```
:
:
:
PROGRAMMER, 0N ETABLISSEMENT, 11 EVENEMENT
GENERER, 0N EVENEMENT, 01 PARTIE
PARTIE: id_partie
EVENEMENT: id_evenement, titre_evenement, date_heure_evenement, description_evenement, regle_recurrence

JEU: id_jeu
DISPOSER, 0N ETABLISSEMENT, 0N JEU
ETABLISSEMENT: id_etablissement
PUBLIER, 0N ETABLISSEMENT, 11 PUBLICATION
PUBLICATION: id_publication, contenu_publication, date_publication, statut_visibilite
```

### Comptes et contenus

![Comptes et contenus](mcd/8-comptes-et-contenus.png)

```
NOTIFICATION: id_notification, type_notification, contenu_notification, date_notification, lue
AVERTIR, 0N UTILISATEUR, 11 NOTIFICATION
UTILISATEUR: id_utilisateur
TRACER, 0N UTILISATEUR, 11 JOURNAL
JOURNAL: id_journal, action, element_concerne, date_action

:
:
ETRE_JOUEUR, 01 UTILISATEUR, 11 JOUEUR
ETRE_PROFESSIONNEL, 01 UTILISATEUR, 11 PROFESSIONNEL
ETRE_ADMINISTRATEUR, 01 UTILISATEUR, 11 ADMINISTRATEUR
:
:

JOUEUR: id_joueur, pseudonyme, civilite, nom, prenom, date_naissance, biographie, photo_profil
:
PROFESSIONNEL: id_professionnel
:
CONSENTIR, 0N JOUEUR, 11 CONSENTEMENT
CONSENTEMENT: id_consentement, type_consentement, version_texte, date_consentement, accord
ADMINISTRATEUR: id_administrateur, droits

PAGE: id_page, titre_page, contenu_page
JEU: id_jeu
MENTIONNER, 01 ARTICLE, 0N JEU
ARTICLE: id_article, titre_article, contenu_article, date_article
REDIGER, 0N ADMINISTRATEUR, 11 ARTICLE
ACCOMPAGNER, 0N ARTICLE, 0N MEDIA
MEDIA: id_media, type_media, fichier
```

### Signalements

![Signalements](mcd/9-signalements.png)

```
UTILISATEUR: id_utilisateur
SIGNALER, 0N UTILISATEUR, 11 SIGNALEMENT
SIGNALEMENT: id_signalement, motif_signalement, date_signalement, statut_signalement
ADMINISTRATEUR: id_administrateur
TRAITER, 0N ADMINISTRATEUR, 01 SIGNALEMENT
VISER_AVIS_JEU, 0N SIGNALEMENT, 01 AVIS_JEU
AVIS_JEU: id_avis_jeu
VISER_AVIS_ETABLISSEMENT, 0N SIGNALEMENT, 01 AVIS_ETABLISSEMENT
AVIS_ETABLISSEMENT: id_avis_etablissement
VISER_AVIS_JOUEUR, 0N SIGNALEMENT, 01 AVIS_JOUEUR
AVIS_JOUEUR: id_avis_joueur
VISER_PARTIE, 0N SIGNALEMENT, 01 PARTIE
PARTIE: id_partie
VISER_JOUEUR, 0N SIGNALEMENT, 01 JOUEUR
JOUEUR: id_joueur
VISER_ETABLISSEMENT, 0N SIGNALEMENT, 01 ETABLISSEMENT
ETABLISSEMENT: id_etablissement
VISER_JEU, 0N SIGNALEMENT, 01 JEU
JEU: id_jeu
VISER_EVENEMENT, 0N SIGNALEMENT, 01 EVENEMENT
EVENEMENT: id_evenement
```

### Suggestions et corrections

![Suggestions et corrections](mcd/10-suggestions.png)

```
JOUEUR: id_joueur
FORMULER, 0N JOUEUR, 11 SUGGESTION
SUGGESTION: id_suggestion, type_suggestion, contenu_suggestion, date_suggestion, statut_suggestion
CONCERNER_LIEU, 0N ETABLISSEMENT, 01 SUGGESTION
ETABLISSEMENT: id_etablissement
CONCERNER_EVENEMENT, 0N EVENEMENT, 01 SUGGESTION
EVENEMENT: id_evenement
VALIDER_SUGGESTION, 0N ADMINISTRATEUR, 01 SUGGESTION
ADMINISTRATEUR: id_administrateur
```

### Revendication d'un lieu

![Revendication d'un lieu](mcd/11-revendication.png)

```
UTILISATEUR: id_utilisateur
DEMANDER, 0N UTILISATEUR, 11 REVENDICATION
REVENDICATION: id_revendication, date_demande, statut_revendication
REVENDIQUER, 0N ETABLISSEMENT, 11 REVENDICATION
ETABLISSEMENT: id_etablissement
VALIDER_REVENDICATION, 0N ADMINISTRATEUR, 01 REVENDICATION
ADMINISTRATEUR: id_administrateur
```

## Contraintes que le schéma ne montre pas

- Une partie a exactement un lieu : soit un établissement (ACCUEILLIR), soit un domicile chez un particulier (LOCALISER). Pour un domicile, l'adresse et la ville sont obligatoires. Au lancement, une partie a lieu dans un établissement ; le domicile est prévu pour plus tard (hors périmètre).
- Seul un joueur ou un professionnel organise une partie, pas un administrateur.
- Un professionnel n'organise une partie que dans un établissement qu'il gère.
- Un joueur n'en note un autre que si les deux ont pris part à la même partie, comme participant accepté ou organisateur. Il ne se note pas lui-même.
- Un avis sur un jeu ou sur un lieu se rattache à une partie à laquelle le joueur a pris part comme participant accepté ou organisateur. Un avis sur un lieu n'est possible que pour une partie tenue dans ce lieu.
- Un joueur ne donne qu'un seul avis par jeu et par partie, et qu'un seul avis sur un lieu par partie.
- Le canal « groupe » est réservé à l'organisateur et aux participants acceptés.
- Le canal « privé » est réservé à l'organisateur et au professionnel qui gère le lieu.
- Une invitation vise un joueur inscrit ou une adresse email. Elle est rattachée au joueur dès la création de son compte.
- Seuls les jeux validés apparaissent dans le catalogue.
- Avec l'espace professionnel complet (P1), un établissement publie quatre publications par mois au maximum. Cette limite sera levée avec un abonnement payant, prévu plus tard. Les événements restent illimités.
- L'adresse d'un domicile est effacée 30 jours après la partie.
- Un compte a un mot de passe haché.
- Quitter une partie supprime la participation : le joueur ne peut plus donner d'avis sur cette partie.
- Seul l'organisateur envoie une invitation.
- L'email d'un invité qui ne s'inscrit pas est effacé 30 jours après la partie.
- Un avis sur un joueur n'est visible que par son auteur, le joueur noté et l'administrateur.
- Un établissement répond au plus une fois à chaque avis.
- Une partie peut être annulée ; elle garde alors le statut « annulée ».
- Un consentement est conservé avec la version du texte accepté et sa date.
- Un signalement vise au plus un avis, un joueur ou une partie.

## 2. Dictionnaire de données

La colonne Source donne la page du CDC ou du BP. « Déduit » signale une donnée absente des documents, mais nécessaire au fonctionnement décrit. « Technique » signale un identifiant. Une date signale une décision de Maxime. « Code existant » signale un champ déjà présent dans l'API.

### UTILISATEUR

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_utilisateur | Identifiant du compte | Oui | Technique |
| email | Adresse de connexion | Oui | CDC 33, 42 |
| mot_de_passe | Mot de passe haché | Oui | CDC 33, 42 |

### JOUEUR

Relié à UTILISATEUR par ETRE_JOUEUR (un à un).

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_joueur | Identifiant du joueur | Oui | Technique |
| pseudonyme | Nom public et de connexion | Oui | CDC 42 |
| civilite | Madame ou Monsieur | Oui | CDC 33 |
| nom | Nom de famille | Oui | CDC 33 |
| prenom | Prénom | Oui | CDC 33 |
| date_naissance | Date de naissance | Oui | CDC 33 |
| biographie | Présentation libre | Non | CDC 42 |
| photo_profil | Photo ou avatar | Non | CDC 42 |

### PROFESSIONNEL

Entité avec un seul attribut, son identifiant. Elle est reliée à UTILISATEUR par ETRE_PROFESSIONNEL (un à un).

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_professionnel | Identifiant du professionnel | Oui | Technique |

### ADMINISTRATEUR

Relié à UTILISATEUR par ETRE_ADMINISTRATEUR (un à un).

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_administrateur | Identifiant de l'administrateur | Oui | Technique |
| droits | Droits dans le back-office | Oui | CDC 21 |

### VILLE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_ville | Identifiant de la ville | Oui | Technique |
| nom_ville | Nom de la ville | Oui | CDC 33, 43 |

### TYPOLOGIE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_typologie | Identifiant du style de jeu | Oui | Technique |
| nom_typologie | Stratégie, dés, cartes, plateau, ambiance... | Oui | CDC 33, 43 |

### CENTRE_INTERET

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_centre_interet | Identifiant du centre d'intérêt | Oui | Technique |
| nom_centre_interet | Ex. cinéma, sport, musique | Oui | CDC 42 |

### JEU

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_jeu | Identifiant du jeu | Oui | Technique |
| nom_jeu | Nom du jeu | Oui | CDC 43 |
| description_jeu | Présentation du jeu | Non | CDC 44 |
| regles | Explication des règles | Non | CDC 44 |
| lien_achat | Lien affilié « Acheter ce jeu » | Non | CDC 43, BP 4 |
| statut_jeu | À valider, validé ou refusé | Oui | Validé le 22/12/2026 |
| nb_joueurs_min | Nombre minimum de joueurs | Oui | Code existant (Game.php) |
| nb_joueurs_max | Nombre maximum de joueurs | Oui | Code existant (Game.php) |
| duree_minutes | Durée indicative en minutes | Non | Code existant (Game.php) |
| difficulte | Niveau : débutant, intermédiaire ou expert | Oui | Code existant (GameDifficulty) |
| image_jeu | Adresse de l'image du jeu | Non | Code existant (Game.php) |

### PARTIE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_partie | Identifiant de la partie | Oui | Technique |
| titre_partie | Ex. « Soirée Loup Garou ! » | Oui | CDC 34 |
| description_partie | Texte de présentation | Non | CDC 35 |
| date_heure_partie | Date et heure de début | Oui | CDC 34, 43 |
| nb_joueurs | Nombre de joueurs prévu | Oui | CDC 34 |
| mode_validation | Automatique ou manuelle | Oui | CDC 43 |
| statut_partie | Ouverte ou annulée | Oui | Décidé le 26/12/2026 |
| debutants_bienvenus | Badge « débutants bienvenus » affiché sur la partie | Non | Décidé le 26/12/2026 |
| adresse_domicile | Adresse exacte si la partie a lieu chez l'hôte. Jamais affichée, effacée 30 jours après la partie. Obligatoire pour une partie à domicile | Non | CDC 21, 43 |

### MESSAGE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_message | Identifiant du message | Oui | Technique |
| contenu_message | Texte du message | Oui | CDC 45 |
| date_envoi | Date et heure d'envoi | Oui | Déduit |
| canal_message | Groupe, ou privé entre l'organisateur et l'établissement | Oui | Validé le 22/12/2026 |

### INVITATION

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_invitation | Identifiant de l'invitation | Oui | Technique |
| email_invite | Email de l'invité s'il n'a pas encore de compte | Non | Validé le 22/12/2026 |
| date_invitation | Date d'envoi | Oui | Déduit |
| statut_invitation | Envoyée, acceptée ou refusée | Oui | Déduit |

### AVIS_JEU

Rattaché à la partie où le joueur a joué le jeu (FONDER_JEU).

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_avis_jeu | Identifiant de l'avis | Oui | Technique |
| note_jeu | Note en étoiles | Oui | CDC 45 |
| commentaire_jeu | Texte de l'avis | Non | CDC 45 |
| date_avis_jeu | Date de l'avis | Oui | Déduit |

### AVIS_ETABLISSEMENT

Rattaché à la partie tenue dans l'établissement (FONDER_LIEU).

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_avis_etablissement | Identifiant de l'avis | Oui | Technique |
| note_etablissement | Note en étoiles | Oui | CDC 45 |
| commentaire_etablissement | Texte de l'avis | Non | CDC 45 |
| date_avis_etablissement | Date de l'avis | Oui | Déduit |
| reponse_etablissement | Réponse de l'établissement, une seule par avis | Non | Décidé le 26/12/2026 |
| date_reponse_etablissement | Date de la réponse | Non | Déduit |

### AVIS_JOUEUR

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_avis_joueur | Identifiant de l'avis | Oui | Technique |
| note_joueur | Note en étoiles | Oui | CDC 45 |
| commentaire_joueur | Texte de l'avis | Non | CDC 45 |
| date_avis_joueur | Date de l'avis | Oui | Déduit |

### NOTIFICATION

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_notification | Identifiant de la notification | Oui | Technique |
| type_notification | Nouvelle partie, validation, événement, conversation, nouveauté | Oui | CDC 45 |
| contenu_notification | Texte affiché | Oui | CDC 36 |
| date_notification | Date d'émission | Oui | Déduit |
| lue | Notification lue par son destinataire | Oui | Décidé le 26/12/2026 |

### ETABLISSEMENT

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_etablissement | Identifiant de l'établissement | Oui | Technique |
| nom_etablissement | Nom commercial | Oui | CDC 34 |
| adresse | Numéro et rue | Oui | CDC 10, 43 |
| siret | Numéro SIRET, requis pour rattacher la fiche à un compte professionnel | Non (requis au rattachement) | Décidé le 26/12/2026 |
| description_univers | Mise en avant de l'univers du lieu | Non | CDC 11 |

### TYPE_ETABLISSEMENT

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_type | Identifiant du type | Oui | Technique |
| nom_type | Bar / café / restaurant, bar à jeux, association ludique | Oui | CDC 32 |

### SERVICE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_service | Identifiant du service | Oui | Technique |
| nom_service | Service proposé par le lieu | Oui | CDC 44 |

### HORAIRE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_horaire | Identifiant du créneau | Oui | Technique |
| jour | Jour de la semaine | Oui | Déduit |
| heure_ouverture | Début du créneau | Oui | CDC 44 |
| heure_fermeture | Fin du créneau | Oui | CDC 44 |

### PHOTO

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_photo | Identifiant de la photo | Oui | Technique |
| fichier | Fichier image | Oui | CDC 11 |

### EVENEMENT

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_evenement | Identifiant de l'événement | Oui | Technique |
| titre_evenement | Ex. « Soirée Blind Test ! » | Oui | CDC 34 |
| date_heure_evenement | Date et heure de début | Oui | CDC 34 |
| description_evenement | Texte de promotion | Non | CDC 47 |
| regle_recurrence | Règle de répétition, par exemple « chaque jeudi » | Non | Décidé le 26/12/2026 |

### PUBLICATION

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_publication | Identifiant de la publication | Oui | Technique |
| contenu_publication | Texte du post | Oui | CDC 47 |
| date_publication | Date de mise en ligne | Oui | Déduit |

### ARTICLE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_article | Identifiant de l'article | Oui | Technique |
| titre_article | Titre | Oui | Déduit |
| contenu_article | Texte et médias | Oui | CDC 20, 44 |
| date_article | Date de mise en ligne | Oui | Déduit |

### PAGE

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_page | Identifiant de la page | Oui | Technique |
| titre_page | Titre | Oui | Déduit |
| contenu_page | Contenu éditorial | Oui | CDC 20, 42 |

### JOURNAL

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_journal | Identifiant de l'entrée | Oui | Technique |
| action | Ajout, modification ou suppression | Oui | CDC 21 |
| element_concerne | Élément du site touché | Oui | CDC 21 |
| date_action | Date de l'action | Oui | Déduit |

### CONSENTEMENT

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_consentement | Identifiant du consentement | Oui | Technique |
| type_consentement | RGPD ou newsletter | Oui | CDC 33, 42 |
| version_texte | Version du texte accepté (CGU, politique de confidentialité) | Oui | Décidé le 26/12/2026 |
| date_consentement | Date du consentement ou de son retrait | Oui | Décidé le 26/12/2026 |
| accord | Accord donné (vrai) ou retiré (faux) | Oui | Décidé le 26/12/2026 |

### SIGNALEMENT

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_signalement | Identifiant du signalement | Oui | Technique |
| motif_signalement | Motif indiqué par l'utilisateur | Oui | Décidé le 26/12/2026 |
| date_signalement | Date du signalement | Oui | Déduit |
| statut_signalement | Ouvert, traité ou rejeté | Oui | Déduit |

### SUGGESTION

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_suggestion | Identifiant de la suggestion | Oui | Technique |
| type_suggestion | Lieu, évènement ou correction | Oui | E3-S7, E3-S8 |
| contenu_suggestion | Texte proposé | Oui | E3-S7, E3-S8 |
| date_suggestion | Date de la suggestion | Oui | Déduit |
| statut_suggestion | En attente, validée ou refusée | Oui | E3-S7 (validation par l'équipe) |

### REVENDICATION

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_revendication | Identifiant de la demande | Oui | Technique |
| date_demande | Date de la demande | Oui | Déduit |
| statut_revendication | En attente, validée, refusée ou expirée | Oui | E9-S11 |

### MEDIA

| Nom | Description | Obligatoire | Source |
|:-----------|:----------------------|:-----|:------|
| id_media | Identifiant du média | Oui | Technique |
| type_media | Photo, vidéo ou infographie | Oui | E11-S1 |
| fichier | Fichier ou lien | Oui | Technique |

### Attributs ajoutés (à valider)

| Entité | Attribut | Description | Source |
|:-----------|:----------------------|:-----|:------|
| JOUEUR | visible_carte | Visible sur la carte des joueurs | E3-S6 |
| UTILISATEUR | date_suppression | Date de suppression logique | E1-S4, docs/03 |
| ETABLISSEMENT | latitude, longitude | Coordonnées pour la carte et la recherche par zone | E3-S1, E4-S1 |
| PARTIE | lien_groupe | Lien vers le groupe externe de la rencontre | E13-S3 |
| AVIS_JEU, AVIS_ETABLISSEMENT, AVIS_JOUEUR, PUBLICATION | statut_visibilite | Visible ou masqué par un administrateur | E15-S3 |

### Données portées par les associations

| Nom | Association | Description | Obligatoire | Source |
|:-----------|:------|:----------------|:-----|:------|
| statut_participation | PARTICIPER | En attente, acceptée ou refusée | Oui | CDC 36, 43 |

## 3. Lecture des associations

Vérifie chaque phrase : si l'une est fausse, la cardinalité l'est aussi.

| Association | Premier sens | Second sens |
|:--------|:---------------|:---------------|
| HABITER | Un joueur habite dans une seule ville. (1,1) | Une ville compte zéro ou plusieurs joueurs. (0,n) |
| PREFERER | Un joueur préfère zéro ou plusieurs styles de jeu. (0,n) | Un style est préféré par zéro ou plusieurs joueurs. (0,n) |
| AIMER | Un joueur a zéro ou plusieurs jeux préférés. (0,n) | Un jeu est le préféré de zéro ou plusieurs joueurs. (0,n) |
| SUGGERER | Un joueur suggère zéro ou plusieurs jeux. (0,n) | Un jeu a été suggéré par un joueur au maximum. (0,1) |
| LOCALISER | Une partie à domicile est localisée dans une ville. (0,1) | Une ville accueille zéro ou plusieurs parties à domicile. (0,n) |
| PARTICIPER | Un joueur participe à zéro ou plusieurs parties. (0,n) | Une partie reçoit zéro ou plusieurs demandes de participation. (0,n) |
| CONTENIR | La conversation d'une partie contient zéro ou plusieurs messages. (0,n) | Un message appartient à une seule partie. (1,1) |
| ACCUEILLIR | Un établissement accueille zéro ou plusieurs parties. (0,n) | Une partie se déroule dans un établissement au maximum. (0,1) |
| SITUER | Un établissement est situé dans une seule ville. (1,1) | Une ville compte zéro ou plusieurs établissements. (0,n) |
| CATEGORISER | Un établissement a un seul type. (1,1) | Un type regroupe zéro ou plusieurs établissements. (0,n) |
| PROPOSER | Un établissement propose zéro ou plusieurs services. (0,n) | Un service est proposé par zéro ou plusieurs établissements. (0,n) |
| OUVRIR | Un établissement ouvre sur zéro ou plusieurs créneaux. (0,n) | Un créneau concerne un seul établissement. (1,1) |
| ILLUSTRER | Un établissement est illustré par zéro ou plusieurs photos. (0,n) | Une photo illustre un seul établissement. (1,1) |
| DISPOSER | Un établissement dispose de zéro ou plusieurs jeux. (0,n) | Un jeu est disponible dans zéro ou plusieurs établissements. (0,n) |
| PROGRAMMER | Un établissement programme zéro ou plusieurs événements. (0,n) | Un événement est programmé par un seul établissement. (1,1) |
| PUBLIER | Un établissement publie zéro ou plusieurs publications. (0,n) | Une publication vient d'un seul établissement. (1,1) |
| AVERTIR | Un utilisateur reçoit zéro ou plusieurs notifications. (0,n) | Une notification est destinée à un seul utilisateur. (1,1) |
| MENTIONNER | Un article met en avant un jeu affilié au maximum. (0,1) | Un jeu est mis en avant dans zéro ou plusieurs articles. (0,n) |
| TRACER | Un utilisateur est à l'origine de zéro ou plusieurs entrées de journal. (0,n) | Une entrée de journal concerne un seul utilisateur. (1,1) |
| INTERESSER | Un joueur a zéro ou plusieurs centres d'intérêt. (0,n) | Un centre d'intérêt est partagé par zéro ou plusieurs joueurs. (0,n) |
| CLASSER | Un jeu a une ou plusieurs typologies. (1,n) | Une typologie regroupe zéro ou plusieurs jeux. (0,n) |
| ORGANISER | Un utilisateur, joueur ou professionnel, organise zéro ou plusieurs parties. (0,n) | Une partie est organisée par un seul utilisateur. (1,1) |
| INCLURE | Une partie inclut zéro ou plusieurs jeux. (0,n) | Un jeu est prévu dans zéro ou plusieurs parties. (0,n) |
| ENVOYER | Un utilisateur envoie zéro ou plusieurs messages. (0,n) | Un message est envoyé par un seul utilisateur. (1,1) |
| LIRE | Un utilisateur a vu zéro ou plusieurs messages. (0,n) | Un message a été vu par zéro ou plusieurs utilisateurs. (0,n) |
| LANCER | Une partie donne lieu à zéro ou plusieurs invitations. (0,n) | Une invitation concerne une seule partie. (1,1) |
| RECEVOIR | Un joueur reçoit zéro ou plusieurs invitations. (0,n) | Une invitation est rattachée à un joueur au maximum, dès qu'il a un compte. (0,1) |
| DONNER | Un joueur donne zéro ou plusieurs avis sur des jeux. (0,n) | Un avis sur un jeu est donné par un seul joueur. (1,1) |
| EVALUER | Un avis évalue un seul jeu. (1,1) | Un jeu est évalué par zéro ou plusieurs avis. (0,n) |
| FONDER_JEU | Un avis sur un jeu découle d'une seule partie. (1,1) | Une partie peut donner lieu à zéro ou plusieurs avis sur des jeux. (0,n) |
| DEPOSER | Un joueur dépose zéro ou plusieurs avis sur des établissements. (0,n) | Un avis sur un établissement est déposé par un seul joueur. (1,1) |
| CRITIQUER | Un avis critique un seul établissement. (1,1) | Un établissement est critiqué par zéro ou plusieurs avis. (0,n) |
| FONDER_LIEU | Un avis sur un établissement découle d'une seule partie. (1,1) | Une partie peut donner lieu à zéro ou plusieurs avis sur un établissement. (0,n) |
| EMETTRE | Un joueur émet zéro ou plusieurs avis sur d'autres joueurs. (0,n) | Un avis sur un joueur est émis par un seul joueur. (1,1) |
| NOTER | Un avis note un seul joueur. (1,1) | Un joueur est noté par zéro ou plusieurs avis. (0,n) |
| SUIVRE | Un avis sur un joueur fait suite à une seule partie. (1,1) | Une partie est suivie de zéro ou plusieurs avis sur ses joueurs. (0,n) |
| GERER | Un professionnel gère zéro ou plusieurs établissements. (0,n) | Un établissement est géré par un professionnel au maximum. (0,1) |
| REDIGER | Un membre de l'équipe rédige zéro ou plusieurs articles. (0,n) | Un article est rédigé par un seul membre de l'équipe. (1,1) |
| ETRE_JOUEUR | Un utilisateur est joueur au maximum. (0,1) | Un joueur correspond à un seul utilisateur. (1,1) |
| ETRE_PROFESSIONNEL | Un utilisateur est professionnel au maximum. (0,1) | Un professionnel correspond à un seul utilisateur. (1,1) |
| ETRE_ADMINISTRATEUR | Un utilisateur est administrateur au maximum. (0,1) | Un administrateur correspond à un seul utilisateur. (1,1) |
| CONSENTIR | Un joueur donne zéro ou plusieurs consentements. (0,n) | Un consentement appartient à un seul joueur. (1,1) |
| SIGNALER | Un utilisateur émet zéro ou plusieurs signalements. (0,n) | Un signalement est émis par un seul utilisateur. (1,1) |
| TRAITER | Un administrateur traite zéro ou plusieurs signalements. (0,n) | Un signalement est traité par un administrateur au maximum. (0,1) |
| VISER_AVIS_JEU | Un signalement vise un avis sur un jeu au maximum. (0,1) | Un avis sur un jeu fait l'objet de zéro ou plusieurs signalements. (0,n) |
| VISER_AVIS_ETABLISSEMENT | Un signalement vise un avis sur un établissement au maximum. (0,1) | Un avis sur un établissement fait l'objet de zéro ou plusieurs signalements. (0,n) |
| VISER_AVIS_JOUEUR | Un signalement vise un avis sur un joueur au maximum. (0,1) | Un avis sur un joueur fait l'objet de zéro ou plusieurs signalements. (0,n) |
| VISER_PARTIE | Un signalement vise une partie au maximum. (0,1) | Une partie fait l'objet de zéro ou plusieurs signalements. (0,n) |
| VISER_JOUEUR | Un signalement vise un joueur au maximum. (0,1) | Un joueur fait l'objet de zéro ou plusieurs signalements. (0,n) |

UTILISATEUR peut être joueur, professionnel et administrateur à la fois : chaque rôle est une association un à un (ETRE_*). Un compte peut donc cumuler plusieurs rôles.

## 4. MLD et entités Doctrine

### MLD

La clé primaire est en gras. Le signe # marque une clé étrangère. Le point d'interrogation marque une clé étrangère facultative.

- UTILISATEUR (**id_utilisateur**, email, mot_de_passe)
- JOUEUR (**id_joueur**, #id_utilisateur, pseudonyme, civilite, nom, prenom, date_naissance, biographie, photo_profil, #id_ville)
- PROFESSIONNEL (**id_professionnel**, #id_utilisateur)
- ADMINISTRATEUR (**id_administrateur**, #id_utilisateur, droits)
- VILLE (**id_ville**, nom_ville)
- TYPOLOGIE (**id_typologie**, nom_typologie)
- CENTRE_INTERET (**id_centre_interet**, nom_centre_interet)
- JEU (**id_jeu**, nom_jeu, description_jeu, regles, lien_achat, statut_jeu, nb_joueurs_min, nb_joueurs_max, duree_minutes, difficulte, image_jeu, #id_joueur_suggereur?)
- PARTIE (**id_partie**, titre_partie, description_partie, date_heure_partie, nb_joueurs, mode_validation, adresse_domicile, statut_partie, debutants_bienvenus, #id_ville?, #id_etablissement?, #id_organisateur)
- MESSAGE (**id_message**, contenu_message, date_envoi, canal_message, #id_partie, #id_expediteur)
- INVITATION (**id_invitation**, email_invite, date_invitation, statut_invitation, #id_partie, #id_joueur_invite?)
- AVIS_JEU (**id_avis_jeu**, note_jeu, commentaire_jeu, date_avis_jeu, #id_joueur, #id_jeu, #id_partie)
- AVIS_ETABLISSEMENT (**id_avis_etablissement**, note_etablissement, commentaire_etablissement, date_avis_etablissement, reponse_etablissement?, date_reponse_etablissement?, #id_joueur, #id_etablissement, #id_partie)
- AVIS_JOUEUR (**id_avis_joueur**, note_joueur, commentaire_joueur, date_avis_joueur, #id_auteur, #id_joueur_note, #id_partie)
- NOTIFICATION (**id_notification**, type_notification, contenu_notification, date_notification, lue, #id_destinataire)
- ETABLISSEMENT (**id_etablissement**, nom_etablissement, adresse, siret?, description_univers, #id_ville, #id_type, #id_professionnel?)
- TYPE_ETABLISSEMENT (**id_type**, nom_type)
- SERVICE (**id_service**, nom_service)
- HORAIRE (**id_horaire**, jour, heure_ouverture, heure_fermeture, #id_etablissement)
- PHOTO (**id_photo**, fichier, #id_etablissement)
- EVENEMENT (**id_evenement**, titre_evenement, date_heure_evenement, description_evenement, regle_recurrence?, #id_etablissement)
- PUBLICATION (**id_publication**, contenu_publication, date_publication, #id_etablissement)
- ARTICLE (**id_article**, titre_article, contenu_article, date_article, #id_jeu?, #id_auteur)
- PAGE (**id_page**, titre_page, contenu_page)
- JOURNAL (**id_journal**, action, element_concerne, date_action, #id_utilisateur)
- CONSENTEMENT (**id_consentement**, type_consentement, version_texte, date_consentement, accord, #id_joueur)
- SIGNALEMENT (**id_signalement**, motif_signalement, date_signalement, statut_signalement, #id_utilisateur, #id_administrateur?, #id_avis_jeu?, #id_avis_etablissement?, #id_avis_joueur?, #id_partie?, #id_joueur_vise?)
- PREFERER (**#id_joueur, #id_typologie**)
- AIMER (**#id_joueur, #id_jeu**)
- PARTICIPER (**#id_joueur, #id_partie**, statut_participation)
- PROPOSER (**#id_etablissement, #id_service**)
- DISPOSER (**#id_etablissement, #id_jeu**)
- INTERESSER (**#id_joueur, #id_centre_interet**)
- CLASSER (**#id_jeu, #id_typologie**)
- INCLURE (**#id_partie, #id_jeu**)
- LIRE (**#id_utilisateur, #id_message**)

### Entités Doctrine

UTILISATEUR devient une classe `User`. `Player`, `Professional` et `Administrator` ne sont pas des sous-classes : ce sont trois entités reliées à `User` par une relation OneToOne optionnelle, pour qu'un compte puisse être joueur et professionnel à la fois. Symfony garde ainsi un seul fournisseur d'utilisateurs. Les relations sont écrites du côté propriétaire, celui qui porte la clé étrangère.

Ce tableau décrit la cible. Dans `api/src/Entity`, seules `User`, `Game` et `RefreshToken` existent aujourd'hui. `User.city` est une chaîne : elle devra devenir une relation vers `City`, comme le prévoit le MCD.

| Entité MCD | Classe | Relations |
|:--------|:-------|:------------------|
| UTILISATEUR | User | Aucune |
| JOUEUR | Player | OneToOne User (user); ManyToOne City (city); ManyToMany GameType (favoriteTypes); ManyToMany Game (favoriteGames); ManyToMany Interest (interests) |
| PROFESSIONNEL | Professional | OneToOne User (user) |
| ADMINISTRATEUR | Administrator | OneToOne User (user) |
| VILLE | City | Aucune |
| TYPOLOGIE | GameType | Aucune |
| CENTRE_INTERET | Interest | Aucune |
| JEU | Game | ManyToOne Player (suggestedBy, nullable); ManyToMany GameType (types). Attributs minPlayers, maxPlayers, durationMinutes, difficulty, imageUrl déjà présents |
| PARTIE | GameSession | ManyToOne City (homeCity, nullable); ManyToOne Venue (venue, nullable); ManyToOne User (host); ManyToMany Game (games) |
| MESSAGE | Message | ManyToOne GameSession (gameSession); ManyToOne User (sender); ManyToMany User (readBy) |
| INVITATION | Invitation | ManyToOne GameSession (gameSession); ManyToOne Player (invitedPlayer, nullable) |
| AVIS_JEU | GameReview | ManyToOne Player (player); ManyToOne Game (game); ManyToOne GameSession (gameSession) |
| AVIS_ETABLISSEMENT | VenueReview | ManyToOne Player (player); ManyToOne Venue (venue); ManyToOne GameSession (gameSession) |
| AVIS_JOUEUR | PlayerReview | ManyToOne Player (author); ManyToOne Player (reviewedPlayer); ManyToOne GameSession (gameSession) |
| NOTIFICATION | Notification | ManyToOne User (recipient) |
| ETABLISSEMENT | Venue | ManyToOne City (city); ManyToOne VenueType (venueType); ManyToOne Professional (manager, nullable); ManyToMany VenueService (services); ManyToMany Game (games) |
| TYPE_ETABLISSEMENT | VenueType | Aucune |
| SERVICE | VenueService | Aucune |
| HORAIRE | OpeningHour | ManyToOne Venue (venue) |
| PHOTO | VenuePhoto | ManyToOne Venue (venue) |
| EVENEMENT | Event | ManyToOne Venue (venue) |
| PUBLICATION | VenuePost | ManyToOne Venue (venue) |
| ARTICLE | Article | ManyToOne Game (game, nullable); ManyToOne Administrator (author) |
| PAGE | Page | Aucune |
| JOURNAL | AuditLog | ManyToOne User (user) |
| CONSENTEMENT | Consent | ManyToOne Player (player) |
| SIGNALEMENT | Report | ManyToOne User (reporter); ManyToOne Administrator (handledBy, nullable); ManyToOne GameReview, VenueReview, PlayerReview, GameSession or Player (target, all nullable) |
| PARTICIPER | Participation | ManyToOne Player; ManyToOne GameSession; contrainte d'unicité sur le couple |

Dans le PRD, la messagerie de la rencontre fait partie du lancement : les tables MESSAGE et leur lien avec PARTIE sont à créer au lancement. Les avis sont en P1. Les notifications dans l'application sont décidées en P1, avec la PWA ; en P0, les notifications sont envoyées par email, y compris pour les nouveaux messages.

## 5. Hypothèses et règles à valider

### Hypothèses

- Avec l'espace professionnel complet (P1), la limite de quatre publications par mois s'applique à tous les établissements. Elle sera levée avec un abonnement payant, prévu plus tard. Les événements sont illimités.
- L'équipe Ludmigo crée les fiches des établissements sans compte. Une fiche est rattachée à un compte professionnel après validation du SIRET.
- Un organisateur professionnel n'est pas noté comme joueur. Son établissement peut recevoir un avis.

### Règles à valider

- [ ] Rattachement d'une fiche créée par l'équipe : la validation du SIRET est-elle automatique ou manuelle ?
- [ ] Un joueur a au plus dix jeux favoris (E2-S6) : règle absente du MCD, à porter par une contrainte applicative.

### Reporté après le lancement

- Abonnements, factures, codes promo et chèques cadeaux. La limite de publications sera levée avec l'abonnement payant.
- Missions, points et catalogue de cadeaux.
- Duo de joueurs.

### Laissé hors du MCD

- **Calculable** : notes moyennes, statistiques, coordonnées GPS déduites de l'adresse.
- **Technique, à ajouter au MPD** : jeton des liens d'invitation, abonnements aux notifications push.
- **Géré ailleurs** : commissions d'affiliation, statistiques de trafic.
- **Stockage non demandé** : formulaire de contact. Le CDC décrit l'envoi, pas la conservation.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# MCD Ludmigo

Ludmigo is modelled with 30 entities and 61 associations for a fully free launch. The model is based on the specifications (CDC) and the business plan (BP) of May 2019, completed by Maxime's decisions of 22 December 2026 and 26 December 2026.

## Decisions taken

| Topic | Decision | Effect on the MCD |
|:-------|:-------------|:-------------|
| Subscriptions | No subscription or plan at launch | Plans, subscriptions, invoices, promo codes and gift cards removed |
| Points and gifts | Not at launch | Missions, points and gift catalogue removed |
| Duo | No duo. Each person signs up with their own account | Association between two players removed |
| Venue without account | Allowed on the map, visible from creation. Created by the team, attached to a professional account after SIRET validation (26/12/2026) | A venue may have no manager. SIRET attribute added to ETABLISSEMENT |
| Several venues | Allowed for one professional | GERER becomes 0,n |
| A professional's games | Allowed, in addition to events | ORGANISER starts from UTILISATEUR |
| Games in a session | Zero, one or several | INCLURE is 0,n |
| Game types | One or several | CLASSER becomes 1,n |
| Interests | Separate from game types | New entity CENTRE_INTERET |
| Suggested game | Visible after validation | New status in JEU |
| Game attributes | Minimum and maximum players, duration, difficulty, image, as in the code | JEU extended |
| Reviews of players | All participants can be rated | New entity AVIS_JOUEUR |
| Reviews of a game or a venue | Several over time, each linked to the session in which the player took part | New entities AVIS_JEU and AVIS_ETABLISSEMENT, associations FONDER_JEU and FONDER_LIEU |
| Messaging | Kept: a "group" channel and a "private" channel | Channel in MESSAGE. Group conversation and organiser-venue messaging at launch (PRD, plan, epic E13) |
| Place of a session | Always one place, exactly one: a venue at launch; a home of a private host is planned for later (out of scope) | Constraint. ACCUEILLIR and LOCALISER unchanged; LOCALISER is planned for later |
| Invitations | To a registered player, or by email to a future player | New entity INVITATION |
| Blog | Team only | REDIGER starts from ADMINISTRATEUR |
| Publications | Four per month with the full professional area (P1). Limit lifted with a paid subscription, planned later | Constraint, no change in cardinality |
| Google or Facebook sign-in | Removed from scope (PRD and epics) | id_google and id_facebook removed |
| Home address | Erased 30 days after the session | Processing rule |
| Accounts | One account can be a player and a professional. Roles are no longer exclusive | UTILISATEUR links to JOUEUR, PROFESSIONNEL and ADMINISTRATEUR through three one-to-one associations (ETRE_*), replacing the /XT\ inheritance |
| GDPR consent | The date and version of the accepted text are kept | New entity CONSENTEMENT; booleans consent_rgpd and consent_newsletter removed from JOUEUR |
| Reply to a review | A venue replies once to each review | Attributes reponse_etablissement and date_reponse_etablissement on AVIS_ETABLISSEMENT |
| Reports | At launch: a report on a review, a player or a session | New entity SIGNALEMENT; associations SIGNALER, TRAITER and VISER_* |
| Cancellation | A session can be cancelled; its status becomes "cancelled" | Attribute statut_partie on PARTIE |
| Recurring evenings and beginners | Added to the model | Attribute regle_recurrence on EVENEMENT; debutants_bienvenus on PARTIE |
| Read notifications | Each notification can be marked as read | Attribute lue on NOTIFICATION |
| Leaving a session | The participation is deleted | No "left" status; no review of that session afterwards |
| Invitations | Only the organiser sends an invitation | Constraint, no change in cardinality |
| Invitee email | Erased 30 days after the session | Processing rule |
| Visibility of player ratings | Author, rated player and administrator only | Constraint |
| Visible players on the map (E3-S6) | Player's choice, to validate against GDPR | Attribute visible_carte on JOUEUR |
| Venue, event or correction suggestions (E3-S7, E3-S8) | Proposed by a logged-in player, validated by the team | Entity SUGGESTION, linked to ETABLISSEMENT or EVENEMENT |
| Claiming an existing venue (E9-S11) | Request from an account, handled by the team after SIRET validation | Entity REVENDICATION with status |
| Occurrences of a recurring evening (E9-S9) | Each occurrence is a meetup that can be joined | Association GENERER between EVENEMENT and PARTIE |
| Venue coordinates (E3-S1, E4-S1) | Stored, because area search cannot compute them on every request (to validate) | latitude and longitude on ETABLISSEMENT |
| Hiding moderated content (E15-S3) | An administrator hides a review, a post or an article | Attribute statut_visibilite |
| Article media (E11-S1) | Photos, videos and infographics | Entity MEDIA linked to ARTICLE |
| Link to the external group (E13-S3) | Optional link for each meetup | Attribute lien_groupe on PARTIE |
| Account deletion (E1-S4) | Soft deletion, as in docs/03 | Attribute date_suppression on UTILISATEUR |
| Password reset (E1-S1) | Technical token | Outside the MCD, to add to the MPD |
| Page 46 of the CDC | Lost | Professional specifications remain partial |

## 1. MCD in Mocodo syntax

The MCD is split into twelve views, one per domain. An entity already described is only referred to by its identifier. Each block is pasted as is into Mocodo, which writes the cardinalities `0N` for 0,n and `11` for 1,1.

### Players and games

![Players and games](mcd/1-joueurs-et-jeux.png)

```
:
:
INTERESSER, 0N JOUEUR, 0N CENTRE_INTERET
CENTRE_INTERET: id_centre_interet, nom_centre_interet
:

VILLE: id_ville, nom_ville
HABITER, 11 JOUEUR, 0N VILLE
JOUEUR: id_joueur, pseudonyme, civilite, nom, prenom, date_naissance, biographie, photo_profil, visible_carte
PREFERER, 0N JOUEUR, 0N TYPOLOGIE
TYPOLOGIE: id_typologie, nom_typologie

:
AIMER, 0N JOUEUR, 0N JEU
SUGGERER, 0N JOUEUR, 01 JEU
:
CLASSER, 1N JEU, 0N TYPOLOGIE

:
:
JEU: id_jeu, nom_jeu, description_jeu, regles, lien_achat, statut_jeu, nb_joueurs_min, nb_joueurs_max, duree_minutes, difficulte, image_jeu
:
:
```

### Sessions

![Sessions](mcd/2-parties.png)

```
UTILISATEUR: id_utilisateur, email, mot_de_passe, date_suppression
ORGANISER, 0N UTILISATEUR, 11 PARTIE
:
INCLURE, 0N PARTIE, 0N JEU
JEU: id_jeu

JOUEUR: id_joueur
PARTICIPER, 0N JOUEUR, 0N PARTIE: statut_participation
PARTIE: id_partie, titre_partie, description_partie, date_heure_partie, nb_joueurs, mode_validation, adresse_domicile, statut_partie, debutants_bienvenus, lien_groupe
LOCALISER, 01 PARTIE, 0N VILLE
VILLE: id_ville

:
:
:
ACCUEILLIR, 0N ETABLISSEMENT, 01 PARTIE
ETABLISSEMENT: id_etablissement, nom_etablissement, adresse, siret, description_univers, latitude, longitude
```

### Session messaging

![Session messaging](mcd/3-messagerie.png)

```
:
ENVOYER, 0N UTILISATEUR, 11 MESSAGE
:
:
:

UTILISATEUR: id_utilisateur
LIRE, 0N UTILISATEUR, 0N MESSAGE
MESSAGE: id_message, contenu_message, date_envoi, canal_message
CONTENIR, 0N PARTIE, 11 MESSAGE
PARTIE: id_partie
```

### Invitations

![Invitations](mcd/4-invitations.png)

```
JOUEUR: id_joueur
RECEVOIR, 0N JOUEUR, 01 INVITATION
INVITATION: id_invitation, email_invite, date_invitation, statut_invitation
LANCER, 0N PARTIE, 11 INVITATION
PARTIE: id_partie
```

### Reviews of games and venues

![Reviews of games and venues](mcd/5-avis-jeux-et-lieux.png)

```
JEU: id_jeu
EVALUER, 11 AVIS_JEU, 0N JEU
AVIS_JEU: id_avis_jeu, note_jeu, commentaire_jeu, date_avis_jeu, statut_visibilite
DONNER, 0N JOUEUR, 11 AVIS_JEU
PARTIE: id_partie
FONDER_JEU, 0N PARTIE, 11 AVIS_JEU

ETABLISSEMENT: id_etablissement
CRITIQUER, 11 AVIS_ETABLISSEMENT, 0N ETABLISSEMENT
AVIS_ETABLISSEMENT: id_avis_etablissement, note_etablissement, commentaire_etablissement, date_avis_etablissement, reponse_etablissement, date_reponse_etablissement, statut_visibilite
DEPOSER, 0N JOUEUR, 11 AVIS_ETABLISSEMENT
FONDER_LIEU, 0N PARTIE, 11 AVIS_ETABLISSEMENT
JOUEUR: id_joueur
```

### Player reviews

![Player reviews](mcd/5b-avis-joueurs.png)

```
PARTIE: id_partie
SUIVRE, 11 AVIS_JOUEUR, 0N PARTIE
AVIS_JOUEUR: id_avis_joueur, note_joueur, commentaire_joueur, date_avis_joueur, statut_visibilite
EMETTRE, 0N JOUEUR, 11 AVIS_JOUEUR
:

:
:
:
NOTER, 11 AVIS_JOUEUR, 0N JOUEUR
JOUEUR: id_joueur
```

### Venue profile

![Venue profile](mcd/6-fiche-etablissement.png)

```
VILLE: id_ville
SITUER, 11 ETABLISSEMENT, 0N VILLE
:
PROPOSER, 0N ETABLISSEMENT, 0N SERVICE
SERVICE: id_service, nom_service

TYPE_ETABLISSEMENT: id_type, nom_type
CATEGORISER, 11 ETABLISSEMENT, 0N TYPE_ETABLISSEMENT
ETABLISSEMENT: id_etablissement
OUVRIR, 0N ETABLISSEMENT, 11 HORAIRE
HORAIRE: id_horaire, jour, heure_ouverture, heure_fermeture

PROFESSIONNEL: id_professionnel
GERER, 0N PROFESSIONNEL, 01 ETABLISSEMENT
:
ILLUSTRER, 0N ETABLISSEMENT, 11 PHOTO
PHOTO: id_photo, fichier
```

### Venue activity

![Venue activity](mcd/7-activite-etablissement.png)

```
:
:
:
PROGRAMMER, 0N ETABLISSEMENT, 11 EVENEMENT
GENERER, 0N EVENEMENT, 01 PARTIE
PARTIE: id_partie
EVENEMENT: id_evenement, titre_evenement, date_heure_evenement, description_evenement, regle_recurrence

JEU: id_jeu
DISPOSER, 0N ETABLISSEMENT, 0N JEU
ETABLISSEMENT: id_etablissement
PUBLIER, 0N ETABLISSEMENT, 11 PUBLICATION
PUBLICATION: id_publication, contenu_publication, date_publication, statut_visibilite
```

### Accounts and content

![Accounts and content](mcd/8-comptes-et-contenus.png)

```
NOTIFICATION: id_notification, type_notification, contenu_notification, date_notification, lue
AVERTIR, 0N UTILISATEUR, 11 NOTIFICATION
UTILISATEUR: id_utilisateur
TRACER, 0N UTILISATEUR, 11 JOURNAL
JOURNAL: id_journal, action, element_concerne, date_action

:
:
ETRE_JOUEUR, 01 UTILISATEUR, 11 JOUEUR
ETRE_PROFESSIONNEL, 01 UTILISATEUR, 11 PROFESSIONNEL
ETRE_ADMINISTRATEUR, 01 UTILISATEUR, 11 ADMINISTRATEUR
:
:

JOUEUR: id_joueur, pseudonyme, civilite, nom, prenom, date_naissance, biographie, photo_profil
:
PROFESSIONNEL: id_professionnel
:
CONSENTIR, 0N JOUEUR, 11 CONSENTEMENT
CONSENTEMENT: id_consentement, type_consentement, version_texte, date_consentement, accord
ADMINISTRATEUR: id_administrateur, droits

PAGE: id_page, titre_page, contenu_page
JEU: id_jeu
MENTIONNER, 01 ARTICLE, 0N JEU
ARTICLE: id_article, titre_article, contenu_article, date_article
REDIGER, 0N ADMINISTRATEUR, 11 ARTICLE
ACCOMPAGNER, 0N ARTICLE, 0N MEDIA
MEDIA: id_media, type_media, fichier
```

### Reports

![Reports](mcd/9-signalements.png)

```
UTILISATEUR: id_utilisateur
SIGNALER, 0N UTILISATEUR, 11 SIGNALEMENT
SIGNALEMENT: id_signalement, motif_signalement, date_signalement, statut_signalement
ADMINISTRATEUR: id_administrateur
TRAITER, 0N ADMINISTRATEUR, 01 SIGNALEMENT
VISER_AVIS_JEU, 0N SIGNALEMENT, 01 AVIS_JEU
AVIS_JEU: id_avis_jeu
VISER_AVIS_ETABLISSEMENT, 0N SIGNALEMENT, 01 AVIS_ETABLISSEMENT
AVIS_ETABLISSEMENT: id_avis_etablissement
VISER_AVIS_JOUEUR, 0N SIGNALEMENT, 01 AVIS_JOUEUR
AVIS_JOUEUR: id_avis_joueur
VISER_PARTIE, 0N SIGNALEMENT, 01 PARTIE
PARTIE: id_partie
VISER_JOUEUR, 0N SIGNALEMENT, 01 JOUEUR
JOUEUR: id_joueur
VISER_ETABLISSEMENT, 0N SIGNALEMENT, 01 ETABLISSEMENT
ETABLISSEMENT: id_etablissement
VISER_JEU, 0N SIGNALEMENT, 01 JEU
JEU: id_jeu
VISER_EVENEMENT, 0N SIGNALEMENT, 01 EVENEMENT
EVENEMENT: id_evenement
```

### Suggestions and corrections

![Suggestions and corrections](mcd/10-suggestions.png)

```
JOUEUR: id_joueur
FORMULER, 0N JOUEUR, 11 SUGGESTION
SUGGESTION: id_suggestion, type_suggestion, contenu_suggestion, date_suggestion, statut_suggestion
CONCERNER_LIEU, 0N ETABLISSEMENT, 01 SUGGESTION
ETABLISSEMENT: id_etablissement
CONCERNER_EVENEMENT, 0N EVENEMENT, 01 SUGGESTION
EVENEMENT: id_evenement
VALIDER_SUGGESTION, 0N ADMINISTRATEUR, 01 SUGGESTION
ADMINISTRATEUR: id_administrateur
```

### Claiming a venue

![Claiming a venue](mcd/11-revendication.png)

```
UTILISATEUR: id_utilisateur
DEMANDER, 0N UTILISATEUR, 11 REVENDICATION
REVENDICATION: id_revendication, date_demande, statut_revendication
REVENDIQUER, 0N ETABLISSEMENT, 11 REVENDICATION
ETABLISSEMENT: id_etablissement
VALIDER_REVENDICATION, 0N ADMINISTRATEUR, 01 REVENDICATION
ADMINISTRATEUR: id_administrateur
```

## Constraints the schema does not show

- A session has exactly one place: either a venue (ACCUEILLIR), or a private host's home (LOCALISER). For a home, the address and the city are mandatory. At launch, a session takes place in a venue; the home is planned for later (out of scope).
- Only a player or a professional organises a session, not an administrator.
- A professional only organises a session in a venue they manage.
- A player only rates another if both took part in the same session, as an accepted participant or as the organiser. A player cannot rate themselves.
- A review of a game or a venue is linked to a session in which the player took part as an accepted participant or as the organiser. A review of a venue is only possible for a session held at that venue.
- A player gives only one review per game and per session, and only one review of a venue per session.
- The "group" channel is reserved to the organiser and accepted participants.
- The "private" channel is reserved to the organiser and the professional who manages the venue.
- An invitation targets a registered player or an email address. It is attached to the player as soon as their account is created.
- Only validated games appear in the catalogue.
- With the full professional area (P1), a venue publishes four posts per month at most. This limit will be lifted with a paid subscription, planned later. Events remain unlimited.
- A home address is erased 30 days after the session.
- An account has a hashed password.
- Leaving a session deletes the participation: the player can no longer review that session.
- Only the organiser sends an invitation.
- The email of an invitee who does not sign up is erased 30 days after the session.
- A review of a player is visible only to its author, the rated player and the administrator.
- A venue replies at most once to each review.
- A session can be cancelled; it then keeps the status "cancelled".
- A consent is kept with the version of the accepted text and its date.
- A report targets at most one review, one player or one session.

## 2. Data dictionary

The Source column gives the page of the CDC or the BP. "Déduit" (derived) marks data missing from the documents but required by the described operation. "Technique" marks an identifier. A date marks a decision by Maxime. "Code existant" (existing code) marks a field already present in the API.

### UTILISATEUR (USER)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_utilisateur | Account identifier | Yes | Technical |
| email | Login address | Yes | CDC 33, 42 |
| mot_de_passe | Hashed password | Yes | CDC 33, 42 |

### JOUEUR (PLAYER)

Attached to UTILISATEUR through ETRE_JOUEUR (one-to-one).

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_joueur | Player identifier | Yes | Technical |
| pseudonyme | Public and login name | Yes | CDC 42 |
| civilite | Madam or Sir | Yes | CDC 33 |
| nom | Family name | Yes | CDC 33 |
| prenom | First name | Yes | CDC 33 |
| date_naissance | Date of birth | Yes | CDC 33 |
| biographie | Free presentation | No | CDC 42 |
| photo_profil | Photo or avatar | No | CDC 42 |

### PROFESSIONNEL (PROFESSIONAL)

Entity with one attribute, its identifier. It is attached to UTILISATEUR through ETRE_PROFESSIONNEL (one-to-one).

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_professionnel | Professional identifier | Yes | Technical |

### ADMINISTRATEUR (ADMINISTRATOR)

Attached to UTILISATEUR through ETRE_ADMINISTRATEUR (one-to-one).

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_administrateur | Administrator identifier | Yes | Technical |
| droits | Rights in the back office | Yes | CDC 21 |

### VILLE (CITY)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_ville | City identifier | Yes | Technical |
| nom_ville | City name | Yes | CDC 33, 43 |

### TYPOLOGIE (GAME TYPE)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_typologie | Identifier of the play style | Yes | Technical |
| nom_typologie | Strategy, dice, cards, board, mood... | Yes | CDC 33, 43 |

### CENTRE_INTERET (INTEREST)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_centre_interet | Interest identifier | Yes | Technical |
| nom_centre_interet | E.g. cinema, sport, music | Yes | CDC 42 |

### JEU (GAME)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_jeu | Game identifier | Yes | Technical |
| nom_jeu | Game name | Yes | CDC 43 |
| description_jeu | Game presentation | No | CDC 44 |
| regles | Rules explanation | No | CDC 44 |
| lien_achat | Affiliate "Buy this game" link | No | CDC 43, BP 4 |
| statut_jeu | To validate, validated or refused | Yes | Validated on 22/12/2026 |
| nb_joueurs_min | Minimum number of players | Yes | Existing code (Game.php) |
| nb_joueurs_max | Maximum number of players | Yes | Existing code (Game.php) |
| duree_minutes | Indicative duration in minutes | No | Existing code (Game.php) |
| difficulte | Level: beginner, intermediate or expert | Yes | Existing code (GameDifficulty) |
| image_jeu | Address of the game image | No | Existing code (Game.php) |

### PARTIE (SESSION)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_partie | Session identifier | Yes | Technical |
| titre_partie | E.g. "Werewolf night!" | Yes | CDC 34 |
| description_partie | Presentation text | No | CDC 35 |
| date_heure_partie | Start date and time | Yes | CDC 34, 43 |
| nb_joueurs | Planned number of players | Yes | CDC 34 |
| mode_validation | Automatic or manual | Yes | CDC 43 |
| statut_partie | Open or cancelled | Yes | Decided on 26/12/2026 |
| debutants_bienvenus | "Beginners welcome" badge shown on the session | No | Decided on 26/12/2026 |
| adresse_domicile | Exact address if the session takes place at the host's home. Never displayed, erased 30 days after the session. Mandatory for a session at home | No | CDC 21, 43 |

### MESSAGE

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_message | Message identifier | Yes | Technical |
| contenu_message | Message text | Yes | CDC 45 |
| date_envoi | Date and time sent | Yes | Derived |
| canal_message | Group, or private between the organiser and the venue | Yes | Validated on 22/12/2026 |

### INVITATION

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_invitation | Invitation identifier | Yes | Technical |
| email_invite | Email of the invitee if they have no account yet | No | Validated on 22/12/2026 |
| date_invitation | Date sent | Yes | Derived |
| statut_invitation | Sent, accepted or refused | Yes | Derived |

### AVIS_JEU (GAME REVIEW)

Linked to the session in which the player played the game (FONDER_JEU).

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_avis_jeu | Review identifier | Yes | Technical |
| note_jeu | Star rating | Yes | CDC 45 |
| commentaire_jeu | Review text | No | CDC 45 |
| date_avis_jeu | Review date | Yes | Derived |

### AVIS_ETABLISSEMENT (VENUE REVIEW)

Linked to the session held at the venue (FONDER_LIEU).

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_avis_etablissement | Review identifier | Yes | Technical |
| note_etablissement | Star rating | Yes | CDC 45 |
| commentaire_etablissement | Review text | No | CDC 45 |
| date_avis_etablissement | Review date | Yes | Derived |
| reponse_etablissement | Venue reply, one per review | No | Decided on 26/12/2026 |
| date_reponse_etablissement | Reply date | No | Derived |

### AVIS_JOUEUR (PLAYER REVIEW)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_avis_joueur | Review identifier | Yes | Technical |
| note_joueur | Star rating | Yes | CDC 45 |
| commentaire_joueur | Review text | No | CDC 45 |
| date_avis_joueur | Review date | Yes | Derived |

### NOTIFICATION

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_notification | Notification identifier | Yes | Technical |
| type_notification | New session, validation, event, conversation, news | Yes | CDC 45 |
| contenu_notification | Displayed text | Yes | CDC 36 |
| date_notification | Date issued | Yes | Derived |
| lue | Read by its recipient | Yes | Decided on 26/12/2026 |

### ETABLISSEMENT (VENUE)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_etablissement | Venue identifier | Yes | Technical |
| nom_etablissement | Trading name | Yes | CDC 34 |
| adresse | Number and street | Yes | CDC 10, 43 |
| siret | SIRET number, required to attach the page to a professional account | No (required at attachment) | Decided on 26/12/2026 |
| description_univers | Showcase of the venue's atmosphere | No | CDC 11 |

### TYPE_ETABLISSEMENT (VENUE TYPE)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_type | Type identifier | Yes | Technical |
| nom_type | Bar / café / restaurant, game bar, playful association | Yes | CDC 32 |

### SERVICE

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_service | Service identifier | Yes | Technical |
| nom_service | Service offered by the venue | Yes | CDC 44 |

### HORAIRE (OPENING HOUR)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_horaire | Time slot identifier | Yes | Technical |
| jour | Day of the week | Yes | Derived |
| heure_ouverture | Start of the slot | Yes | CDC 44 |
| heure_fermeture | End of the slot | Yes | CDC 44 |

### PHOTO

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_photo | Photo identifier | Yes | Technical |
| fichier | Image file | Yes | CDC 11 |

### EVENEMENT (EVENT)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_evenement | Event identifier | Yes | Technical |
| titre_evenement | E.g. "Blind test night!" | Yes | CDC 34 |
| date_heure_evenement | Start date and time | Yes | CDC 34 |
| description_evenement | Promotional text | No | CDC 47 |
| regle_recurrence | Repeat rule, for example "every Thursday" | No | Decided on 26/12/2026 |

### PUBLICATION (POST)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_publication | Post identifier | Yes | Technical |
| contenu_publication | Post text | Yes | CDC 47 |
| date_publication | Date published | Yes | Derived |

### ARTICLE

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_article | Article identifier | Yes | Technical |
| titre_article | Title | Yes | Derived |
| contenu_article | Text and media | Yes | CDC 20, 44 |
| date_article | Date published | Yes | Derived |

### PAGE

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_page | Page identifier | Yes | Technical |
| titre_page | Title | Yes | Derived |
| contenu_page | Editorial content | Yes | CDC 20, 42 |

### JOURNAL (AUDIT LOG)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_journal | Entry identifier | Yes | Technical |
| action | Addition, change or deletion | Yes | CDC 21 |
| element_concerne | Part of the site affected | Yes | CDC 21 |
| date_action | Date of the action | Yes | Derived |

### CONSENT (CONSENTEMENT)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_consentement | Consent identifier | Yes | Technical |
| type_consentement | GDPR or newsletter | Yes | CDC 33, 42 |
| version_texte | Version of the accepted text (terms, privacy policy) | Yes | Decided on 26/12/2026 |
| date_consentement | Date of consent or withdrawal | Yes | Decided on 26/12/2026 |
| accord | Consent given (true) or withdrawn (false) | Yes | Decided on 26/12/2026 |

### REPORT (SIGNALEMENT)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_signalement | Report identifier | Yes | Technical |
| motif_signalement | Reason given by the user | Yes | Decided on 26/12/2026 |
| date_signalement | Report date | Yes | Derived |
| statut_signalement | Open, handled or rejected | Yes | Derived |

### SUGGESTION

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_suggestion | Suggestion identifier | Yes | Technical |
| type_suggestion | Venue, event or correction | Yes | E3-S7, E3-S8 |
| contenu_suggestion | Proposed text | Yes | E3-S7, E3-S8 |
| date_suggestion | Suggestion date | Yes | Derived |
| statut_suggestion | Pending, validated or rejected | Yes | E3-S7 (validation by the team) |

### REVENDICATION (CLAIM)

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_revendication | Claim identifier | Yes | Technical |
| date_demande | Claim date | Yes | Derived |
| statut_revendication | Pending, validated, rejected or expired | Yes | E9-S11 |

### MEDIA

| Name | Description | Required | Source |
|:-----------|:----------------------|:-----|:------|
| id_media | Media identifier | Yes | Technical |
| type_media | Photo, video or infographic | Yes | E11-S1 |
| fichier | File or link | Yes | Technical |

### Added attributes (to validate)

| Entity | Attribute | Description | Source |
|:-----------|:----------------------|:-----|:------|
| JOUEUR | visible_carte | Visible on the player map | E3-S6 |
| UTILISATEUR | date_suppression | Soft-deletion date | E1-S4, docs/03 |
| ETABLISSEMENT | latitude, longitude | Coordinates for the map and area search | E3-S1, E4-S1 |
| PARTIE | lien_groupe | Link to the meetup's external group | E13-S3 |
| AVIS_JEU, AVIS_ETABLISSEMENT, AVIS_JOUEUR, PUBLICATION | statut_visibilite | Visible or hidden by an administrator | E15-S3 |

### Data carried by associations

| Name | Association | Description | Required | Source |
|:-----------|:------|:----------------|:-----|:------|
| statut_participation | PARTICIPER | Pending, accepted or refused | Yes | CDC 36, 43 |

## 3. Reading the associations

Check each sentence: if one is false, the cardinality is wrong too.

| Association | First reading | Second reading |
|:--------|:---------------|:---------------|
| HABITER | A player lives in a single city. (1,1) | A city has zero or more players. (0,n) |
| PREFERER | A player prefers zero or more play styles. (0,n) | A style is preferred by zero or more players. (0,n) |
| AIMER | A player has zero or more favourite games. (0,n) | A game is a favourite of zero or more players. (0,n) |
| SUGGERER | A player suggests zero or more games. (0,n) | A game has been suggested by one player at most. (0,1) |
| LOCALISER | A home session is located in a city. (0,1) | A city hosts zero or more home sessions. (0,n) |
| PARTICIPER | A player takes part in zero or more sessions. (0,n) | A session receives zero or more participation requests. (0,n) |
| CONTENIR | A session's conversation contains zero or more messages. (0,n) | A message belongs to a single session. (1,1) |
| ACCUEILLIR | A venue hosts zero or more sessions. (0,n) | A session takes place in one venue at most. (0,1) |
| SITUER | A venue is located in a single city. (1,1) | A city has zero or more venues. (0,n) |
| CATEGORISER | A venue has a single type. (1,1) | A type groups zero or more venues. (0,n) |
| PROPOSER | A venue offers zero or more services. (0,n) | A service is offered by zero or more venues. (0,n) |
| OUVRIR | A venue is open in zero or more time slots. (0,n) | A time slot concerns a single venue. (1,1) |
| ILLUSTRER | A venue is illustrated by zero or more photos. (0,n) | A photo illustrates a single venue. (1,1) |
| DISPOSER | A venue has zero or more games. (0,n) | A game is available in zero or more venues. (0,n) |
| PROGRAMMER | A venue schedules zero or more events. (0,n) | An event is scheduled by a single venue. (1,1) |
| PUBLIER | A venue publishes zero or more posts. (0,n) | A post comes from a single venue. (1,1) |
| AVERTIR | A user receives zero or more notifications. (0,n) | A notification is addressed to a single user. (1,1) |
| MENTIONNER | An article features one affiliated game at most. (0,1) | A game is featured in zero or more articles. (0,n) |
| TRACER | A user is the origin of zero or more audit entries. (0,n) | An audit entry concerns a single user. (1,1) |
| INTERESSER | A player has zero or more interests. (0,n) | An interest is shared by zero or more players. (0,n) |
| CLASSER | A game has one or more types. (1,n) | A type groups zero or more games. (0,n) |
| ORGANISER | A user, player or professional, organises zero or more sessions. (0,n) | A session is organised by a single user. (1,1) |
| INCLURE | A session includes zero or more games. (0,n) | A game is planned in zero or more sessions. (0,n) |
| ENVOYER | A user sends zero or more messages. (0,n) | A message is sent by a single user. (1,1) |
| LIRE | A user has read zero or more messages. (0,n) | A message has been read by zero or more users. (0,n) |
| LANCER | A session leads to zero or more invitations. (0,n) | An invitation concerns a single session. (1,1) |
| RECEVOIR | A player receives zero or more invitations. (0,n) | An invitation is attached to a player at most, once they have an account. (0,1) |
| DONNER | A player gives zero or more reviews of games. (0,n) | A game review is given by a single player. (1,1) |
| EVALUER | A review rates a single game. (1,1) | A game is rated by zero or more reviews. (0,n) |
| FONDER_JEU | A game review stems from a single session. (1,1) | A session may lead to zero or more game reviews. (0,n) |
| DEPOSER | A player leaves zero or more reviews of venues. (0,n) | A venue review is left by a single player. (1,1) |
| CRITIQUER | A review concerns a single venue. (1,1) | A venue is reviewed by zero or more reviews. (0,n) |
| FONDER_LIEU | A venue review stems from a single session. (1,1) | A session may lead to zero or more venue reviews. (0,n) |
| EMETTRE | A player issues zero or more reviews of other players. (0,n) | A player review is issued by a single player. (1,1) |
| NOTER | A review rates a single player. (1,1) | A player is rated by zero or more reviews. (0,n) |
| SUIVRE | A player review follows a single session. (1,1) | A session is followed by zero or more player reviews. (0,n) |
| GERER | A professional manages zero or more venues. (0,n) | A venue is managed by one professional at most. (0,1) |
| REDIGER | A team member writes zero or more articles. (0,n) | An article is written by a single team member. (1,1) |
| ETRE_JOUEUR | A user is a player at most. (0,1) | A player corresponds to a single user. (1,1) |
| ETRE_PROFESSIONNEL | A user is a professional at most. (0,1) | A professional corresponds to a single user. (1,1) |
| ETRE_ADMINISTRATEUR | A user is an administrator at most. (0,1) | An administrator corresponds to a single user. (1,1) |
| CONSENTIR | A player gives zero or more consents. (0,n) | A consent belongs to a single player. (1,1) |
| SIGNALER | A user issues zero or more reports. (0,n) | A report is issued by a single user. (1,1) |
| TRAITER | An administrator handles zero or more reports. (0,n) | A report is handled by one administrator at most. (0,1) |
| VISER_AVIS_JEU | A report targets one game review at most. (0,1) | A game review is the target of zero or more reports. (0,n) |
| VISER_AVIS_ETABLISSEMENT | A report targets one venue review at most. (0,1) | A venue review is the target of zero or more reports. (0,n) |
| VISER_AVIS_JOUEUR | A report targets one player review at most. (0,1) | A player review is the target of zero or more reports. (0,n) |
| VISER_PARTIE | A report targets one session at most. (0,1) | A session is the target of zero or more reports. (0,n) |
| VISER_JOUEUR | A report targets one player at most. (0,1) | A player is the target of zero or more reports. (0,n) |

UTILISATEUR can be a player, a professional and an administrator at once: each role is a one-to-one association (ETRE_*), so an account can hold several roles.

## 4. MLD and Doctrine entities

### MLD

The primary key is in bold. The # sign marks a foreign key. The question mark marks an optional foreign key.

- UTILISATEUR (**id_utilisateur**, email, mot_de_passe)
- JOUEUR (**id_joueur**, #id_utilisateur, pseudonyme, civilite, nom, prenom, date_naissance, biographie, photo_profil, #id_ville)
- PROFESSIONNEL (**id_professionnel**, #id_utilisateur)
- ADMINISTRATEUR (**id_administrateur**, #id_utilisateur, droits)
- VILLE (**id_ville**, nom_ville)
- TYPOLOGIE (**id_typologie**, nom_typologie)
- CENTRE_INTERET (**id_centre_interet**, nom_centre_interet)
- JEU (**id_jeu**, nom_jeu, description_jeu, regles, lien_achat, statut_jeu, nb_joueurs_min, nb_joueurs_max, duree_minutes, difficulte, image_jeu, #id_joueur_suggereur?)
- PARTIE (**id_partie**, titre_partie, description_partie, date_heure_partie, nb_joueurs, mode_validation, adresse_domicile, statut_partie, debutants_bienvenus, #id_ville?, #id_etablissement?, #id_organisateur)
- MESSAGE (**id_message**, contenu_message, date_envoi, canal_message, #id_partie, #id_expediteur)
- INVITATION (**id_invitation**, email_invite, date_invitation, statut_invitation, #id_partie, #id_joueur_invite?)
- AVIS_JEU (**id_avis_jeu**, note_jeu, commentaire_jeu, date_avis_jeu, #id_joueur, #id_jeu, #id_partie)
- AVIS_ETABLISSEMENT (**id_avis_etablissement**, note_etablissement, commentaire_etablissement, date_avis_etablissement, reponse_etablissement?, date_reponse_etablissement?, #id_joueur, #id_etablissement, #id_partie)
- AVIS_JOUEUR (**id_avis_joueur**, note_joueur, commentaire_joueur, date_avis_joueur, #id_auteur, #id_joueur_note, #id_partie)
- NOTIFICATION (**id_notification**, type_notification, contenu_notification, date_notification, lue, #id_destinataire)
- ETABLISSEMENT (**id_etablissement**, nom_etablissement, adresse, siret?, description_univers, #id_ville, #id_type, #id_professionnel?)
- TYPE_ETABLISSEMENT (**id_type**, nom_type)
- SERVICE (**id_service**, nom_service)
- HORAIRE (**id_horaire**, jour, heure_ouverture, heure_fermeture, #id_etablissement)
- PHOTO (**id_photo**, fichier, #id_etablissement)
- EVENEMENT (**id_evenement**, titre_evenement, date_heure_evenement, description_evenement, regle_recurrence?, #id_etablissement)
- PUBLICATION (**id_publication**, contenu_publication, date_publication, #id_etablissement)
- ARTICLE (**id_article**, titre_article, contenu_article, date_article, #id_jeu?, #id_auteur)
- PAGE (**id_page**, titre_page, contenu_page)
- JOURNAL (**id_journal**, action, element_concerne, date_action, #id_utilisateur)
- CONSENTEMENT (**id_consentement**, type_consentement, version_texte, date_consentement, accord, #id_joueur)
- SIGNALEMENT (**id_signalement**, motif_signalement, date_signalement, statut_signalement, #id_utilisateur, #id_administrateur?, #id_avis_jeu?, #id_avis_etablissement?, #id_avis_joueur?, #id_partie?, #id_joueur_vise?)
- PREFERER (**#id_joueur, #id_typologie**)
- AIMER (**#id_joueur, #id_jeu**)
- PARTICIPER (**#id_joueur, #id_partie**, statut_participation)
- PROPOSER (**#id_etablissement, #id_service**)
- DISPOSER (**#id_etablissement, #id_jeu**)
- INTERESSER (**#id_joueur, #id_centre_interet**)
- CLASSER (**#id_jeu, #id_typologie**)
- INCLURE (**#id_partie, #id_jeu**)
- LIRE (**#id_utilisateur, #id_message**)

### Doctrine entities

UTILISATEUR becomes a `User` class. `Player`, `Professional` and `Administrator` are not subclasses: they are three entities linked to `User` by an optional OneToOne relation, so that one account can be both a player and a professional. Symfony thus keeps a single user provider. Relations are written on the owning side, the one that holds the foreign key.

This table describes the target. In `api/src/Entity`, only `User`, `Game` and `RefreshToken` exist today. `User.city` is a string: it will have to become a relation to `City`, as the MCD foresees.

| MCD entity | Class | Relations |
|:--------|:-------|:------------------|
| UTILISATEUR | User | None |
| JOUEUR | Player | OneToOne User (user); ManyToOne City (city); ManyToMany GameType (favoriteTypes); ManyToMany Game (favoriteGames); ManyToMany Interest (interests) |
| PROFESSIONNEL | Professional | OneToOne User (user) |
| ADMINISTRATEUR | Administrator | OneToOne User (user) |
| VILLE | City | None |
| TYPOLOGIE | GameType | None |
| CENTRE_INTERET | Interest | None |
| JEU | Game | ManyToOne Player (suggestedBy, nullable); ManyToMany GameType (types). Attributes minPlayers, maxPlayers, durationMinutes, difficulty, imageUrl already present |
| PARTIE | GameSession | ManyToOne City (homeCity, nullable); ManyToOne Venue (venue, nullable); ManyToOne User (host); ManyToMany Game (games) |
| MESSAGE | Message | ManyToOne GameSession (gameSession); ManyToOne User (sender); ManyToMany User (readBy) |
| INVITATION | Invitation | ManyToOne GameSession (gameSession); ManyToOne Player (invitedPlayer, nullable) |
| AVIS_JEU | GameReview | ManyToOne Player (player); ManyToOne Game (game); ManyToOne GameSession (gameSession) |
| AVIS_ETABLISSEMENT | VenueReview | ManyToOne Player (player); ManyToOne Venue (venue); ManyToOne GameSession (gameSession) |
| AVIS_JOUEUR | PlayerReview | ManyToOne Player (author); ManyToOne Player (reviewedPlayer); ManyToOne GameSession (gameSession) |
| NOTIFICATION | Notification | ManyToOne User (recipient) |
| ETABLISSEMENT | Venue | ManyToOne City (city); ManyToOne VenueType (venueType); ManyToOne Professional (manager, nullable); ManyToMany VenueService (services); ManyToMany Game (games) |
| TYPE_ETABLISSEMENT | VenueType | None |
| SERVICE | VenueService | None |
| HORAIRE | OpeningHour | ManyToOne Venue (venue) |
| PHOTO | VenuePhoto | ManyToOne Venue (venue) |
| EVENEMENT | Event | ManyToOne Venue (venue) |
| PUBLICATION | VenuePost | ManyToOne Venue (venue) |
| ARTICLE | Article | ManyToOne Game (game, nullable); ManyToOne Administrator (author) |
| PAGE | Page | None |
| JOURNAL | AuditLog | ManyToOne User (user) |
| CONSENTEMENT | Consent | ManyToOne Player (player) |
| SIGNALEMENT | Report | ManyToOne User (reporter); ManyToOne Administrator (handledBy, nullable); ManyToOne GameReview, VenueReview, PlayerReview, GameSession or Player (target, all nullable) |
| PARTICIPER | Participation | ManyToOne Player; ManyToOne GameSession; uniqueness constraint on the pair |

In the PRD, meetup messaging is part of P0: the MESSAGE tables and their link to SESSION must be created at launch. Reviews are in P1. In-app notifications are decided for P1, with the PWA; in P0, notifications are sent by email, including new messages.

## 5. Assumptions and rules to validate

### Assumptions

- With the full professional area (P1), the limit of four posts per month applies to all venues. It will be lifted with a paid subscription, planned later. Events are unlimited.
- The Ludmigo team creates the pages of venues without an account. A page is attached to a professional account after SIRET validation.
- A professional organiser is not rated as a player. Their venue may receive a review.

### Rules to validate

- [ ] Attaching a page created by the team: is SIRET validation automatic or manual?
- [ ] A player has at most ten favourite games (E2-S6): rule missing from the MCD, to be enforced in the application.

### Postponed after launch

- Subscriptions, invoices, promo codes and gift cards. The post limit will be lifted with the paid subscription.
- Missions, points and gift catalogue.
- Player duo.

### Left out of the MCD

- **Computed**: average ratings, statistics, GPS coordinates derived from the address.
- **Technical, to add to the MPD**: invitation link token, push notification subscriptions.
- **Handled elsewhere**: affiliate commissions, traffic statistics.
- **Storage not requested**: contact form. The CDC describes sending, not retention.
