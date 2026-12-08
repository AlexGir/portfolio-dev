# portfolio-dev

Portfolio de développeur d'Alexandre Giraud, en production sur
**[dev.alexandregiraud.tech](https://dev.alexandregiraud.tech)**.

Le pendant orienté conception produit vit sur
[alexandregiraud.tech](https://alexandregiraud.tech)
([`AlexGir/portfolio-platform`](https://github.com/AlexGir/portfolio-platform)),
dont ce dépôt reprend l'architecture en version allégée.

## Architecture

Monorepo **pnpm workspaces + Turborepo**.

| Emplacement         | Rôle                                                             |
| ------------------- | ---------------------------------------------------------------- |
| `apps/web`          | Next.js 15 (App Router) · React 19 · TypeScript · Tailwind 4     |
| `apps/api`          | Express 5 · TypeScript : sonde `/health` + formulaire de contact |
| `packages/shared`   | Schémas Zod et types partagés (aucune dépendance framework)      |
| `packages/tsconfig` | Configs TypeScript de base                                       |
| `infra/`            | Docker Compose et Dockerfiles pour le VPS Hostinger              |

Pas de base de données, pas d'authentification : le site ne stocke rien.
Le seul état qui sort du navigateur est un message de contact, relayé à Resend
par l'API. Voir [`docs/architecture.md`](docs/architecture.md) pour le détail
et les compromis.

## Démarrage

```bash
pnpm install
cp .env.example .env
pnpm dev            # web sur :3000, api sur :4000
```

Le site fonctionne sans l'API : le formulaire de contact bascule alors sur un
lien `mailto`.

## Commandes

Toutes à la racine, Turborepo orchestre les workspaces.

| Commande                            | Effet                        |
| ----------------------------------- | ---------------------------- |
| `pnpm dev`                          | web + api en watch           |
| `pnpm test`                         | Vitest sur tous les packages |
| `pnpm typecheck`                    | `tsc --noEmit` partout       |
| `pnpm lint`                         | ESLint partout               |
| `pnpm build`                        | Build de production          |
| `pnpm format` / `pnpm format:check` | Prettier                     |

Cibler un package : `pnpm --filter @devfolio/web test`.

Parcours navigateur : `pnpm --filter @devfolio/web e2e`.
**Arrêter `pnpm dev` d'abord** : la suite e2e lance son propre `next build`,
qui écrase le `.next` servi par le serveur de développement et le laisse en
erreur 500 jusqu'à un `rm -rf apps/web/.next`.

Carte de partage : `pnpm --filter @devfolio/web og:capture`, à relancer après
toute modification du nom, du rôle ou de l'accroche dans
`apps/web/src/content/profile.ts`.

## Contenu

Tout le contenu éditorial est du TypeScript typé dans
`apps/web/src/content/` : `profile`, `stack`, `experience`, `projects`,
`testimonials`, `faq` et `case-studies`. Rien n'est récupéré à l'exécution, et des tests vérifient
les invariants (slugs uniques, étapes numérotées, liens de projet justifiés
quand ils manquent, études de cas toutes atteignables depuis la page).

## Déploiement

Push sur `main` → CI (vérification, e2e, images Docker) → déploiement SSH sur
le VPS. Runbook complet : [`docs/deployment.md`](docs/deployment.md).
