# Design UI/UX

**En bref** : mobile d'abord (360 px), puis tablette, puis ordinateur. Trois mots pour le ton : chaleureux, accessible, ludique. Couleurs tirées du logo, contrastes WCAG 2.1 AA.

## Public et ton

- **Joueurs** : débutants et confirmés, environ 18 à 45 ans, en mobilité, qui veulent se retrouver autour d'un jeu.
- **Gestionnaires de lieux** : responsables de bars, de ludothèques, d'associations et de boutiques. Ils utilisent un ordinateur ou une tablette, entre deux services.
- **Administrateurs** : équipe Ludmigo, sur ordinateur. Catalogue, modération, journal d'audit.
- **Trois adjectifs** : **chaleureux**, **accessible**, **ludique**.

## Principes

- **À faire** : cartes de rencontre lisibles, filtres simples, actions principales bien visibles.
- **À éviter** : interfaces surchargées, bannières promotionnelles, longue saisie dès la première visite.

## Approche mobile first

Chaque écran est d'abord conçu pour un téléphone de 360 × 640 px, tenu d'une main. Il est ensuite enrichi pour la tablette et l'ordinateur. La maquette mobile est la référence. Les versions tablette et web en sont des extensions, jamais l'inverse.

1. **Ordre de conception** : mobile (360 px), puis tablette (640 px), puis ordinateur (1024 px). Un écran est validé seulement si sa version mobile l'est.
2. **Contenu d'abord** : sur petit écran, une action principale par écran. Le reste va dans un panneau repliable, un onglet ou une page dédiée. Sur grand écran, il réapparaît à côté.
3. **Zone du pouce** : actions principales (« Rejoindre », « Créer une rencontre », « Publier ») et navigation en bas, à portée du pouce. Les actions destructrices ne sont jamais à côté des actions principales.
4. **Une colonne** : un seul flux vertical sur mobile. Plusieurs colonnes seulement à partir de 640 px.
5. **Saisie réduite** : claviers adaptés (`type`, `inputmode`, `autocomplete`), sélecteurs natifs pour les dates, lien magique plutôt qu'un long formulaire, brouillon enregistré.
6. **Réseau fragile** : pages légères, images dimensionnées et chargées à la demande, squelettes plutôt qu'écrans blancs, état hors ligne clair.
7. **Amélioration progressive** : le grand écran ajoute (barre latérale, panneaux côte à côte, survol, raccourcis clavier). Il ne retire rien au mobile.
8. **Tests** : chaque maquette et chaque PR front est vérifiée à 360 px, puis à 1024 px. En portrait, avec une police agrandie.

## Palette de couleurs

Les couleurs viennent du logo : les quatre pions, le jaune-orangé et le beige. Pour le texte, le vert, l'orange et le turquoise sont assombris pour rester lisibles.

| Rôle | Couleur | Usage |
| --- | --- | --- |
| Principale | `#F8A00D` (jaune-orangé) | Boutons principaux, avec texte et contour `#3E3E3E` |
| Secondaire | `#155767` (bleu pétrole) | Bandeaux, navigation active, texte blanc dessus |
| Fond | `#F4F4F4` | Fond des pages |
| Surface | `#FFFFFF` | Cartes, formulaires |
| Texte | `#3E3E3E` (gris du logo) | Texte principal |
| Texte secondaire | `#5A5A5A` | Libellés, méta-données |
| Pion bleu | `#006CA8` | Liens, messages d'information |
| Pion orange | `#F28A15` | Illustrations, repères (texte : `#B85F00`) |
| Pion vert | `#00A970` | Illustrations, repères (texte et succès : `#007A52`) |
| Pion turquoise | `#129A9C` | Illustrations, repères (texte : `#0B7577`) |
| Beige | `#DEB490` | Fonds décoratifs, table de jeu des illustrations |
| Erreur | `#D70605` (rouge de la charte) | Erreurs de formulaire |

**Contrastes** mesurés sur le fond `#F4F4F4` :

