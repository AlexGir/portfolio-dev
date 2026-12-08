/**
 * The two technical case studies, published at `/work/[slug]`.
 *
 * Only projects whose code is mine: the monorepo running this site's sibling,
 * and the audio book reader. The SKALES work is listed on the home page as
 * projects, without a case study, because telling it properly would mean
 * telling product outcomes that belong on the design portfolio rather than
 * here.
 *
 * Nothing here is illustrative: every figure comes from a measurement, a
 * decision record or the repository itself. If a number cannot be sourced it
 * does not go in — a portfolio that invents metrics fails the first interview
 * question about them.
 */

export interface CaseStudyMeta {
  client: string;
  role: string;
  timeline: string;
  whatChanged: string;
}

/**
 * An excerpt of the project's actual source, shown inside a process step.
 *
 * Deliberately not syntax highlighted: a portfolio that ships a tokenizer to
 * colour twelve lines has made the wrong trade. The mono face and the filename
 * header carry the signal, and the block stays copyable and selectable.
 */
export interface CodeSample {
  /** Short title above the block, e.g. "La rotation du refresh token". */
  label: string;
  /** Informational only (shown as a tag), no highlighter depends on it. */
  language: string;
  /** Path inside the project, so the excerpt can be located. */
  filename: string;
  code: string;
  /** What to look at in the excerpt, and why it is written that way. */
  caption: string;
}

/** A decision table: the "why this option and not the others" of a case study. */
export interface DecisionTable {
  headers: string[];
  rows: string[][];
  /** Row index (0-based) to mark as the option that was chosen. */
  chosenRow?: number;
}

export interface ProcessStepDetail {
  heading: string;
  bullets: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  body: string[];
  detail?: ProcessStepDetail;
  table?: DecisionTable;
  code?: CodeSample;
}

