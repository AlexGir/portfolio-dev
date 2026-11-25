# Changelog

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [Non publié]

### Ajouté

- Monorepo initial, dérivé de
  [`portfolio-platform`](https://github.com/AlexGir/portfolio-platform) : pnpm workspaces,
  Turborepo, `packages/shared` (Zod), `packages/tsconfig`, ESLint, Prettier, CI GitHub
  Actions.
- `apps/web` : Next.js 15 (App Router), React 19, Tailwind 4. Accueil en huit sections
  (hero, projets, stack, parcours, à propos, recommandations, FAQ, contact), index `/work`
  et pages `/work/[slug]`.
- `apps/api` : Express 5 avec `GET /health` et `POST /contact` (validation Zod, pot de miel,
  5 requêtes par heure et par IP, envoi via l'API REST de Resend).
- Contenu réel orienté développement, repris du portfolio Webflow et réécrit côté
  ingénierie : profil, stack en sept domaines, parcours en six étapes, trois
  recommandations, FAQ.
- Quatre études de cas techniques : refonte de la plateforme SKALES, bibliothèque de
  composants SKALES, monorepo en production, lecteur de livres audio.
- `CodeSample` : extraits de source réelle dans les études de cas, avec nom de fichier et
  légende, sans colorateur syntaxique.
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
- Planches de design et captures d'écran produit : remplacées par des extraits de code.

### Modifié

- Identité visuelle distincte de celle du site de product design : vert signal en trois
  rôles accessibles (`#088057` / `#066b48` / `#07754f`, et `#10b981` en sombre) au lieu du
  violet, et Space Grotesk en display au lieu de Fraunces. Le système de mise en page, la
  grille et les filets restent communs aux deux sites.
- Les quatre encres rotatives de la section stack reprennent les couleurs de la coloration
  syntaxique (vert, cyan, ambre, magenta), toutes au-dessus de 9:1 avec le texte.