- texte principal 9,7:1 ; texte secondaire 6,3:1 ; bleu 5,2:1 ; rouge 4,9:1 ; vert de texte 4,9:1 ; turquoise de texte 5,0:1.
- **Jaune `#F8A00D`** : 1,9:1 sur le fond. Jamais utilisé comme couleur de texte. Un bouton jaune garde son contour `#3E3E3E` (texte dessus : 5,1:1).
- **Vert `#00A970`** (2,8:1) et **orange `#B85F00`** (4,1:1, sous le seuil de 4,5:1) : jamais en texte courant.

## Typographie

- **Familles** : Sniglet pour les titres, Fira Sans pour le texte.
- **Titres** : H1 32 px, H2 24 px, H3 20 px, en Sniglet graisse 800. Graisses disponibles : 400 et 800 seulement.
- **Texte** : 16 px (corps), 14 px (libellés), 12 px (méta-données, minimum).
- **Interligne** : 1,5 pour le corps.

## Composants

- **Boutons** : principal (plein), secondaire (contour), texte (lien). Hauteur minimale 44 px.
- **Formulaires** : libellé au-dessus du champ. Message d'erreur sous le champ. Jamais un placeholder seul comme libellé.
- **Cartes** :
  - rencontre : jeu, lieu, date, places restantes ;
  - jeu : visuel, nom, catégories, nombre de joueurs, durée.
- **Navigation** : barre d'onglets en bas (mobile), barre latérale (web).
- **Alertes** : bandeau pour le réseau, toast pour les confirmations (5 s), message en ligne pour les erreurs.
- **Carte** : marqueurs par catégorie de lieu, regroupés quand ils se chevauchent. Liste équivalente pour les lecteurs d'écran.
- **Indicateurs** (tableau de bord) : cartes de chiffres clés, avec libellé et période.
- **Statuts** : « Brouillon », « Publié », « En attente de validation », « Annulé ».
- **Tableaux** (back office, web) : colonnes triables, filtres, pagination.

## Règles de mise en page

- **Grille** : 4 colonnes (mobile), 8 (tablette), 12 (web).
- **Espacements** : multiples de 4 px (4, 8, 12, 16, 24, 32).
- **Points de rupture** : 640 px (tablette), 1024 px (ordinateur). Les styles de base sont ceux du mobile. Les points de rupture les enrichissent avec des media queries `min-width` (jamais `max-width`).
- **Plage couverte** : de 360 × 640 px à 1920 × 1080 px. Au-delà, le contenu reste centré, avec une largeur maximale.
- **Marges latérales sur mobile** : 16 px.
- **Zones sûres** : respecter les encoches et barres système (`safe-area-inset`) pour la barre d'onglets et les boutons fixés en bas.

## Notes par écran

- **Accueil** : rencontres proches en premier. Bouton « Créer une rencontre » visible. Jeux mis en avant ensuite.
- **Recherche** : filtres en haut (jeu, lieu, date), liste de cartes, compteur de résultats.
- **Détail d'une rencontre** : « Rejoindre » en bas (mobile) ou à droite (web). Infos clés (date, lieu, jeu, places) avant la description.
- **Créer une rencontre** : formulaire sur une page. Champs obligatoires en tête. Validation en direct.
- **Catalogue de jeux** : filtres en haut. Catégories en puces à choix multiple, puis nombre de joueurs, durée, niveau. Liste de cartes de jeu avec leurs catégories.
- **Fiche de jeu** : catégories, nombre de joueurs et durée en haut. Description. Rencontres liées.
- **Profil** : rencontres à venir en premier, historique ensuite.
- **Carte d'exploration** : carte pleine largeur. Filtres dans un panneau repliable (mobile) ou à gauche (web). Liste synchronisée avec la carte.
- **Tableau de bord du lieu** : sur mobile, onglets simples (Fiche, Jeux, Événements, Publications, Avis). Sur web, barre latérale. « Publier » reste visible.
- **Formulaire de contact** : choix du sujet en premier, puis les champs. Page de confirmation sobre.
- **Blog** : cartes avec image, date et titre. Lecture sans inscription.
- **Bandeau de cookies** : en bas de page, sans bloquer la lecture. « Accepter » et « Refuser » ont le même poids visuel.
- **Back office** : web seulement. Navigation dans l'en-tête sur ordinateur, barre d'onglets en bas sur petit écran. Listes en cartes, formulaires sur une colonne.