export interface ImpactMetric {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  /** Outcome-phrased headline, not a project name. */
  title: string;
  /** One sentence for the card: what was built, plus a concrete number. */
  summary: string;
  sector: string;
  tags: string[];
  year: string;
  readingTime: string;
  meta: CaseStudyMeta;
  /** The technologies the project actually runs on, shown up front. */
  stack: string[];
  /** Repository, live URL, or nothing when the code is not public. */
  links?: ProjectLink[];
  /** Why there is no link, when there is none and that needs saying. */
  linksNote?: string;
  overview: {
    problem: string[];
    solution: string[];
  };
  approachIntro: string;
  methods: string[];
  steps: ProcessStep[];
  reflection: {
    label: string;
    text: string;
  };
  impact: ImpactMetric[];
  closing: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'monorepo-en-production',
    title: 'Un monorepo en production, du schéma Prisma au reverse proxy',
    summary:
      'Plateforme personnelle en service : Next.js 15 et Express 5 dans un monorepo pnpm/Turborepo, PostgreSQL via Prisma, OAuth2 écrit à la main, une centaine de tests, et un déploiement automatique en 2 min 20 sur un VPS partagé derrière Traefik.',
    sector: 'Projet personnel · en production',
    tags: ['Next.js', 'Express', 'PostgreSQL', 'Docker', 'CI/CD', 'OAuth2'],
    year: '2026',
    readingTime: '8 min',
    meta: {
      client: 'Projet personnel, en service',
      role: 'Seul sur tout : architecture, code, tests, infrastructure, exploitation',
      timeline: 'Septembre 2026 à aujourd’hui',
      whatChanged:
        'Un site vitrine devenu une plateforme déployée automatiquement, que j’exploite moi-même',
    },
    stack: [
      'TypeScript strict',
      'Next.js 15 (App Router)',
      'React 19',
      'Express 5',
      'PostgreSQL',
      'Prisma',
      'GraphQL Yoga',
      'Zod',
      'jose (JWT)',
      'Vitest',
      'Playwright',
      'Docker',
      'Traefik',
      'GitHub Actions',
      'pnpm + Turborepo',
    ],
    links: [
      { label: 'Code sur GitHub', href: 'https://github.com/AlexGir/portfolio-platform' },
      { label: 'Le site en production', href: 'https://alexandregiraud.tech' },
    ],
    overview: {
      problem: [
        "Je voulais un projet personnel qui ne s'arrête pas au code applicatif. Beaucoup de portfolios de développeur montrent une page déployée en un clic chez un hébergeur qui s'occupe de tout : c'est une démonstration honnête de frontend, et elle ne dit rien de ce qui se passe quand il faut tenir une base, des sessions et un serveur.",
        "L'objectif était donc un périmètre complet et volontairement exigeant : un site public, une API séparée avec authentification, une base relationnelle, des tests, une chaîne de déploiement, et de la mesure d'audience. Le tout sur un VPS que j'administre, et que je partage avec d'autres services qui ne devaient pas tomber à cause de moi.",
      ],
      solution: [
        "Un monorepo pnpm et Turborepo avec deux applications qui ne s'importent jamais entre elles et communiquent par HTTP et types partagés : un site Next.js et une API Express. Entre les deux, un paquet de schémas Zod qui sert de contrat unique, consommé par le serveur pour valider et par le client pour typer.",
        "Tout ce qui franchit une frontière est validé : l'environnement au démarrage, les corps de requête, les réponses OAuth. Le processus refuse de démarrer si une variable requise manque, ce qui transforme une panne de production tardive en échec immédiat au déploiement.",
      ],
    },
    approachIntro:
      "Traiter un projet personnel avec les contraintes d'un projet professionnel : pas de secret en clair, pas d'étape manuelle, pas de dépendance que je ne saurais pas remplacer.",
    methods: [
      'Architecture en monorepo',
      'Validation par schéma (Zod)',
      'Tests unitaires et d’intégration',
      'E2E navigateur',
      'Images Docker multi-étapes',
      'CI/CD GitHub Actions',
      'Exploitation VPS',
    ],
    steps: [
      {
        index: '01',
        title: 'Deux services plutôt qu’un seul Next.js',
        body: [
          "Le choix par défaut aurait été de tout mettre dans Next.js, route handlers compris. Pour le périmètre visé, j'ai préféré une API Express séparée, et c'est un choix qui se défend autant qu'il se discute.",
          "Ce que j'y gagne : l'API est testable hors du framework (une app factory sans listen, et supertest tape dessus directement), elle se déploie et redémarre indépendamment du site, et elle expose REST et GraphQL par le même socle. Ce que ça me coûte : un conteneur de plus, du CORS à gérer, et des types qu'il faut partager explicitement au lieu de les voir traverser gratuitement.",
        ],
        table: {
          headers: ['Option', 'Atout', 'Pourquoi elle n’a pas été retenue'],
          rows: [
            [
              'Tout dans Next.js (route handlers)',
              'Un seul déploiement, types partagés gratuitement',
              'Le site tombe avec l’API, et la logique serveur devient difficile à tester hors du framework',
            ],
            [
              'Deux dépôts séparés',
              'Indépendance totale des cycles de vie',
              'Les types partagés deviennent un paquet publié à versionner, pour un projet à un seul auteur',
            ],
            [
              'Monorepo, deux apps, un paquet partagé',
              'Cycles de déploiement séparés, contrat de types unique, API testable seule',
              'Sans objet, au prix d’un conteneur et d’une configuration CORS supplémentaires',
            ],
          ],
          chosenRow: 2,
        },
      },
      {
        index: '02',
        title: 'Écrire le flux OAuth2 à la main, par obligation puis par choix',
        body: [
          "L'authentification passe par GitHub et Google, sans mot de passe local. La bibliothèque que je comptais utiliser, arctic, a été dépréciée pendant la conception. Plutôt que de prendre un framework d'authentification complet pour deux fournisseurs, j'ai écrit le flux Authorization Code moi-même : état anti-CSRF, échange du code, récupération du profil, et c'est tout.",
          "Le modèle de session est volontairement asymétrique : un JWT d'accès court, signé avec jose, et un refresh token opaque et rotatif stocké en base. Un JWT ne se révoque pas, donc ce qui doit être révocable n'est pas un JWT. Et comme la base ne doit jamais contenir un jeton utilisable, seul son hachage SHA-256 y est écrit.",
        ],
        code: {
          label: 'Ce qui est stocké n’est jamais le jeton',
          language: 'TypeScript',
          filename: 'apps/api/src/lib/refresh-token.ts',
          code: `import { createHash, randomBytes } from 'node:crypto';

/**
 * Refresh tokens are opaque random strings. Only their SHA-256 hash is stored,
 * so a database leak does not expose usable tokens.
 */
export function generateRefreshToken(): string {
  return randomBytes(32).toString('base64url');
}

export function hashRefreshToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}`,
          caption:
            "Treize lignes, et c'est tout le mécanisme : un jeton aléatoire opaque envoyé au client, son empreinte en base. La rotation à chaque usage se contente de comparer des empreintes, donc une fuite de la base ne donne aucun jeton réutilisable.",
        },
        detail: {
          heading: 'Le modèle de session, en quatre décisions',
          bullets: [
            'JWT d’accès court (15 min) : vérifiable sans aller en base',
            'Refresh token opaque en base : révocable, contrairement à un JWT',
            'Rotation à chaque rafraîchissement, l’ancien jeton est invalidé',
            'Une seule dépendance de cryptographie, jose, plutôt qu’un framework d’auth',
          ],
        },
      },
      {
        index: '03',
        title: 'Valider l’environnement au démarrage, et assumer une exception',
        body: [
          "Toutes les variables d'environnement passent par un schéma Zod, et le processus refuse de démarrer si l'une manque ou est malformée, avec la liste des problèmes. Une erreur de configuration devient un échec de déploiement immédiat au lieu d'une erreur 500 trois jours plus tard.",
          "Une exception est documentée dans le schéma lui-même : les trois variables du formulaire de contact sont optionnelles. En les rendant requises, le premier déploiement effectué avant la création du compte d'envoi aurait fait tomber toute l'API, authentification comprise, pour une fonctionnalité secondaire. Quand elles manquent, la route répond 503 et le formulaire bascule sur un lien mailto. C'est le genre d'arbitrage que je préfère écrire dans le code plutôt que dans un ticket.",
        ],
        code: {
          label: 'Le contrat d’environnement',
          language: 'TypeScript',
          filename: 'apps/api/src/config/env.ts',
          code: `const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_PORT: z.coerce.number().int().positive().default(4000),
  WEB_ORIGIN: z.string().url(),
  DATABASE_URL: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(16),
  // Optional on purpose: required would take the whole service down on a
  // deploy that happens before the mail account exists.
  RESEND_API_KEY: z.string().min(1).optional(),
});

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.safeParse(env);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => \`  - \${issue.path.join('.')}: \${issue.message}\`)
      .join('\\n');
    throw new Error(\`Invalid environment configuration:\\n\${issues}\`);
  }
  return Object.freeze({ ...parsed.data, isProduction: parsed.data.NODE_ENV === 'production' });
}`,
          caption:
            "Extrait : le schéma réel est plus long. Le point important est la fonction, qui liste tous les problèmes d'un coup au lieu de s'arrêter au premier, et qui gèle l'objet rendu pour qu'aucun module ne puisse modifier la configuration après le démarrage.",
        },
      },
      {
        index: '04',
        title: 'S’intégrer à un serveur que je ne suis pas seul à utiliser',
        body: [
          "La première version de l'infrastructure embarquait son propre reverse proxy, Caddy, pour gérer les certificats. En arrivant sur le VPS, j'ai découvert qu'il faisait déjà tourner d'autres projets derrière un Traefik existant, qui occupait les ports 80 et 443. Deux proxys ne se partagent pas ces ports.",
          "J'ai donc retiré le mien et déclaré mes services par des étiquettes Docker lues par le Traefik en place, exactement comme les services déjà hébergés. Mon stack ne possède plus de proxy : c'est moins autonome, et c'est la seule façon de cohabiter sans casser la production de quelqu'un d'autre. Les images sont des builds multi-étapes avec `turbo prune`, pour n'envoyer dans l'image que le sous-ensemble du monorepo dont l'application a besoin.",
          'La CI fait le reste : vérification, tests, e2e, construction des images, puis déploiement par SSH. Un push sur la branche principale met le site à jour en 2 min 20, sans aucune étape manuelle.',
        ],
        detail: {
          heading: 'Ce que la cohabitation a imposé',
          bullets: [
            'Aucun proxy dans mon stack, découverte par étiquettes Docker',
            'Pas de liaison directe sur les ports 80 et 443',
            'Une base PostgreSQL dédiée par usage, jamais partagée entre services',
            'Images reproductibles, pour qu’un redéploiement n’emporte rien d’autre',
          ],
        },
      },
      {
        index: '05',
        title: 'Les pannes qui ont appris quelque chose',
        body: [
          "Trois incidents valent plus que le reste de cette étude de cas, parce qu'ils ont tous la même forme : un symptôme qui désigne le mauvais coupable.",
          "Le premier : Prisma refusait la connexion avec une erreur de port invalide. Le mot de passe PostgreSQL avait été généré en base64 et contenait un `/`, qui casse la chaîne de connexion. Génération en hexadécimal depuis, et il faut recréer le volume, parce que PostgreSQL n'applique le mot de passe qu'à la première initialisation d'un répertoire vide.",
          "Le deuxième, le plus instructif : un test d'intégration rouge aléatoirement. Trois fichiers de tests partageaient la même base et la vidaient dans leur `beforeEach`, or Vitest exécute les fichiers en parallèle par défaut. L'un effaçait les tables pendant qu'un autre était au milieu de son scénario. Conséquence réelle : la branche principale est passée au rouge et le déploiement a été silencieusement sauté, alors que la même révision était verte sur la pull request quelques minutes plus tôt.",
        ],
        detail: {
          heading: 'Ce que j’en ai tiré comme règles',
          bullets: [
            'Un secret qui entre dans une URL se génère en hexadécimal, jamais en base64',
            'Des tests qui partagent un état doivent être sérialisés explicitement, ou isolés par schéma',
            'Une CI verte sur la pull request ne garantit rien sur la branche principale : je vérifie le run après fusion',
            'Un build qui échoue sur une récupération réseau (polices Google) se relance avant d’être débogué',
          ],
        },
      },
      {
        index: '06',
        title: 'Retirer la bibliothèque d’animation',
        body: [
          "J'avais ajouté framer-motion pour les apparitions au défilement. En test, ses transitions au montage restaient parfois bloquées à une opacité nulle, de façon définitive : du contenu invisible, reproduit en développement comme sur un vrai build de production.",
          "La cause remontée n'était pas un bug de la bibliothèque : l'onglet n'étant pas au premier plan, il cessait d'être composité et la transition ne démarrait jamais. L'animation repartait normalement dès que l'onglet reprenait le focus. J'ai quand même retiré la dépendance. Une animation pilotée en JavaScript peut laisser du contenu invisible si quelque chose ne se déclenche pas, et aucune animation ne vaut ce risque sur une page qu'un recruteur ouvre une seule fois.",
          "Les apparitions passent maintenant par `animation-timeline: view()` en CSS, sous `@supports` et `prefers-reduced-motion`. Un navigateur sans le support affiche simplement le contenu dans son état final. Le piège, trouvé en production : si la plage d'animation se termine trop tard, un élément en bas de document ne peut jamais l'atteindre et reste à moitié transparent pour toujours.",
        ],
      },
    ],
    reflection: {
      label: "Ce que j'en retiens",
      text: "Le déploiement automatique n'est utile que si je regarde ce qu'il fait. La panne la plus coûteuse de ce projet n'a rien cassé : un test instable a mis la branche principale au rouge, le déploiement a été sauté, et la production est restée sur la version précédente sans que rien ne m'alerte. Depuis, je considère qu'une chaîne de livraison sans observation de ses propres échecs est une chaîne de livraison manuelle qui s'ignore.",
    },
    impact: [
      { label: 'Du push à la production', value: '2 min 20' },
      { label: 'Tests automatisés', value: '≈ 100' },
      { label: 'Étapes manuelles au déploiement', value: '0' },
      { label: 'Dépendance d’authentification', value: '1 (jose)' },
    ],
    closing:
      "Le site est en service depuis septembre 2026, avec sa base, son API, sa mesure d'audience auto-hébergée et son formulaire de contact vérifié de bout en bout. Ce que ce projet m'a surtout apporté, c'est l'exploitation : savoir ce qui tombe, pourquoi, et quoi regarder d'abord. C'est la partie qu'on n'apprend pas en lisant de la documentation.",
  },
  {
    slug: 'lecteur-livres-audio',
    title: 'Faire tenir une synthèse vocale sur deux cœurs, sans GPU',
    summary:
      'Lecteur de livres audio personnel : extraction PDF et EPUB, synthèse vocale française en local à 1,40x le temps réel sur un seul cœur de VPS, cache par phrase, et une interface installable qui lit hors ligne avec surlignage synchronisé.',
    sector: 'Projet personnel · Python et Next.js',
    tags: ['Python', 'Synthèse vocale', 'Performance', 'PWA', 'Contrainte mémoire'],
    year: '2026',
    readingTime: '6 min',
    meta: {
      client: 'Projet personnel, usage strictement mono-utilisateur',
      role: 'Seul sur tout : chaîne de traitement, worker, API, interface',
      timeline: '2026, V0 validée et V1 construite',
      whatChanged:
        'Une idée qui semblait demander un GPU loué devenue une chaîne qui tourne sur le serveur que j’ai déjà',
    },
    stack: [
      'Python 3.14',
      'uv',
      'PyTorch (CPU)',
      'Pocket TTS',
      'PyMuPDF',
      'Next.js',
      'PostgreSQL',
      'Docker',
      'pytest',
    ],
    linksNote:
      "Le code n'est pas public et l'application n'est pas ouverte : elle lit mes propres livres, qui sont protégés par le droit d'auteur. Je peux la montrer et en parler en entretien.",
    overview: {
      problem: [
        "Je voulais écouter mes PDF et mes EPUB avec une voix naturelle, idéalement la mienne, y compris hors ligne sur mon téléphone. Le chemin évident consistait à appeler une API de synthèse vocale, ce qui supposait d'envoyer le contenu de mes livres chez un tiers, à un coût proportionnel à la durée d'écoute.",
        "L'alternative était de tout faire tourner chez moi. Mais mon serveur est un VPS à 2 vCPU et 7,8 Gio de RAM, sans swap, qui héberge déjà sept conteneurs dont deux bases PostgreSQL. Et mon poste de développement n'a pas de GPU NVIDIA, donc aucun CUDA ni d'un côté ni de l'autre.",
        "L'absence de swap est la contrainte qui a tout structuré : un dépassement mémoire ne ralentit pas la machine, il déclenche le tueur d'OOM, qui viserait le plus gros consommateur, c'est-à-dire une de mes bases de données. Un worker de synthèse mal plafonné pouvait donc faire tomber un service qui n'a rien à voir.",
      ],
      solution: [
        "Une V0 qui ne construit rien et ne répond qu'à une question : est-ce que la chaîne est viable sur cette machine ? Trois conditions mesurables ont été posées avant d'écrire la moindre fonctionnalité, et le plan B du GPU loué restait ouvert jusqu'à leur vérification.",
        "Les trois ont été validées, dont la vitesse à 1,40x le temps réel sur un seul cœur, ce qui écarte le GPU loué. La V1 est ensuite construite autour de cette mesure : génération par phrase avec cache sur disque, worker plafonné en mémoire, et une interface installable qui garde l'audio hors ligne.",
      ],
    },
    approachIntro:
      "Mesurer avant de choisir, et garder un plan B ouvert jusqu'à ce que la mesure le rende inutile.",
    methods: [
      'Prototype de validation (V0)',
      'Mesure de débit sur la machine cible',
      'Écoute comparative',
      'Isolation derrière une interface',
      'Cache sur disque',
      'Plafonnement mémoire',
    ],
    steps: [
      {
        index: '01',
        title: 'Une V0 qui ne sert qu’à décider',
        body: [
          "La question n'était pas de savoir comment construire l'application, mais s'il fallait la construire là. J'ai donc écrit une V0 jetable qui parcourt les sept étapes de la chaîne, de l'extraction du texte à un fichier audio écoutable, avec un critère d'arrêt écrit à l'avance pour chacune.",
          "Les trois conditions étaient : une extraction propre sur de vrais livres, un débit suffisant sur le serveur cible, et une voix acceptable à l'écoute. Si l'une échouait, le plan B prenait le relais : un modèle plus lourd sur un GPU loué en serverless, avec son coût et sa dépendance.",
        ],
        detail: {
          heading: 'Les trois conditions, et leur verdict',
          bullets: [
            'Extraction propre : oui, validée sur deux livres réels, PDF et EPUB',
            'Serveur assez rapide : oui, 1,40x le temps réel sur un seul cœur',
            'Voix acceptable : oui, jugée à l’écoute d’un chapitre entier',
            'Conséquence : le plan B du GPU loué est écarté, la V1 se construit sur le serveur existant',
          ],
        },
      },
      {
        index: '02',
        title: 'Choisir un moteur, puis l’isoler derrière une interface',
        body: [
          "Pocket TTS a été retenu : il tourne sur CPU, gère le français comme un modèle dédié et sait cloner une voix à partir d'un échantillon. Kokoro a été écarté sur un critère purement subjectif et parfaitement assumé, la voix française jugée trop plate à l'écoute, qui est le seul critère qui compte pour un livre de dix heures.",
          "Un choix de modèle à six mois de durée de vie ne doit pas s'infiltrer dans toute l'application. C'est la seule abstraction que j'ai prévue à l'avance : un module expose `Engine`, `Voice` et `Audio`, et une unique classe connaît la bibliothèque concrète. Changer de moteur, y compris pour le plan B sur GPU, se limite à une nouvelle classe et un changement de configuration.",
        ],
        table: {
          headers: ['Option', 'Atout', 'Pourquoi elle n’a pas été retenue'],
          rows: [
            [
              'API de synthèse hébergée',
              'Aucune contrainte machine, meilleure qualité disponible',
              'Envoie le contenu de livres protégés chez un tiers, à un coût proportionnel à l’écoute',
            ],
            [
              'Kokoro en local',
              'Léger, rapide sur CPU',
              'Voix française jugée trop plate à l’écoute sur un format long',
            ],
            [
              'Pocket TTS en local',
              'CPU, modèle français dédié, clonage de voix, poids sous licence ouverte',
              'Sans objet, retenu après validation du débit sur la machine cible',
            ],
            [
              'Modèle lourd sur GPU loué',
              'Qualité maximale, aucune contrainte de CPU',
              'Plan B conservé jusqu’à la mesure, écarté dès que 1,40x a été constaté',
            ],
          ],
          chosenRow: 2,
        },
        code: {
          label: 'La seule abstraction prévue d’avance',
          language: 'Python',
          filename: 'src/reader/tts.py',
          code: `class Engine(Protocol):
    """Contrat minimal attendu par le reste de l'app."""

    name: str
    sample_rate: int
    supports_voice_cloning: bool

    def load_voice(self, source: VoiceSource) -> Voice: ...

    def synthesize(self, text: str, voice: Voice) -> Audio: ...

    def synthesize_stream(
        self, text: str, voice: Voice, stop: threading.Event | None = None
    ) -> Iterator[Audio]: ...`,
          caption:
            "Un `Protocol` plutôt qu'une classe de base : les implémentations n'héritent de rien et le typage reste vérifié statiquement. `Voice` est une poignée opaque dont le contenu appartient au moteur, ce qui évite qu'un détail de Pocket TTS fuite dans le worker ou l'API.",
        },
      },
      {
        index: '03',
        title: 'Le cache par phrase, qui rend la génération interruptible',
        body: [
          "La génération se fait phrase par phrase, et la mesure a montré que c'est aussi le mode le plus rapide : ce n'était donc pas un compromis entre vitesse et granularité, mais le meilleur des deux.",
          "Chaque phrase synthétisée est mise en cache sur disque. Ce qui change tout, c'est le comportement en cas d'interruption : un livre de dix heures dont la génération s'arrête à la moitié reprend là où elle s'est arrêtée, sans rien refaire. Sur une machine à deux cœurs, où une génération complète se compte en heures, c'est la différence entre une fonctionnalité utilisable et une démonstration.",
        ],
      },
      {
        index: '04',
        title: 'Régler les silences après les avoir écoutés',
        body: [
          "Le premier rendu enchaînait les phrases en 0,25 s et donnait un débit précipité, inécoutable sur la durée. Après comparaison à l'oreille, les valeurs retenues sont 0,40 s entre phrases et 0,90 s entre paragraphes, la pause de paragraphe restant au double de celle de phrase, sans quoi un changement de locuteur ne s'entend plus.",
          "Le détail qui rend ce réglage peu coûteux : les silences ne passent pas par le modèle, et la clé de cache ne les contient pas. Régénérer un livre entier avec d'autres pauses prend quelques secondes et zéro synthèse. Le seul coût est la durée d'écoute, ici 4 % de plus, soit 24 minutes sur un livre de dix heures, ce que je préfère largement à un débit pressé.",
        ],
      },
      {
        index: '05',
        title: 'Écouter hors ligne, et suivre le texte',
        body: [
          "L'interface est une application installable qui garde l'audio en local, parce que l'usage visé est le trajet sans réseau. Elle reprend la position de lecture, gère les marque-pages, et surligne le texte en synchronisation avec l'audio, ce qui tombe naturellement de la découpe par phrase : la durée de chaque segment est connue puisqu'elle a été générée séparément.",
          "L'application est volontairement fermée et authentifiée. Elle lit mes propres livres, qui sont protégés, donc elle n'a aucune raison d'être publique. C'est une décision d'architecture autant qu'une décision juridique : elle justifie un dépôt séparé et un déploiement séparé, et elle interdit de la fusionner avec mon site vitrine, qui ne doit pas tomber à cause d'un bug du worker.",
        ],
      },
    ],
    reflection: {
      label: "Ce que j'en retiens",
      text: "La contrainte qui a le plus façonné ce projet n'était pas la qualité du modèle, mais l'absence de swap sur le serveur. Une limite d'exploitation, pas de code. Je l'ai découverte en vérifiant les ressources réelles de la machine au lieu de me fier à ce que je croyais savoir d'elle, et elle a changé l'architecture du worker avant la première ligne. Depuis, je commence par mesurer la machine cible.",
    },
    impact: [
      { label: 'Débit de synthèse', value: '1,40x temps réel' },
      { label: 'Coût GPU', value: '0' },
      { label: 'Pause retenue (phrase / paragraphe)', value: '0,40 s / 0,90 s' },
      { label: 'Surcoût en durée d’écoute', value: '+4 %' },
    ],
    closing:
      "La V0 est validée et la V1 construite et vérifiée dans le navigateur : lecteur audio, reprise de position, marque-pages, surlignage synchronisé, écoute hors ligne. Reste le déploiement sur le VPS et mes propres enregistrements de voix. Ce projet est celui qui m'a le plus appris sur les contraintes d'exécution, parce que rien n'y était négociable : ni la machine, ni l'absence de GPU, ni les 7,8 Gio sans swap.",
  },
];

/** Finds a case study by slug, for the `/work/[slug]` route. */
export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
