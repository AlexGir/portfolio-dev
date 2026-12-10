# Changelog

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [Non publié]

### Ajouté

- Monorepo initial, dérivé de
  [`portfolio-platform`](https://github.com/AlexGir/portfolio-platform) : pnpm workspaces,
  Turborepo, `packages/shared` (Zod), `packages/tsconfig`, ESLint, Prettier, CI GitHub
  Actions.
- `apps/web` : Next.js 15 (App Router), React 19, Tailwind 4. Accueil en une page et
  pages d'étude de cas `/work/[slug]`.
- `apps/api` : Express 5 avec `GET /health` et `POST /contact` (validation Zod, pot de miel,
  5 requêtes par heure et par IP, envoi via l'API REST de Resend).
- Contenu réel orienté développement, repris du portfolio Webflow et réécrit côté
  ingénierie : profil, stack en sept domaines, expériences et formation, trois
  recommandations, FAQ.
- Deux études de cas techniques, sur les projets dont le code est à moi : monorepo en
  production et lecteur de livres audio.
- `RichText` : rend les segments entre accents graves en `<code>` dans le contenu, sans
  pipeline Markdown.
- `infra/` : `compose.prod.yaml` (api + web, étiquettes Traefik), Dockerfiles multi-étapes
  avec `turbo prune`, déploiement SSH par la CI sur `dev.alexandregiraud.tech`.
- 100 tests unitaires et d'intégration (Vitest) et 14 parcours Playwright.

### Retiré par rapport à `portfolio-platform`

- PostgreSQL, Prisma, migrations et seed : le site ne stocke rien.
- OAuth2, JWT, refresh tokens, `/login`, `/dashboard` : aucun espace authentifié.
- GraphQL (Yoga) : un seul endpoint métier.
- Umami auto-hébergé : l'instance existante du premier site est réutilisée.
- Planches de design et captures d'écran produit : sans objet sur ce site.

### Modifié

- **Plus aucune apparition au défilement.** Les classes `.reveal` et `.reveal-group`,
  héritées de `portfolio-platform`, sont retirées du CSS et des quatorze endroits qui les
  portaient : faire apparaître chaque section à son arrivée donnait un effet diaporama, et
  on lit un CV en diagonale.
- Deuxième couche d'animation à la place, toujours sans bibliothèque JavaScript et en
  réponse au lecteur plutôt qu'à l'arrivée du contenu : barre de progression de lecture sur
  le filet du header (`animation-timeline: scroll()`), dérive lente du champ d'accent du
  hero, soulignement balayé sur les liens de navigation, flèche qui avance au survol, et
  puces de compétences qui se lèvent.
- Correction : sous `prefers-reduced-motion: reduce`, une animation en boucle gardait sa
  répétition infinie avec une durée forcée à 0,01 ms, donc elle tournait aussi vite que le
  navigateur peignait. `animation-iteration-count: 1` est ajouté à la règle globale.
- CSS mort retiré : les règles d'alternance des visuels de projet, qui n'avaient plus de
  balisage depuis la suppression des cartes.

- Études de cas réécrites plus court et en français plus simple : paragraphes resserrés,
  moins de termes techniques empilés par phrase, quatre étapes par étude au lieu de cinq et
  six. Les extraits de code et les encadrés à puces sont retirés, avec le composant
  `CodeSample` : une étude de cas explique une décision, elle ne donne pas à lire le code.
- Le projet personnel s'appelle `alexandregiraud.tech` et non plus `portfolio-platform` :
  un nom de dépôt n'est pas un nom de projet.
- **Plus aucun lien GitHub sur le site**, pour l'instant : le compte disparaît de
  `profile.socials`, donc du hero, de la section contact et du pied de page, et les liens
  « Code sur GitHub » quittent le projet et son étude de cas. Le CTA du header devient
  « Me contacter », et « Contact » sort de la navigation pour ne pas y figurer deux fois.
  Un test vérifie qu'aucun lien social ne pointe vers un hébergeur de code, pour qu'un
  retour en arrière soit un choix et non un oubli.

- **Accueil en une seule page, lu comme un CV.** L'ordre devient profil, compétences,
  expériences, projets, recommandations, FAQ, contact. Les compétences passent en deuxième
  position, avant tout historique : c'est le filtre qu'applique un lecteur technique avant
  de décider de lire la suite.
- Section compétences en deux niveaux : une liste courte « au quotidien » (dix
  technologies, chacune adossée à un domaine détaillé, vérifié par un test), puis les sept
  domaines en grille dense, sans compteurs ni prose au-delà d'une ligne.
- Le parcours narratif devient une section d'expériences au format CV : période, poste,
  employeur, ce qui a été construit en points courts, et la stack réellement utilisée. La
  formation est listée dans la même section. Nouveau fichier de contenu `experience.ts`,
  qui remplace `journey.ts`.
- Section projets réduite à quatre entrées courtes (`content/projects.ts`) : ce que c'est,
  la stack, un lien quand le code est lisible. Ni visuel généré, ni chiffre, ni récit. Les
  deux projets SKALES sont décrits par ce qui a été construit plutôt que par ce que ça a
  changé : ces mesures sont des résultats produit, et ce site parle d'ingénierie.
- Index `/work` retiré, avec les cartes illustrées et les visuels générés qui n'existaient
  que pour lui. L'accueil est l'index. Les études de cas SKALES sont retirées du site :
  les deux qui restent sont celles dont je peux montrer le code.
- Le hero se resserre : une phrase (`profile.headline`) au lieu de trois, un bloc
  d'identité en quatre faits (`profile.facts`) sous forme de liste de définitions, et
  « Me contacter » comme action principale.
- La section « À propos » devient « En deux paragraphes » et s'appuie sur
  `profile.bioShort`. La biographie longue reste dans `profile.bio`.

- Identité visuelle distincte de celle du site de product design : vert signal en trois
  rôles accessibles (`#088057` / `#066b48` / `#07754f`, et `#10b981` en sombre) au lieu du
  violet, et Space Grotesk en display au lieu de Fraunces. Le système de mise en page, la
  grille et les filets restent communs aux deux sites.
- Les quatre encres rotatives de la section stack reprennent les couleurs de la coloration
  syntaxique (vert, cyan, ambre, magenta), toutes au-dessus de 9:1 avec le texte.