## Accessibilité

- Contraste conforme WCAG 2.1 AA.
- Navigation complète au clavier sur le web, focus visible.
- Chaque champ et chaque icône interactive a un libellé accessible.
- Zones tactiles d'au moins 44 × 44 px.
- La taille de police choisie par l'utilisateur est respectée sur mobile.
- Carte : la même information est disponible sous forme de liste.
- Bandeau de cookies : utilisable au clavier, sans piège de focus.

## États d'interaction

- **Survol** (web) : légère variation de couleur, curseur pointeur.
- **Focus** : contour de 2 px, couleur d'accent.
- **Désactivé** : opacité 40 %, aucune interaction.
- **Chargement** : spinner dans le bouton, squelette pour les listes.
- **Erreur** : message texte et couleur d'erreur. Jamais la couleur seule.
- **Succès** : toast vert avec un message court.

## Mode soirée (back office)

Le back office propose un thème sombre, activé par la classe `.night` sur `<html>`. Le choix est mémorisé (`localStorage`, clé `ludmigo.admin.night`). Sinon, la préférence du système s'applique.

Les jetons Tailwind (`@theme` dans `admin/src/index.css`) changent :

- fond `#141C20` ;
- surface `#1F2A2F` ;
- texte `#EEF2F3` ;
- texte secondaire `#B4C0C5` ;
- accent `#8FD3E3`.

La page de documentation de l'API (`/api/docs`) suit le même réglage.

## Formulaires d'authentification

- **Erreur de champ** : affichée à la sortie du champ, puis à l'envoi. Icône, texte précis (« Il manque : un caractère spécial. ») et contour rouge.
- **Envoi** : le bouton reste actif. Un envoi incomplet affiche toutes les erreurs et place le curseur sur le premier champ fautif.
- **Pas de saut de mise en page** : les erreurs des champs juste au-dessus du bouton ne s'affichent qu'à l'envoi, pour qu'un clic ne soit pas perdu.
- **Mot de passe** : les cinq règles en liste, cochées au fur et à mesure, et une barre de force (Faible, Moyen, Bon, Solide).
- **Consentements** : cases en forme de jeton. Les engagements obligatoires en haut ; la newsletter, facultative, est séparée par un trait.

## Éléments graphiques

- **Logo Ludmigo** : SVG dans `web/src/assets/logos/`. Trois versions : avec la baseline, couleur, avec les personnages. Chacune en noir et en blanc (6 fichiers). L'icône d'application sera tirée de la version avec les personnages au lancement de l'application native.
- **Icônes** : Phosphor Icons, 24 px. Un seul style dans toute l'application.
- **Illustrations** : les quatre pions de la charte posés sur une table de jeu. Déclinées pour les états vides et l'onboarding.
- **Visuels de jeux** : fournis par les éditeurs ou les utilisateurs, avec une image de repli neutre.
- **Icônes des catégories de lieux** : bar à jeux, bar et café, ludothèque, association, boutique. Pour la carte et les filtres.
- **Captures d'écran** : pour les stores iOS et Android, avec l'application native (hors périmètre).
- **Gabarits du back office** : web seulement. Pas de maquette mobile pour l'administration.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# UI/UX design

**In short**: mobile first (360 px), then tablet, then desktop. Three words for the tone: warm, accessible, playful. Colours come from the logo, contrasts meet WCAG 2.1 AA.

## Audience and tone

- **Players**: beginners and experienced, about 18 to 45, on the move, looking to get together around a game.
- **Venue managers**: managers of bars, game libraries, associations and shops. They use a computer or tablet, between two services.
- **Administrators**: the Ludmigo team, on a computer. Catalogue, moderation, audit log.
- **Three adjectives**: **warm**, **accessible**, **playful**.

## Principles

- **To do**: readable meetup cards, simple filters, main actions clearly visible.
- **To avoid**: cluttered interfaces, promotional banners, long data entry on the first visit.

## Mobile-first approach

