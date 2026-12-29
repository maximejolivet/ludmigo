# Tableau Kanban

**En bref** : le travail circule en continu, sans sprint. Limite : 2 cartes « En cours » par personne. Une carte finie passe avant une carte commencée. Revue hebdo de 30 minutes.

## Principe

Le travail circule en continu sur un tableau. Pas de sprints fixes. Une carte démarre quand une place se libère. On limite le travail en cours, pour finir ce qui est commencé avant d'ouvrir autre chose.

## Tableau

| Colonne | Ce que ça veut dire | Règle d'entrée |
| --- | --- | --- |
| **Backlog** | Stories des epics, pas encore préparées | Story listée dans un epic |
| **Prêt** | La story est assez claire pour démarrer | La définition de prêt (ci-dessous) est remplie |
| **En cours** | Quelqu'un (agent ou humain) y travaille | Limite de travail en cours respectée (ci-dessous) |
| **Revue** | Code, tests et documentation attendent une vérification | Pull request ouverte vers `develop` |
| **Terminé** | Fusionné dans `develop`, vérifié par rapport aux critères d'acceptation | La définition de terminé (ci-dessous) est remplie |

- Chaque carte = une story, nommée avec son identifiant d'epic. Exemple : `E4-S2 Rejoindre une rencontre`.
- Le tableau est une base Notion (« Ludmigo - Kanban »), en vue Tableau groupée par statut.
- Propriétés d'une carte : Statut (les cinq colonnes), Epic, Priorité, Étape, Classe de service, Bloqué (case à cocher), texte de la story.
- **Source des stories** : le document des epics. Une story ajoutée ou modifiée là est reportée dans Notion la même semaine.
- **Source du suivi** (statut, blocages, classe de service) : Notion. Le dépôt GitHub garde les branches, les pull requests et les issues de code.

## Limites de travail en cours

- **En cours** : 2 cartes au maximum par personne ou par agent, à la fois.
- **Revue** : 3 cartes au maximum en attente. Quand la limite est atteinte, on fait des revues avant de commencer du nouveau travail.
- Démarrer une carte est un choix. **Terminer une carte passe avant.**

## Classes de service

| Classe | Usage | Règle |
| --- | --- | --- |
| **Urgent** | Problème de sécurité, production cassée, parcours principal bloqué | Pris tout de suite, avant toute autre carte |
| **Standard** | Stories P0 et P1 | Pris dans l'ordre du backlog |
| **Plus tard** | Stories P2, hors périmètre, idées pas encore dans le PRD | Pris seulement quand aucune story P0 ou P1 n'est prête |

## Définition de prêt

Une carte passe en **Prêt** quand :

1. ses critères d'acceptation sont écrits, au format Étant donné / Quand / Alors, si la story décrit un comportement ;
2. ses dépendances (stories précédentes, décisions à prendre) sont terminées ou tranchées ;
3. elle indique son étape du plan d'implémentation.

## Définition de terminé

Une carte passe en **Terminé** quand :

1. la branche `feature/<sujet>` ou `fix/<sujet>` est fusionnée dans `develop` par une pull request. L'identifiant de la story est dans le titre ou le commit (exemple : `feat(api): E4-S2 rejoindre une rencontre`) ;
2. les tests et linters des parties touchées passent ;
3. les critères d'acceptation sont vérifiés. En préproduction si la story est visible par l'utilisateur ;
4. les types de `packages/` sont à jour si l'API a changé ;
5. une migration éventuelle a été relue avant le commit.

## Règles de circulation

- **Pull requests** vers `develop`. Petites : une story par pull request, quand c'est possible.
- **Cartes bloquées** : elles restent dans leur colonne, avec le libellé `blocked` et la raison. Le responsable du blocage est nommé.
- **Problèmes non résolus** d'une carte : ouverts en issues GitHub, avec un libellé de priorité.
- **Décisions à prendre** : soumises au porteur du projet dès qu'une carte en dépend. Elles ne se tranchent pas dans une carte.

## Indicateurs

Revus une fois par semaine, avec les indicateurs produit du PRD :

