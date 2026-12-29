# Index de la documentation

**Votre besoin ?** Allez à la ligne dans « Par où commencer ». Ouvrez le document indiqué. Rien d'autre à lire.

Ce dossier contient les documents de conception de Ludmigo. Chaque document a la version française, suivie de la traduction anglaise.

## Documents

| N° | Document | Ce qu'il contient |
| --- | --- | --- |
| 01 | Brief projet | Le contexte : problème, utilisateurs, objectif, périmètre, contraintes, risques, questions ouvertes. |
| 02 | PRD | Les exigences produit : utilisateurs cibles, marché, fonctionnalités, priorités, critères d'acceptation. |
| 03 | Architecture | Comment les parties s'assemblent : `api/`, `web/`, `admin/`, `mobile/`, `packages/`, services externes. |
| 04 | TRD | Les choix techniques : plateformes, hébergement, base de données, sécurité, environnements. |
| 05 | Schéma backend | Les entités, leurs champs, leurs relations, les règles d'autorisation. |
| 06 | Parcours de l'appli | Les points d'entrée, les écrans, les parcours utilisateur. |
| 07 | Design UI/UX | Le public, le ton, les couleurs, les composants, l'accessibilité. |
| 08 | Epics et user stories | Les epics et leurs stories, identifiées `E<epic>-S<story>`. |
| 09 | Plan d'implémentation | L'ordre de construction, étape par étape, avec les points de contrôle. |
| 10 | Kanban | Le flux de travail : colonnes, limites, définitions de prêt et de terminé. |
| 11 | MCD | Le modèle conceptuel de données (Mocodo), son dictionnaire et le modèle logique. Source du schéma backend (05). |

## Par où commencer

- **Comprendre le projet** : 01, puis 02.
- **Développer une fonctionnalité** : 08 (la story et ses critères), puis 05 (données), 06 (écrans), 07 (interface).
- **Comprendre la technique** : 03, puis 04.
- **Savoir quoi construire ensuite** : 09, puis 10.

## Comment les documents s'enchaînent

Lisez le schéma de haut en bas. Le brief cadre le PRD. Le PRD mène aux choix techniques, aux écrans et aux epics. Le plan et le Kanban organisent la construction du code.

```mermaid
flowchart TD
    D01["01 Brief projet"]
    D02["02 PRD"]
    D03["03 Architecture"]
    D04["04 TRD"]
    D05["05 Schéma backend"]
    D06["06 Parcours"]
    D07["07 UI/UX"]
    D08["08 Epics"]
    D09["09 Plan"]
    D10["10 Kanban"]
    CODE[("Code : api/, web/, admin/, mobile/, packages/")]

    D01 --> D02
    D02 --> D03 & D04 & D06 & D08
    D03 & D04 --> D05
    D06 --> D07
    D05 & D07 & D08 --> D09 --> D10
    D10 --> CODE

    subgraph WHY["Pourquoi"]
        D01
        D02
    end
    subgraph HOW["Comment"]
        D03
        D04
        D05
        D06
        D07
    end
    subgraph DO["Quoi construire"]
        D08
        D09
        D10
    end
```

- **Pourquoi** (01, 02) : le problème, les utilisateurs, ce que fait le produit.
- **Comment** (03 à 07) : architecture, choix techniques, données, écrans, interface.
- **Quoi construire** (08 à 10) : stories, ordre des étapes, suivi du travail.

## Règles de lecture

- Le code et les documents ne concordent pas ? Signalez l'écart avant de trancher.
- Le suivi (statut, blocages) vit dans Notion. Les stories restent dans le document des epics.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Documentation index

**Your need?** Go to the matching line in "Where to start". Open the document it names. Nothing else to read.

This folder holds the Ludmigo design documents. Each document has the French version, followed by the English translation.

## Documents

| No. | Document | What it contains |
| --- | --- | --- |
| 01 | Project brief | The context: problem, users, goal, scope, constraints, risks, open questions. |
| 02 | PRD | The product requirements: target users, market, features, priorities, acceptance criteria. |
| 03 | Architecture | How the parts fit together: `api/`, `web/`, `admin/`, `mobile/`, `packages/`, external services. |
| 04 | TRD | The technical choices: platforms, hosting, database, security, environments. |
| 05 | Backend schema | The entities, their fields, their relations, the authorisation rules. |
| 06 | App flow | The entry points, the screens, the user flows. |
| 07 | UI/UX design | The audience, tone, colours, components, accessibility. |
| 08 | Epics and user stories | The epics and their stories, identified `E<epic>-S<story>`. |
| 09 | Implementation plan | The build order, step by step, with checkpoints. |
| 10 | Kanban | The work flow: columns, limits, definitions of ready and done. |
| 11 | MCD | The conceptual data model (Mocodo), its data dictionary and the logical model. Source of the backend schema (05). |

## Where to start

- **Understand the project**: 01, then 02.
- **Build a feature**: 08 (the story and its criteria), then 05 (data), 06 (screens), 07 (interface).
- **Understand the technology**: 03, then 04.
- **Know what to build next**: 09, then 10.

## How the documents fit together

Read the diagram from top to bottom. The brief frames the PRD. The PRD leads to the technical choices, the screens and the epics. The plan and the Kanban organise the building of the code.

```mermaid
flowchart TD
    D01["01 Project brief"]
    D02["02 PRD"]
    D03["03 Architecture"]
    D04["04 TRD"]
    D05["05 Backend schema"]
    D06["06 App flow"]
    D07["07 UI/UX"]
    D08["08 Epics"]
    D09["09 Plan"]
    D10["10 Kanban"]
    CODE[("Code: api/, web/, admin/, mobile/, packages/")]

    D01 --> D02
    D02 --> D03 & D04 & D06 & D08
    D03 & D04 --> D05
    D06 --> D07
    D05 & D07 & D08 --> D09 --> D10
    D10 --> CODE

    subgraph WHY["Why"]
        D01
        D02
    end
    subgraph HOW["How"]
        D03
        D04
        D05
        D06
        D07
    end
    subgraph DO["What to build"]
        D08
        D09
        D10
    end
```

- **Why** (01, 02): the problem, the users, what the product does.
- **How** (03 to 07): architecture, technical choices, data, screens, interface.
- **What to build** (08 to 10): stories, order of steps, work tracking.

## Reading rules

- Code and documents disagree? Report the gap before you choose.
- Work tracking (status, blockers) lives in Notion. Stories stay in the epics document.
