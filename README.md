# Portfolio — Lucas Van Vooren

Portfolio interactif présenté comme un catalogue de la fin du XIXe siècle : une couverture, un livre
de doubles pages, une table des matières et une navigation par fragments d'URL.

Stack : **Svelte 5 (runes) · TypeScript · Vite · pnpm**. Aucun backend, aucune dépendance
d'exécution, aucun routeur : le site est entièrement statique et se déploie tel quel sur GitHub
Pages.

## Démarrage

Prérequis : Node.js 22+ et pnpm 10 (version déclarée dans `package.json`).

```bash
corepack enable
pnpm install
pnpm dev
```

Ouvrir l'adresse affichée par Vite (habituellement `http://localhost:5173`). Ne pas ouvrir
directement `index.html` : Vite transforme les composants Svelte.

## Scripts

| Commande                            | Fonction                                             |
| ----------------------------------- | ---------------------------------------------------- |
| `pnpm dev`                          | Serveur de développement                             |
| `pnpm check`                        | Vérification Svelte + TypeScript                     |
| `pnpm lint` / `pnpm lint:fix`       | ESLint / corrections automatiques                    |
| `pnpm format` / `pnpm format:check` | Prettier / contrôle du format                        |
| `pnpm test`                         | Tests unitaires (Vitest)                             |
| `pnpm build`                        | Génération de `dist/`                                |
| `pnpm preview`                      | Prévisualisation du build                            |
| `pnpm validate`                     | `check` → `lint` → `format:check` → `test` → `build` |

`pnpm validate` est la commande de référence avant toute publication ; c'est aussi celle exécutée
par la CI.

## Architecture

```
src/
  main.ts                 amorçage Svelte + feuilles de style
  App.svelte              coquille de page (livre + pied de page)
  components/
    Book.svelte           état du livre : page courante, transitions, focus, titre du document
    BookNavigation.svelte boutons de navigation
    Cover.svelte          couverture
    Page.svelte           structure d'une page (en-tête, corps, folio)
    PageContent.svelte    rendu d'un folio à partir de ses blocs
    Artwork.svelte        rendu d'une illustration (fichier ou symbole SVG)
    ProjectDetails.svelte fiche détaillée d'un projet
    ProjectList.svelte    liste de projets d'une double page
    EngravingDefinitions.svelte pictogrammes SVG inline (<symbol>)
  data/                   contenu du portfolio (aucun rendu)
    profile.ts            identité et contacts
    organizations.ts      identifiants typés d'entreprises/établissements + libellés
    workProjects.ts · schoolProjects.ts · personalProjects.ts
    chapters.ts           composition des doubles pages et des pages de garde
  lib/                    logique pure, testable sans DOM
    artworks.ts           registre typé des illustrations
    bookNavigation.ts     correspondance hash ↔ index, écriture de l'URL
    bookPagination.ts     numérotation, pages de garde, sommaire
    bookKeyboard.ts       raccourcis clavier → destination
    bookTransition.ts     durée et décision d'animation
  styles/                 base (tokens), cover, pages, navigation, animation, responsive
  types/portfolio.ts      modèles TypeScript partagés
tests/                    tests unitaires du modèle, de la pagination et du registre
```

Règles de dépendance : `data` ne dépend que des types ; `lib` ne dépend que des types (et des
assets) ; les composants consomment `data` et `lib`. Aucun composant ne connaît les numéros de page
ni les slugs : ces règles vivent dans `lib/bookPagination.ts` et `lib/bookNavigation.ts`.

### Naviguer

- URL : `#<slug>` (par exemple `#projets`, `#contact`). Aucun serveur n'est requis.
- Clavier : `←`/`→` page précédente/suivante, `Home`/`End` début/fin, `Échap` ferme le livre.
- Le focus est déplacé sur la double page après chaque navigation ; les changements sont annoncés
  aux lecteurs d'écran (`aria-live`) et le titre du document suit la rubrique active.
- `prefers-reduced-motion` désactive les glissements (JS et CSS).

## Ajouter un projet

1. Ajouter une entrée dans `src/data/personalProjects.ts` (projet personnel) ou
   `src/data/workProjects.ts` / `schoolProjects.ts` (projet rattaché à une organisation).
   - Projet rattaché : `organization: 'sncf' | 'chu' | 'ynov' | 'uphf'` (identifiants définis dans
     `src/data/organizations.ts`).
   - Projet personnel : `state: 'Prototype'`, `'MVP'`…
2. Relancer `pnpm dev` : les doubles pages, la table des matières et les numéros de page se
   recalculent automatiquement.
3. `pnpm test` vérifie la composition (nombre de pages, regroupements, sommaire).

Les textes des pages de garde et des chapitres se modifient dans `src/data/chapters.ts`.

## Ajouter une illustration

1. Déposer le fichier dans `src/assets/illustrations/`, en **kebab-case**
   (`nom-gravure.svg`, `nom-gravure.webp`).
2. Ajouter une entrée dans `src/lib/artworks.ts` :

```ts
monArtwork: {
  kind: 'file',
  src: monIllustration,
  width: 600,   // dimensions intrinsèques, évitent les décalages de mise en page
  height: 400,
  ratio: '600 / 400',
  layout: 'chapter', // 'chapter' | 'compact' | 'page' | 'logo' | 'closing' | 'feature' | 'photo'
},
```

3. Utiliser la clé dans les données (`art('monArtwork')`) ou comme `Project.art`.

Aucun composant ni feuille de style n'est à modifier : le type `Artwork` est dérivé du registre,
`Artwork.svelte` choisit le rendu selon `kind`, et `layout` sélectionne la règle CSS partagée
correspondante. Les pictogrammes monochromes peuvent rester des `<symbol>` inline
(`EngravingDefinitions.svelte`) et se déclarent alors `kind: 'symbol'`.

### Images

Les gravures bitmap sont en WebP (sans perte pour les gravures, qualité 92 pour les photographies),
redimensionnées à environ deux fois leur taille d'affichage maximale pour rester nettes sur écran
haute densité. Conserver la transparence et les hachures lors de tout remplacement. Le chargement
différé n'est pas utilisé : une seule double page est montée à la fois, il n'apporterait rien.

## GitHub Pages

Le workflow `.github/workflows/deploy.yml` déploie `dist/` à chaque push sur `main`, après
`pnpm install --frozen-lockfile` et `pnpm validate`. Dans Settings → Pages, choisir **GitHub Actions**
comme source.

Le site fonctionne dans un sous-répertoire (`https://lucasvanv.github.io/portfolio/`) grâce à
`base: './'` dans `vite.config.ts` : les assets sont référencés en relatif et la navigation repose
uniquement sur le fragment d'URL.