- **Débit** : nombre de cartes passées en Terminé par semaine.
- **Délai de traitement** : temps entre Prêt et Terminé, par carte.
- **Temps bloqué** : part des cartes bloquées au moins une fois.
- **Indicateurs produit** : rencontres créées et rejointes par semaine, part des joueurs qui rejoignent une deuxième rencontre, nombre de lieux actifs.

## Cadence

1. **Revue hebdomadaire (30 minutes)** : regarder le tableau, les cartes bloquées et les indicateurs. Choisir les cartes de la semaine suivante.
2. **Réapprovisionnement** : quand Prêt contient moins de 3 cartes, préparer les stories suivantes du backlog.
3. **Rétrospective** : une fois par mois, une question : qu'est-ce qui a ralenti le flux ? La réponse s'ajoute à ce document.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Kanban board

**In short**: work flows continuously, no sprints. Limit: 2 "In progress" cards per person. A finished card goes before a started one. A 30-minute review each week.

## Principle

Work flows continuously across a board. No fixed sprints. A card starts when a slot frees up. Work in progress is limited, so what is started gets finished before anything new opens.

## Board

| Column | Meaning | Entry rule |
| --- | --- | --- |
| **Backlog** | Stories from the epics, not yet prepared | Story listed in an epic |
| **Ready** | The story is clear enough to start | The definition of ready (below) is met |
| **In progress** | Someone (agent or human) is working on it | Work-in-progress limit respected (below) |
| **Review** | Code, tests and documentation await a check | Pull request open to `develop` |
| **Done** | Merged into `develop`, checked against the acceptance criteria | The definition of done (below) is met |

- Each card = one story, named with its epic identifier. Example: `E4-S2 Join a meetup`.
- The board is a Notion database ("Ludmigo - Kanban"), in a board view grouped by status.
- Card properties: Status (the five columns), Epic, Priority, Step, Service class, Blocked (checkbox), story text.
- **Source of the stories**: the epics document. A story added or changed there is copied to Notion the same week.
- **Source of tracking** (status, blockers, service class): Notion. The GitHub repository keeps branches, pull requests and code issues.

## Work-in-progress limits

- **In progress**: 2 cards at most per person or per agent, at a time.
- **Review**: 3 cards at most waiting. When the limit is reached, do reviews before starting new work.
- Starting a card is a choice. **Finishing a card comes first.**

## Service classes

| Class | Use | Rule |
| --- | --- | --- |
| **Urgent** | Security problem, broken production, blocked main flow | Taken immediately, before any other card |
| **Standard** | P0 and P1 stories | Taken in backlog order |
| **Later** | P2 stories, out-of-scope stories, ideas not yet in the PRD | Taken only when no P0 or P1 story is ready |

## Definition of ready

A card moves to **Ready** when:

1. its acceptance criteria are written, in Given / When / Then format, if the story describes a behaviour;
2. its dependencies (earlier stories, decisions to make) are done or settled;
3. it names its step in the implementation plan.

## Definition of done

A card moves to **Done** when:

1. the `feature/<topic>` or `fix/<topic>` branch is merged into `develop` by a pull request. The story identifier is in the title or the commit (example: `feat(api): E4-S2 join a meetup`);
2. the tests and linters of the parts touched pass;
3. the acceptance criteria are verified. On staging if the story is visible to the user;
4. the types in `packages/` are up to date if the API changed;
5. any migration was reviewed before the commit.

## Flow rules

- **Pull requests** to `develop`. Small: one story per pull request when possible.
- **Blocked cards**: they stay in their column, with the `blocked` label and the reason. The person responsible for the blocker is named.
- **Unresolved problems** from a card: opened as GitHub issues, with a priority label.
- **Decisions to make**: put to the project owner as soon as a card depends on them. They are not settled inside a card.

## Indicators

Reviewed once a week, with the product indicators of the PRD:

- **Throughput**: cards moved to Done per week.
- **Lead time**: time between Ready and Done, per card.
- **Blocked time**: share of cards blocked at least once.
- **Product indicators**: meetups created and joined per week, share of players who join a second meetup, number of active venues.

## Cadence

1. **Weekly review (30 minutes)**: look at the board, the blocked cards and the indicators. Choose next week's cards.
2. **Replenishment**: when Ready holds fewer than 3 cards, prepare the next backlog stories.
3. **Retrospective**: once a month, one question: what slowed the flow? The answer is added to this document.
