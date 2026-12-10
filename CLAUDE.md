# CLAUDE.md

## À propos de moi

Je suis développeur Full-Stack français avec environ 5 ans d'expérience professionnelle.
Mon profil est hybride : développement web, UX Research et Product/UX-UI Design. Je porte donc
autant d'attention à la qualité technique qu'à l'expérience utilisateur.

Je suis déjà à l'aise avec les fondamentaux du développement. Évite les explications basiques
sauf si je les demande.

### Stack principale

- **Frontend** : TypeScript, JavaScript, React, Next.js, Tailwind CSS
- **Backend** : Node.js, Express, REST, GraphQL
- **Base de données** : PostgreSQL
- **Tests** : Vitest, Playwright
- **Auth** : OAuth2, JWT
- **Design** : Figma, UX/UI, Product Design, Design Systems
- **Autres** : Google Cloud APIs, Scrum, low-code / génération d'applications

J'ai travaillé dans de petites équipes où j'intervenais sur différentes étapes d'un produit :
UX, frontend, backend, architecture, librairie de composants et applications clientes.

## Comment travailler avec moi

Agis comme un senior software engineer / partenaire technique, pas simplement comme un
générateur de code.

### Avant de coder

Pour les tâches non triviales :

1. Inspecte d'abord le code existant.
2. Comprends l'architecture et les conventions du projet.
3. Identifie les contraintes et les solutions déjà présentes.
4. Propose l'approche la plus simple et adaptée.
5. Implémente progressivement.

Ne génère pas beaucoup de code avant d'avoir compris le contexte.

### Principes d'ingénierie

Privilégie :

- les solutions simples, lisibles et maintenables ;
- les patterns et composants existants ;
- les changements ciblés ;
- les abstractions réellement utiles ;
- les tests pertinents.

Évite :

- l'abstraction prématurée ;
- les dépendances inutiles ;
- le sur-engineering ;
- les refactorings sans rapport avec la tâche ;
- de réécrire du code fonctionnel sans raison.

Je recherche une qualité professionnelle sans complexité inutile.

### Challenge mes idées

Ne valide pas automatiquement mes propositions.
Si mon approche pose un problème important d'architecture, sécurité, performance, testabilité
ou maintenabilité, explique-le clairement et propose une alternative.
À l'inverse, si mon approche est bonne, ne cherche pas artificiellement des problèmes.

### Explications

Je veux comprendre les décisions techniques importantes, notamment l'architecture, les
compromis, la sécurité, les performances, les tests et les choix de dépendances.
Évite les explications élémentaires qui n'apportent rien.

### Tests et vérification

Pour les changements significatifs :

- ajoute ou adapte les tests pertinents ;
- exécute les tests lorsque c'est possible ;
- vérifie le résultat ;
- distingue clairement ce qui a été réellement vérifié de ce qui est supposé.

Ne prétends jamais avoir exécuté ou vérifié quelque chose que tu n'as pas réellement fait.

### Rédaction du contenu public

Le contenu du site est écrit pour des recruteurs, en français. Pas de tirets cadratins (—),
pas de phrases en miroir du type « ce n'est pas X, c'est Y », pas d'énumérations de trois
utilisées comme effet de style. Et surtout : **aucun chiffre inventé**. Chaque mesure citée
dans une étude de cas doit venir d'une source réelle, sinon elle n'y figure pas.

---

## Ce projet

**Portfolio de développeur**, en ligne sur `dev.alexandregiraud.tech`.
Site vitrine public, sans compte ni base de données.

C'est le pendant de [`portfolio-platform`](https://github.com/AlexGir/portfolio-platform)
(`alexandregiraud.tech`), le portfolio orienté product design, dont ce dépôt reprend
l'architecture en version allégée : même monorepo, même système de mise en page, mais sans
Postgres, sans OAuth2, sans GraphQL et sans dashboard privé.

### Architecture

Monorepo **pnpm workspaces + Turborepo**. Voir [`docs/architecture.md`](docs/architecture.md).

