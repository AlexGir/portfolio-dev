# Architecture

Portfolio de développeur : un site public, une petite API, rien à stocker.

Ce dépôt reprend l'architecture de
[`portfolio-platform`](https://github.com/AlexGir/portfolio-platform) en version allégée.
Ce document dit surtout **ce qui a été retiré et pourquoi**, parce que c'est la seule partie
qui ne se lit pas dans le code.

## Vue d'ensemble

```
dev.alexandregiraud.tech          api.dev.alexandregiraud.tech
            │                                   │
      ┌─────┴─────┐                      ┌──────┴──────┐
      │  apps/web │ ───── HTTP ────────▶ │  apps/api   │ ──▶ Resend (REST)
      │  Next.js  │   POST /contact      │  Express    │
      └───────────┘                      └─────────────┘
            │                                   │
            └────── packages/shared (Zod) ──────┘
```

Les deux applications ne s'importent jamais l'une l'autre. Leur seul contrat est
`packages/shared` : un schéma Zod que le serveur utilise pour valider et dont le client
déduit ses types. Un changement de forme casse donc la compilation des deux côtés, ce qui
est exactement l'effet recherché.

## Ce qui a été retiré, et pourquoi

| Retiré              | Raison                                                                                                                         |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| PostgreSQL + Prisma | Le site ne stocke rien. Un conteneur de base, c'est une sauvegarde, des migrations et des montées de version pour zéro ligne.  |
| OAuth2 + JWT        | Il n'y a pas d'espace authentifié. Garder un flux d'authentification sans utilisateur, c'est de la surface d'attaque gratuite. |
| GraphQL (Yoga)      | Un seul endpoint métier. GraphQL se justifie par la variété des requêtes, pas par la démonstration.                            |
| Dashboard privé     | N'avait de sens qu'avec l'authentification.                                                                                    |
| Umami auto-hébergé  | L'instance du premier site tourne déjà sur le même VPS : ce site y est simplement enregistré comme second site.                |

Conséquence directe : `apps/api` tient en une poignée de fichiers, et la sonde `/health`
répond toujours `ok` puisqu'il n'y a plus de dépendance à sonder derrière le processus.
Le schéma partagé garde malgré tout `degraded` et `down` dans son énumération, pour qu'une
dépendance future puisse les remonter sans casser le client.

## Pourquoi garder une API séparée

C'est la question légitime : avec un seul endpoint, un route handler Next.js suffirait.

L'API reste séparée parce qu'elle se redéploie et redémarre sans toucher au site, qu'elle est
testable hors du framework (une _app factory_ sans `listen()`, attaquée directement par
`supertest`), et que le site continue de fonctionner quand elle est absente : le formulaire
bascule sur un lien `mailto`. Le coût assumé est un conteneur de plus et une configuration
CORS.

## Décisions structurantes

**Le contenu est du code.** Tout le texte public vit dans `apps/web/src/content/*.ts`, typé,
avec des tests d'invariants (slugs uniques, étapes numérotées de 01, lien de projet présent
ou absence justifiée, étude de cas référencée par un projet). Un CMS ajouterait une base, un cache
et une latence pour un contenu que son auteur modifie dans son éditeur.

**Les variables d'environnement du formulaire de contact sont optionnelles.** Les rendre
requises ferait tomber l'API entière au premier déploiement précédant la configuration de
Resend. Quand elles manquent, `POST /contact` répond 503 et le client affiche l'adresse
directe.

**Aucune apparition au défilement, et aucune bibliothèque d'animation.** Rien n'anime
l'arrivée du contenu : faire apparaître chaque section donne un effet diaporama, et on lit
un CV en diagonale. Ce qui bouge répond au lecteur, en CSS pur sous `@supports` et
`prefers-reduced-motion`. Une animation pilotée en JavaScript peut en plus laisser du
contenu invisible si elle ne se déclenche pas, ce qui est arrivé sur le premier site avec
framer-motion.

**Aucun extrait de code dans les études de cas.** Une étude de cas sert à expliquer ce qui
a été décidé ; le dépôt sert à lire le code. Empiler les deux donne une page qui se lit
comme une spécification, et personne ne lit douze lignes de TypeScript sur un portfolio.

## Déploiement

Images Docker multi-étapes construites avec `turbo prune`, donc chaque image ne contient que
le sous-ensemble du monorepo dont elle a besoin. Le VPS héberge d'autres projets derrière un
Traefik déjà en place : ce stack n'embarque aucun proxy et se contente d'exposer des
étiquettes. Détail dans [`deployment.md`](deployment.md).