Each screen is first designed for a 360 × 640 px phone held in one hand. It is then enriched for tablet and desktop. The mobile mock-up is the reference. The tablet and web versions extend it, never the other way round.

1. **Design order**: mobile (360 px), then tablet (640 px), then desktop (1024 px). A screen is approved only if its mobile version is.
2. **Content first**: on a small screen, one main action per screen. The rest goes into a collapsible panel, a tab or a dedicated page. On a large screen, it appears next to the content.
3. **Thumb zone**: main actions ("Join", "Create a meetup", "Publish") and navigation at the bottom, within thumb reach. Destructive actions are never next to main actions.
4. **One column**: a single vertical flow on mobile. Several columns only from 640 px.
5. **Less typing**: suitable keyboards (`type`, `inputmode`, `autocomplete`), native date pickers, magic link rather than a long form, saved drafts.
6. **Fragile network**: light pages, sized and lazy-loaded images, skeletons rather than blank screens, a clear offline state.
7. **Progressive enhancement**: large screens add (sidebar, side-by-side panels, hover, keyboard shortcuts). They remove nothing from mobile.
8. **Testing**: every mock-up and every front-end PR is checked at 360 px, then at 1024 px. In portrait, with a larger font.

## Colour palette

The colours come from the logo: the four pawns, the orange-yellow and the beige. For text, the green, orange and turquoise are darkened to stay readable.

| Role | Colour | Use |
| --- | --- | --- |
| Primary | `#F8A00D` (orange-yellow) | Main buttons, with `#3E3E3E` text and outline |
| Secondary | `#155767` (petrol blue) | Banners, active navigation, white text on top |
| Background | `#F4F4F4` | Page background |
| Surface | `#FFFFFF` | Cards, forms |
| Text | `#3E3E3E` (logo grey) | Main text |
| Secondary text | `#5A5A5A` | Labels, metadata |
| Blue pawn | `#006CA8` | Links, information messages |
| Orange pawn | `#F28A15` | Illustrations, markers (text: `#B85F00`) |
| Green pawn | `#00A970` | Illustrations, markers (text and success: `#007A52`) |
| Turquoise pawn | `#129A9C` | Illustrations, markers (text: `#0B7577`) |
| Beige | `#DEB490` | Decorative backgrounds, the game table in illustrations |
| Error | `#D70605` (brand red) | Form errors |

**Contrasts** measured on the `#F4F4F4` background:

- main text 9.7:1; secondary text 6.3:1; blue 5.2:1; red 4.9:1; text green 4.9:1; text turquoise 5.0:1.
- **Yellow `#F8A00D`**: 1.9:1 on the background. Never used as a text colour. A yellow button keeps its `#3E3E3E` outline (text on it: 5.1:1).
- **Green `#00A970`** (2.8:1) and **orange `#B85F00`** (4.1:1, below the 4.5:1 threshold): never as body text.

## Typography

- **Families**: Sniglet for headings, Fira Sans for text.
- **Headings**: H1 32 px, H2 24 px, H3 20 px, in Sniglet weight 800. Available weights: 400 and 800 only.
- **Text**: 16 px (body), 14 px (labels), 12 px (metadata, minimum).
- **Line height**: 1.5 for body text.

## Components

- **Buttons**: primary (filled), secondary (outlined), text (link). Minimum height 44 px.
- **Forms**: label above the field. Error message under the field. Never a placeholder alone as a label.
- **Cards**:
  - meetup: game, venue, date, seats left;
  - game: visual, name, categories, number of players, duration.
- **Navigation**: bottom tab bar (mobile), sidebar (web).
- **Alerts**: banner for the network state, toast for confirmations (5 s), inline message for errors.
- **Map**: markers by venue category, clustered when they overlap. An equivalent list for screen readers.
- **Indicators** (dashboard): key-figure cards, with a label and a period.
- **Statuses**: "Draft", "Published", "Awaiting validation", "Cancelled".
- **Tables** (back office, web): sortable columns, filters, pagination.

## Layout rules