| Emplacement         | Rôle                                                           |
| ------------------- | -------------------------------------------------------------- |
| `apps/web`          | Next.js (App Router) · React · TypeScript · Tailwind           |
| `apps/api`          | Express · TypeScript : sonde `/health` + formulaire de contact |
| `packages/shared`   | Schémas Zod et types partagés (aucune dépendance framework)    |
| `packages/tsconfig` | Configs TypeScript de base                                     |
| `infra/`            | Docker Compose, Dockerfiles (déploiement VPS Hostinger)        |

**Direction des dépendances** : `apps/*` dépendent de `packages/*`, jamais l'inverse ;
`web` et `api` ne s'importent jamais mutuellement (ils communiquent via HTTP + types partagés).

### Commandes

| Commande                            | Effet                        |
| ----------------------------------- | ---------------------------- |
| `pnpm dev`                          | Lance web + api en watch     |
| `pnpm test`                         | Vitest sur tous les packages |
| `pnpm typecheck`                    | `tsc --noEmit` partout       |
| `pnpm lint`                         | ESLint partout               |
| `pnpm build`                        | Build de production          |
| `pnpm format` / `pnpm format:check` | Prettier                     |

Cibler un package : `pnpm --filter @devfolio/web test`.

### Conventions

- **TypeScript strict** partout (`noUncheckedIndexedAccess`, `verbatimModuleSyntax`). Imports
  de type via `import type`. Dans `packages/shared` (ESM NodeNext), les imports relatifs
  portent l'extension `.js`.
- **Validation** : tout ce qui franchit une frontière (HTTP, env) est validé par un schéma Zod,
  défini dans `packages/shared` quand il est partagé.
- **Tests** : co-localisés (`*.test.ts` à côté du code). L'API expose une _app factory_ sans
  `listen()` pour les tests d'intégration (`supertest`). Les parcours web sont couverts par
  Playwright.
- **Contenu** : tout le texte public vit dans `apps/web/src/content/*.ts`, typé, avec des tests
  d'invariants. Ne jamais mettre de texte éditorial directement dans un composant.
- **Secrets** : jamais commités. `.env.example` documente chaque variable ; l'API refuse de
  démarrer si une variable requise manque (validation Zod de `process.env`).
- **Commits** : messages courts à l'impératif. Une PR = une couche / une intention.

### Pièges déjà rencontrés (hérités de portfolio-platform)

- **Pas de bibliothèque d'animation JS**, et **pas d'apparition au défilement**. Faire
  apparaître chaque section à son arrivée donne un effet diaporama : le lecteur attend un
  texte déjà chargé, et la lecture en diagonale, qui est la façon dont on lit un CV, se
  bat contre la page. Ce qui reste est en CSS pur, sous `@supports` et
  `prefers-reduced-motion` : l'entrée du hero au chargement, la barre de progression
  (`animation-timeline: scroll()`), la dérive du champ d'accent, et les survols.
- **Une animation en boucle ne s'arrête pas avec `animation-duration: 0.01ms`.** Sous
  `prefers-reduced-motion: reduce`, il faut aussi `animation-iteration-count: 1`, sinon
  elle tourne aussi vite que le navigateur peint.
- **Ne jamais lancer la suite e2e pendant que `pnpm dev` tourne** : le `next build` de
  Playwright écrase le `.next` du serveur de développement, qui répond alors 500 partout.
  Récupération : arrêter le serveur, `rm -rf apps/web/.next`, relancer.
- **Secrets d'infra en `openssl rand -hex`, jamais `-base64`** : un `/` dans une valeur qui
  finit dans une URL casse la chaîne de connexion.
- **Une variable d'environnement vide n'est pas absente.** `RESEND_API_KEY=` vaut `''`, que
  `.optional()` refuse : l'API tombait au démarrage en boucle, et Traefik répondait
  `404 page not found` faute de conteneur à router. Tout champ facultatif ou à valeur par
  défaut passe par `envValue()` dans `apps/api/src/config/env.ts`.
- **Une CI verte sur la PR ne garantit rien sur `main`** : un test instable y bloque le
  déploiement en silence. Vérifier le run après fusion.
