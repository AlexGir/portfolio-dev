/**
 * The two technical case studies, published at `/work/[slug]`.
 *
 * Only projects whose code is mine: the monorepo behind the product design
 * portfolio, and the audio book reader. The SKALES work is listed on the home
 * page without a case study, because telling it properly would mean telling
 * product outcomes that belong on the design portfolio rather than here.
 *
 * Written to be read, not to impress. Short paragraphs, plain words, one idea
 * at a time, and no source excerpts: a case study is where you explain what
 * you decided and why, and the repository is where someone reads the code.
 *
 * Every figure comes from a measurement or from the repository itself. If a
 * number cannot be sourced it does not go in.
 */

export interface CaseStudyMeta {
  client: string;
  role: string;
  timeline: string;
  whatChanged: string;
}

/** A decision table: the "why this option and not the others" of a case study. */
export interface DecisionTable {
  headers: string[];
  rows: string[][];
  /** Row index (0-based) to mark as the option that was chosen. */
  chosenRow?: number;
}

export interface ProcessStep {
  index: string;
  title: string;
  body: string[];
  table?: DecisionTable;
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
  title: string;
  /** Two sentences at most, in plain language. */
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
    title: 'Un site et son API, construits et mis en ligne seul',
    summary:
      "Mon portfolio de product design tourne sur un monorepo que j'ai écrit entièrement : un site Next.js, une API Express à part, une base PostgreSQL, et une mise en ligne qui part toute seule quand je pousse sur la branche principale.",
    sector: 'Projet personnel · en service',
    tags: ['Next.js', 'Express', 'PostgreSQL', 'OAuth2', 'Tests'],
    year: '2026',
    readingTime: '5 min',
    meta: {
      client: 'Projet personnel, en service depuis septembre 2026',
      role: 'Seul : architecture, code, tests, mise en ligne',
      timeline: 'Depuis septembre 2026',
      whatChanged: 'Un site vitrine devenu une vraie application, que je fais tourner moi-même',
    },
    stack: [
      'TypeScript',
      'Next.js 15',
      'React 19',
      'Express 5',
      'PostgreSQL',
      'Prisma',
      'Zod',
      'Vitest',
      'Playwright',
      'Docker',
      'pnpm + Turborepo',
    ],
    links: [
      { label: 'Code sur GitHub', href: 'https://github.com/AlexGir/portfolio-platform' },
      { label: 'Le site en production', href: 'https://alexandregiraud.tech' },
    ],
    overview: {
      problem: [
        "La plupart des portfolios de développeur sont une page mise en ligne en un clic chez un hébergeur qui s'occupe de tout le reste. Je voulais tenir moi-même la partie qu'on ne voit pas : une base, des comptes, un serveur.",
        "Le périmètre est donc volontairement large pour un site vitrine : une API séparée avec connexion par GitHub et Google, une base relationnelle, des tests, et une mise en ligne sans intervention. Le serveur est partagé avec d'autres services, qui ne devaient pas tomber à cause de moi.",
      ],
      solution: [
        "Deux applications dans un même dépôt, qui ne s'importent jamais l'une l'autre : le site en Next.js, l'API en Express. Entre les deux, un paquet de schémas qui sert de contrat, utilisé par l'API pour valider et par le site pour typer.",
        "Tout ce qui entre est vérifié, y compris la configuration au démarrage. S'il manque une variable, le serveur refuse de démarrer et dit laquelle, au lieu de tomber trois jours plus tard sur un appel.",
      ],
    },
    approachIntro:
      "Traiter un projet personnel comme un projet de travail : pas de secret en clair, pas d'étape manuelle, pas de dépendance que je ne saurais pas remplacer.",
    methods: [
      'Monorepo',
      'Validation par schéma',
      'Tests unitaires et d’intégration',
      'Tests de bout en bout',
      'Mise en ligne automatisée',
    ],
    steps: [
      {
        index: '01',
        title: 'Deux services plutôt qu’un seul',
        body: [
          "Le choix par défaut aurait été de tout mettre dans Next.js. J'ai préféré une API séparée, et c'est un choix qui se discute.",
          "Ce que j'y gagne : l'API se teste sans lancer le framework, elle redémarre sans toucher au site, et le contrat entre les deux est écrit quelque part. Ce que ça coûte : un conteneur de plus et une configuration CORS à tenir.",
        ],
        table: {
          headers: ['Option', 'Atout', 'Pourquoi je ne l’ai pas prise'],
          rows: [
            [
              'Tout dans Next.js',
              'Une seule mise en ligne',
              'Le site tombe avec l’API, et la logique serveur est difficile à tester seule',
            ],
            [
              'Deux dépôts séparés',
              'Cycles de vie indépendants',
              'Il faut publier et versionner le paquet partagé, pour un projet à un seul auteur',
            ],
            [
              'Un dépôt, deux applications',
              'Mises en ligne séparées, contrat commun, API testable seule',
              'Retenu',
            ],
          ],
          chosenRow: 2,
        },
      },
      {
        index: '02',
        title: 'Écrire la connexion OAuth2 à la main',
        body: [
          "On se connecte par GitHub ou par Google, sans mot de passe à retenir. La bibliothèque que je comptais utiliser a été abandonnée pendant la conception. Plutôt que d'installer un framework d'authentification complet pour deux fournisseurs, j'ai écrit l'échange moi-même.",
          "Les sessions tiennent sur deux jetons. Un jeton d'accès court, qui se vérifie sans aller en base. Un jeton de renouvellement, lui stocké en base parce qu'il doit pouvoir être révoqué, et remplacé à chaque usage. Seule son empreinte est enregistrée, jamais le jeton lui-même : une fuite de la base ne donnerait rien de réutilisable.",
        ],
      },
      {
        index: '03',
        title: 'Cohabiter sur un serveur partagé',
        body: [
          "La première version embarquait son propre reverse proxy. En arrivant sur le serveur, j'ai vu qu'il en tournait déjà un pour d'autres projets, et que deux ne peuvent pas se partager les mêmes ports.",
          "J'ai retiré le mien et déclaré mes services auprès de celui qui était là, comme les autres l'avaient fait avant moi. Mon installation est moins autonome, et c'est la seule façon de ne pas casser la production de quelqu'un d'autre.",
        ],
      },
      {
        index: '04',
        title: 'Deux pannes qui ont servi',
        body: [
          'Les deux ont la même forme : le symptôme désigne le mauvais coupable.',
          "La première, Prisma refusait de se connecter en parlant d'un port invalide. Le mot de passe de la base avait été généré en base64 et contenait une barre oblique, qui coupe l'URL de connexion en deux. Je les génère en hexadécimal depuis.",
          'La seconde est plus instructive. Un test devenait rouge au hasard : trois fichiers partageaient la même base et la vidaient chacun de leur côté, pendant que les autres tournaient. Résultat, la branche principale est passée au rouge, la mise en ligne a été sautée en silence, et la même révision était verte sur la pull request dix minutes plus tôt.',
        ],
      },
    ],
    reflection: {
      label: "Ce que j'en retiens",
      text: "Une mise en ligne automatique ne sert que si je regarde ce qu'elle fait. La panne la plus coûteuse du projet n'a rien cassé : un test instable a bloqué le déploiement, la production est restée sur l'ancienne version, et rien ne m'a prévenu. Je vérifie le résultat après chaque fusion depuis.",
    },
    impact: [
      { label: 'Du push à la production', value: '2 min 20' },
      { label: 'Tests automatisés', value: '≈ 100' },
      { label: 'Étapes manuelles au déploiement', value: '0' },
    ],
    closing:
      "Le site tourne depuis septembre 2026, avec sa base, son API et son formulaire de contact. Le code est public : c'est la façon la plus directe de vérifier ce qui est décrit ici.",
  },
  {
    slug: 'lecteur-livres-audio',
    title: 'Un lecteur de livres audio qui tourne sur mon serveur',
    summary:
      "Une chaîne en Python qui extrait le texte d'un PDF ou d'un EPUB et le lit à voix haute, en local et sans carte graphique, avec une interface installable sur le téléphone qui fonctionne hors ligne.",
    sector: 'Projet personnel · Python et Next.js',
    tags: ['Python', 'Synthèse vocale', 'Performance', 'Hors ligne'],
    year: '2026',
    readingTime: '4 min',
    meta: {
      client: 'Projet personnel, pour moi seul',
      role: 'Seul : traitement, worker, API, interface',
      timeline: '2026',
      whatChanged:
        'Une idée qui semblait demander une carte graphique louée devenue une chaîne qui tourne sur le serveur que j’ai déjà',
    },
    stack: [
      'Python 3.14',
      'uv',
      'PyTorch (CPU)',
      'Pocket TTS',
      'PyMuPDF',
      'Next.js',
      'PostgreSQL',
      'pytest',
    ],
    linksNote:
      "Le code n'est pas public et l'application n'est pas ouverte : elle lit mes propres livres, qui sont protégés par le droit d'auteur. Je peux la montrer en entretien.",
    overview: {
      problem: [
        "Je voulais écouter mes PDF et mes EPUB avec une voix correcte, y compris hors ligne dans le train. La solution évidente était d'appeler un service de synthèse vocale, donc d'envoyer le contenu de mes livres chez quelqu'un d'autre et de payer à la durée d'écoute.",
        "L'autre option était de tout faire tourner chez moi. Mon serveur a deux processeurs et 7,8 Go de mémoire, sans swap, et il héberge déjà sept conteneurs. Sans swap, un dépassement de mémoire ne ralentit pas la machine : le système tue le plus gros programme, c'est-à-dire une de mes bases de données. C'est cette contrainte qui a décidé du reste.",
      ],
      solution: [
        "D'abord une version jetable, qui ne répond qu'à une question : est-ce que ça tient sur cette machine ? Trois conditions mesurables, écrites avant de commencer, et un plan B gardé ouvert.",
        'Les trois sont passées, dont la vitesse : 1,40 fois plus vite que le temps réel sur un seul processeur. Le plan B de la carte graphique louée est tombé, et la vraie version s’est construite autour de cette mesure.',
      ],
    },
    approachIntro:
      'Mesurer avant de choisir, et garder un plan B jusqu’à ce que la mesure le rende inutile.',
    methods: [
      'Prototype de validation',
      'Mesure sur la machine cible',
      'Écoute comparative',
      'Cache sur disque',
      'Plafonnement mémoire',
    ],
    steps: [
      {
        index: '01',
        title: 'Une première version qui ne sert qu’à décider',
        body: [
          "La question n'était pas comment construire l'application, mais s'il fallait la construire là. J'ai écrit une version jetable qui va du fichier au son écoutable, avec un critère d'arrêt posé à l'avance à chaque étape.",
          "Trois conditions : une extraction propre sur de vrais livres, un serveur assez rapide, une voix écoutable sur la durée. Les trois sont passées. Si l'une avait échoué, je louais une carte graphique, avec son coût et sa dépendance.",
        ],
      },
      {
        index: '02',
        title: 'Choisir une voix, à l’oreille',
        body: [
          "Pocket TTS tourne sur processeur, gère le français et sait reproduire une voix à partir d'un échantillon. J'ai écarté Kokoro sur un critère entièrement subjectif : sa voix française m'a paru trop plate. Sur un livre de dix heures, c'est le seul critère qui compte.",
          "Un modèle qu'on peut vouloir changer dans six mois ne doit pas se répandre dans tout le code. C'est la seule abstraction que j'ai prévue d'avance : un seul fichier connaît la bibliothèque, le reste ne voit qu'une interface.",
        ],
        table: {
          headers: ['Option', 'Atout', 'Pourquoi je ne l’ai pas prise'],
          rows: [
            [
              'Service de synthèse en ligne',
              'Aucune contrainte de machine, meilleure qualité',
              'Envoie des livres protégés chez un tiers, et se paie à la durée d’écoute',
            ],
            ['Kokoro en local', 'Léger et rapide sur processeur', 'Voix française trop plate'],
            [
              'Pocket TTS en local',
              'Processeur, français, reproduction de voix',
              'Retenu après vérification de la vitesse sur la machine',
            ],
          ],
          chosenRow: 2,
        },
      },
      {
        index: '03',
        title: 'Générer phrase par phrase',
        body: [
          "L'audio est produit une phrase à la fois, et chaque phrase est gardée sur le disque. C'est aussi le découpage le plus rapide, donc il n'y avait rien à arbitrer.",
          "Ce que ça change : un livre de dix heures dont la génération s'arrête au milieu reprend là où elle en était. Sur une machine à deux processeurs, où une génération se compte en heures, c'est la différence entre un outil utilisable et une démonstration.",
        ],
      },
      {
        index: '04',
        title: 'Régler les silences en écoutant',
        body: [
          "La première version enchaînait les phrases en un quart de seconde. Ça donne un débit pressé, pénible au bout de dix minutes. Après comparaison à l'oreille : 0,40 s entre les phrases, 0,90 s entre les paragraphes.",
          "Les silences ne passent pas par le modèle et ne comptent pas dans le cache, donc changer les pauses sur un livre entier prend quelques secondes. L'écoute s'allonge de 4 %, soit vingt-quatre minutes sur dix heures, et je préfère largement ça.",
        ],
      },
    ],
    reflection: {
      label: "Ce que j'en retiens",
      text: "La contrainte qui a le plus compté n'était pas la qualité du modèle, mais l'absence de swap sur le serveur. Je l'ai vue en regardant la machine plutôt qu'en me fiant à ce que je croyais savoir d'elle, et elle a changé l'architecture avant la première ligne.",
    },
    impact: [
      { label: 'Vitesse de génération', value: '1,40x le temps réel' },
      { label: 'Coût de location GPU', value: '0' },
      { label: 'Pauses retenues', value: '0,40 s / 0,90 s' },
    ],
    closing:
      "La version d'essai a validé le principe, la vraie version est construite et vérifiée dans le navigateur : lecteur audio, reprise de la lecture, marque-pages, texte surligné en même temps que la voix, écoute hors ligne. L'application reste privée et authentifiée, puisqu'elle lit mes propres livres.",
  },
];

/** Finds a case study by slug, for the `/work/[slug]` route. */
export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