- **Grid**: 4 columns (mobile), 8 (tablet), 12 (web).
- **Spacing**: multiples of 4 px (4, 8, 12, 16, 24, 32).
- **Breakpoints**: 640 px (tablet), 1024 px (desktop). Base styles are the mobile ones. Breakpoints enrich them with `min-width` media queries (never `max-width`).
- **Range covered**: 360 × 640 px to 1920 × 1080 px. Beyond that, content stays centred with a maximum width.
- **Side margins on mobile**: 16 px.
- **Safe areas**: respect notches and system bars (`safe-area-inset`) for the tab bar and buttons fixed at the bottom.

## Notes per screen

- **Home**: nearby meetups first. Visible "Create a meetup" button. Featured games after.
- **Search**: filters at the top (game, venue, date), list of meetup cards, result counter.
- **Meetup detail**: "Join" at the bottom (mobile) or on the right (web). Key info (date, venue, game, seats) before the description.
- **Create a meetup**: one-page form. Required fields first. Live validation.
- **Game catalogue**: filters at the top. Categories as multi-select chips, then number of players, duration, level. List of game cards showing their categories.
- **Game page**: categories, number of players and duration at the top. Description. Related meetups.
- **Profile**: upcoming meetups first, history after.
- **Exploration map**: full-width map. Filters in a collapsible panel (mobile) or on the left (web). List synced with the map.
- **Venue dashboard**: on mobile, simple tabs (Page, Games, Events, Posts, Reviews). On web, a sidebar. "Publish" stays visible.
- **Contact form**: choice of subject first, then the fields. Plain confirmation page.
- **Blog**: cards with image, date and title. Reading without signing up.
- **Cookie banner**: at the bottom of the page, without blocking reading. "Accept" and "Refuse" have the same visual weight.
- **Back office**: web only. Header navigation on desktop, bottom tab bar on small screens. Lists as cards, single-column forms.

## Accessibility

- Contrast meets WCAG 2.1 AA.
- Full keyboard navigation on the web, visible focus.
- Every field and every interactive icon has an accessible label.
- Touch targets at least 44 × 44 px.
- The font size chosen by the user is respected on mobile.
- Map: the same information is available as a list.
- Cookie banner: usable by keyboard, no focus trap.

## Interaction states

- **Hover** (web): slight colour change, pointer cursor.
- **Focus**: 2 px outline in the accent colour.
- **Disabled**: 40% opacity, no interaction.
- **Loading**: spinner in the button, skeleton for lists.
- **Error**: text message and error colour. Never colour alone.
- **Success**: green toast with a short message.

## Evening mode (back office)

The back office offers a dark theme, enabled by the `.night` class on `<html>`. The choice is remembered (`localStorage`, key `ludmigo.admin.night`). Otherwise, the system preference applies.

The Tailwind tokens (`@theme` in `admin/src/index.css`) change:

- background `#141C20`;
- surface `#1F2A2F`;
- text `#EEF2F3`;
- secondary text `#B4C0C5`;
- accent `#8FD3E3`.

The API documentation page (`/api/docs`) follows the same setting.

## Authentication forms

- **Field error**: shown when leaving the field, then on submit. Icon, precise text ("Missing: one special character.") and red outline.
- **Submit**: the button stays active. An incomplete submit shows every error and moves focus to the first invalid field.
- **No layout jump**: errors on fields just above the button only appear on submit, so a click is never lost.
- **Password**: the five rules as a list, ticked as they are met, and a strength bar (Weak, Fair, Good, Strong).
- **Consents**: token-shaped checkboxes. Required commitments first; the optional newsletter sits below a rule.

## Graphic assets

- **Ludmigo logo**: SVG in `web/src/assets/logos/`. Three versions: with the tagline, colour, with the people. Each in black and in white (6 files). The app icon will be drawn from the people version when the native app launches.
- **Icons**: Phosphor Icons, 24 px. One style across the whole application.
- **Illustrations**: the four brand pawns placed on a game table. Adapted for empty states and onboarding.
- **Game visuals**: supplied by publishers or users, with a neutral fallback image.
- **Venue category icons**: game bar, bar and café, game library, association, shop. For the map and the filters.
- **Screenshots**: for the iOS and Android stores, with the native app (out of scope).
- **Back office templates**: web only. No mobile mock-up for administration.
