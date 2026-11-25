# Déploiement

Cible : le VPS Hostinger qui héberge déjà `alexandregiraud.tech`, `analytics.alexandregiraud.tech`
et d'autres projets. Ce stack s'y ajoute sans rien déplacer.

> Ce VPS est **partagé**. Un Traefik (`network_mode: host`, découverte par étiquettes Docker,
> résolveur de certificats `letsencrypt`) occupe déjà les ports 80 et 443 pour tout le monde.
> Ne jamais y ajouter un second proxy ni lier 80/443 depuis ce stack : cela casserait la
> production des autres projets, pas seulement celle-ci.

## 1. DNS

Deux enregistrements A vers l'IP du VPS, chez le registrar du domaine :

| Nom       | Type | Valeur    |
| --------- | ---- | --------- |
| `dev`     | A    | IP du VPS |
| `api.dev` | A    | IP du VPS |

Let's Encrypt délivre sans problème pour un sous-domaine de troisième niveau comme
`api.dev.alexandregiraud.tech` (ce n'est pas un certificat joker).

Vérifier avant d'aller plus loin, sinon l'émission du certificat échouera :

```bash
dig +short dev.alexandregiraud.tech
dig +short api.dev.alexandregiraud.tech
```

## 2. Premier déploiement sur le VPS

```bash
ssh root@<ip>
mkdir -p /opt && cd /opt
git clone https://github.com/AlexGir/portfolio-dev.git
cd portfolio-dev
cp infra/prod.env.example infra/.env
nano infra/.env          # voir §3
docker compose -f infra/compose.prod.yaml up -d --build
```

Le chemin `/opt/portfolio-dev` est celui qu'attend le job `deploy` de la CI. Attention au
répertoire courant : `infra/.env` doit se trouver dans le dépôt cloné, pas dans `/root`.

Vérifications :

```bash
docker compose -f infra/compose.prod.yaml ps
curl -s https://api.dev.alexandregiraud.tech/health
curl -sI https://dev.alexandregiraud.tech | head -1
```

## 3. Variables d'environnement

Tout est documenté dans `infra/prod.env.example`. Les deux points à ne pas rater :

- **Générer les secrets avec `openssl rand -hex`, jamais `-base64`.** Un `/` dans une valeur
  qui finit dans une URL casse la chaîne de connexion. C'est déjà arrivé sur ce VPS.
- **`NEXT_PUBLIC_*` est inliné dans le bundle au moment du build.** Après les avoir changées,
  `docker compose -f infra/compose.prod.yaml up -d --build web` est obligatoire : un simple
  `restart` ne les prendra pas.

## 4. Déploiement automatique

Le workflow `.github/workflows/ci.yml` déploie sur chaque push vers `main`, après
`verify`, `e2e` et `docker-build`. Il est désactivé tant que la variable de dépôt
`DEPLOY_ENABLED` n'est pas à `true`.

À configurer sur le dépôt GitHub :

| Type     | Nom                 | Valeur                                   |
| -------- | ------------------- | ---------------------------------------- |
| Variable | `DEPLOY_ENABLED`    | `true`                                   |
| Secret   | `HOSTINGER_HOST`    | IP du VPS                                |
| Secret   | `HOSTINGER_USER`    | `root`                                   |
| Secret   | `HOSTINGER_SSH_KEY` | clé privée ed25519 dédiée au déploiement |

La clé publique correspondante doit être dans `~/.ssh/authorized_keys` du VPS. La même paire
que `portfolio-platform` peut être réutilisée : c'est le même serveur et le même utilisateur.

> **Une CI verte sur la pull request ne garantit pas le déploiement.** Si `verify` passe au
> rouge sur `main` après la fusion, le job `deploy` est sauté et la production reste
> silencieusement sur la version précédente. Vérifier le run après chaque fusion :
> `gh run view <id> --json jobs`.

## 5. Formulaire de contact (Resend)

Le domaine `alexandregiraud.tech` est **déjà vérifié** dans Resend pour le premier site, donc
il n'y a rien à vérifier de nouveau : `contact@alexandregiraud.tech` est déjà aligné (SPF sur
`send.`, DKIM sur `resend._domainkey` à la racine).

Il reste à renseigner les trois variables dans `/opt/portfolio-dev/infra/.env` :

```
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL=contact@alexandregiraud.tech
CONTACT_TO_EMAIL=alexandre.giraud1995@gmail.com
```

puis `docker compose -f infra/compose.prod.yaml up -d api`.

Tant qu'elles sont absentes, `POST /contact` répond `503 contact_unavailable` et le
formulaire du site affiche l'adresse directe. C'est un état acceptable, pas une panne.

> **Resend n'affiche une clé en entier qu'à sa création.** La recopier plus tard depuis la
> liste donne une valeur tronquée, et l'API répond alors `400 validation_error "API key is
invalid"`. Si cette erreur apparaît, régénérer la clé plutôt que déboguer la requête.
> Une clé existante peut aussi être réutilisée depuis le premier site.

Test en production :

```bash
curl -s -X POST https://api.dev.alexandregiraud.tech/contact \
  -H 'content-type: application/json' \
  -d '{"name":"Test","email":"moi@example.com","message":"Message de verification du formulaire."}'
```

La route est limitée à 5 requêtes par heure et par IP.

## 6. Mesure d'audience (Umami)

L'instance Umami du premier site tourne déjà sur ce VPS, à
`https://analytics.alexandregiraud.tech`. Ce site **n'en déploie pas une seconde** : il s'y
enregistre comme site supplémentaire.

1. Dans Umami : Settings → Websites → Add website, domaine `dev.alexandregiraud.tech`.
2. Copier l'identifiant généré dans `infra/.env` :
   ```
   NEXT_PUBLIC_UMAMI_SRC=https://analytics.alexandregiraud.tech/script.js
   NEXT_PUBLIC_UMAMI_WEBSITE_ID=<id>
   ```
3. `docker compose -f infra/compose.prod.yaml up -d --build web` (reconstruction obligatoire,
   voir §3).

Le composant `<Analytics />` ne rend rien tant que les deux variables ne sont pas remplies :
aucun appel de suivi en local ni pendant la suite e2e.

Le script est injecté après hydratation par `next/script`, il **n'apparaît donc pas dans le
HTML brut** renvoyé par `curl`. Vérifier dans le DOM du navigateur, pas dans la source.

Pas de bandeau de consentement, et c'est délibéré : pas de cookie, instance auto-hébergée,
aucun tiers, aucun suivi inter-sites. **Ne jamais activer le session replay ni les heatmaps**
sans remettre un bandeau : cela sort du périmètre de la simple mesure d'audience.

## 7. Dépannage

| Symptôme                                                    | Cause probable et correctif                                                                                                |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Certificat non émis, 404 Traefik                            | DNS pas encore propagé, ou étiquette `traefik.enable=true` absente. Vérifier `dig`, puis `docker logs traefik-traefik-1`.  |
| Traefik ne voit plus aucun service                          | `Cannot connect to the Docker daemon` dans ses logs : `docker restart traefik-traefik-1`.                                  |
| Le build de l'image web échoue sur `next/font`              | Récupération réseau des polices au build. Relancer **ce job seul** (`gh run rerun --job <id>`) avant de chercher ailleurs. |
| Le site est à jour mais les événements Umami n'arrivent pas | Les variables ont changé sans reconstruction de l'image. `up -d --build web`.                                              |
| Le formulaire répond 503                                    | Resend non configuré. Voir §5. Le site reste utilisable.                                                                   |
