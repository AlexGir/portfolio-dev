/**
 * Case study content — the single source of truth for both the homepage
 * "selected work" preview and the full `/work/[slug]` pages.
 *
 * Real work, told from the engineering side. Two professional projects at
 * SKALES (named because the company and the Simptopy platform are public) and
 * two personal projects whose code can be read.
 *
 * Nothing here is illustrative: every figure comes from a measurement, a
 * decision record or the repository itself. If a number cannot be sourced it
 * does not go in — a portfolio that invents metrics fails the first interview
 * question about them.
 */

export type CoverVariant = 'aurora' | 'grid' | 'orbit' | 'signal';

export interface CoverTone {
  variant: CoverVariant;
  /** Two hex colours the generated cover art is built from. */
  primary: string;
  secondary: string;
}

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
  cover: CoverTone;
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
    slug: 'skales-refonte-plateforme',
    title: 'Refondre une plateforme SaaS sans arrêter de la livrer',
    summary:
      "Refonte d'une plateforme SaaS B2B React/Node pendant que ses clients l'utilisaient : parcours critique ramené de 15 à 7 étapes et 17 à 20 % de projets supplémentaires menés jusqu'au bout, mesurés avec l'instrumentation que j'ai posée moi-même.",
    sector: 'SaaS B2B · recherche, santé, innovation',
    tags: ['React', 'Node.js', 'Refonte', 'Instrumentation', 'A/B testing'],
    year: '2020 · 2025',
    readingTime: '7 min',
    cover: { variant: 'aurora', primary: '#088057', secondary: '#38bdf8' },
    meta: {
      client: 'SKALES, plateforme de gestion de projets et d’applications',
      role: "Développeur web puis responsable du design produit, de l'audit en stage au pilotage en CDI",
      timeline: 'Septembre 2020 à mai 2025',
      whatChanged:
        'Une interface réservée à des experts devenue utilisable, et donc vendable, à des clients sans bagage technique',
    },
    stack: ['React', 'Node.js', 'Moleculer', 'Material UI', 'Mocha', 'Google Analytics', 'Git'],
    linksNote:
      "Le code appartient à SKALES et n'est pas public. La plateforme est un produit commercialisé : je peux la détailler en entretien, captures comprises, mais rien de propriétaire ne figure sur ce site.",
    overview: {
      problem: [
        "SKALES édite une plateforme SaaS qui centralise la gestion des utilisateurs, des organisations, des licences et l'accès aux applications de ses clients. Elle avait été construite par des ingénieurs pour des scientifiques, sans jamais être confrontée à ses utilisateurs : parcours lents, étapes superflues, bugs récurrents, et aucune cohérence visuelle faute de socle commun.",
        'Deux pressions arrivaient en même temps. La clientèle changeait : de plus en plus de clients hors du monde scientifique, dont des équipes médicales sans aucune formation technique. Et le périmètre fonctionnel explosait : gestion fine des droits, thèmes par client, paiement et messagerie à intégrer.',
        "La contrainte de départ n'était pas technique mais de méthode : la plateforme était en service, facturée, et il n'y avait aucune fenêtre pour un arrêt. Tout devait se faire par incréments livrables, dans le rythme Scrum existant.",
      ],
      solution: [
        "Une refonte conduite comme une suite de chantiers mesurables plutôt qu'un empilement de correctifs : instrumenter, trancher sur les chiffres, livrer, comparer. Le parcours le plus critique a été reconstruit, l'affichage adapté au rôle de chaque utilisateur, le modèle de droits rendu lisible, et chaque organisation a pu adopter son vocabulaire et son identité visuelle.",
        "Mon profil a surtout servi sur les frontières : je pouvais intégrer moi-même ce qui manquait pour mesurer, spécifier un changement en sachant ce qu'il coûterait côté serveur, et défendre un chantier de design avec un chiffrage de coût plutôt qu'un argument de confort.",
      ],
    },
    approachIntro:
      "Mesurer d'abord, parce qu'un ressenti ne priorise pas un backlog et qu'une refonte sans référence ne se démontre jamais.",
    methods: [
      'Instrumentation (clics, abandons, temps par écran)',
      'Google Analytics, funnels, heatmaps',
      'Entretiens clients et utilisateurs',
      'Analyse experte (Gestalt, biais cognitifs)',
      "Tests d'utilisabilité",
      'A/B testing',
      'Scrum',
    ],
    steps: [
      {
        index: '01',
        title: "Poser l'instrumentation avant de discuter des écrans",
        body: [
          "Les retours existaient déjà, en volume : les clients centralisaient les plaintes de leurs équipes. Mais « je suis perdu » ne dit pas où, et surtout ne permet pas de classer. J'ai commencé par rendre le produit mesurable.",
          "Les trackers dont j'avais besoin (clics, abandons, temps passé par écran) n'existaient pas et n'étaient pas priorisés dans le backlog. Je les ai intégrés moi-même. C'est le premier endroit où le double profil a payé : je n'ai pas eu à attendre un arbitrage pour obtenir mes propres données.",
          "Le croisement décisif a été le temps passé par écran rapporté au rôle de l'utilisateur sur le projet. Il a montré qu'une grande partie de chaque écran ne concernait qu'un profil, et que les décrochages mesurés tombaient exactement là où les clients se plaignaient.",
        ],
        detail: {
          heading: 'Ce que le croisement a montré',
          bullets: [
            'Le ressenti de surcharge correspondait à une surcharge réelle, mesurable écran par écran',
            'Une large part de chaque écran ne concernait que certains rôles du projet',
            'Les plaintes des clients et les abandons mesurés pointaient les mêmes moments du parcours',
            "L'instrumentation posée à ce moment est restée la référence avant/après de toute la refonte",
          ],
        },
      },
      {
        index: '02',
        title: 'Ramener le parcours critique de 15 à 7 étapes',
        body: [
          "Le parcours le plus critique allait de la création d'un projet jusqu'à une application intégrée et utilisable. Son point noir était l'attribution des licences : un enchaînement incompris, et aucun moyen de désactiver proprement une licence une fois posée. Les funnels montraient précisément à quelle étape les utilisateurs s'arrêtaient.",
          "Je l'ai repris de bout en bout : regrouper les étapes qui relevaient d'une même décision, supprimer celles que la plateforme pouvait déduire seule, et rendre chaque action réversible. La réversibilité était la partie coûteuse, parce qu'elle touchait le modèle de données et non l'écran : désactiver une licence proprement supposait de décider ce qu'il advenait de ce qui en dépendait.",
          "Chaque version est passée par un prototype puis un A/B test avant déploiement, et la comparaison avant/après s'est appuyée sur l'instrumentation de l'étape 01.",
        ],
        detail: {
          heading: 'De 15 à 7 étapes',
          bullets: [
            'Regroupement des étapes qui relevaient d’une même décision',
            'Suppression de tout ce que la plateforme pouvait déduire seule',
            'Chaque action rendue réversible, désactivation d’une licence comprise',
            'Validation par A/B test avant déploiement, puis comparaison avant/après',
          ],
        },
      },
      {
        index: '03',
        title: "Adapter l'affichage au rôle plutôt qu'ajouter des filtres",
        body: [
          "Pour la surcharge d'information, trois chemins étaient ouverts : garder l'interface complète en ajoutant des filtres, laisser chaque utilisateur personnaliser son affichage, ou adapter l'affichage au rôle. Les deux premiers étaient beaucoup moins chers à construire, ce qui est précisément pourquoi il fallait les regarder sérieusement.",
          "Nous avons retenu un double niveau : par défaut l'affichage suit le rôle de l'utilisateur sur le projet, et un administrateur peut accorder une visibilité supplémentaire à une personne précise. Le coût de ce choix est un modèle de droits plus riche à porter côté serveur, assumé parce que la soupape administrateur évitait la dérive classique de ce genre de système, où chaque cas particulier devient un nouveau rôle.",
        ],
        table: {
          headers: ['Option', 'Ce qu’elle réglait', 'Pourquoi elle ne suffisait pas'],
          rows: [
            [
              'Interface complète + filtres',
              'Aucun développement structurant, entièrement réversible',
              "Déplace le problème : il faut déjà savoir quoi filtrer pour s'y retrouver",
            ],
            [
              'Personnalisation libre par utilisateur',
              'Chacun obtient exactement son écran',
              'Demande un effort de configuration que nos utilisateurs ne feraient pas',
            ],
            [
              "Affichage adapté au rôle, ajustable par l'admin",
              'Le bon écran par défaut sans effort, avec une soupape pour les cas particuliers',
              'Sans objet, option retenue malgré un modèle de droits plus lourd',
            ],
          ],
          chosenRow: 2,
        },
      },
      {
        index: '04',
        title: 'Rendre un modèle de droits compréhensible sans le simplifier',
        body: [
          "La gestion des droits ralentissait la mise en place d'un projet entier. Plutôt que de réduire le modèle, qui correspondait à de vrais besoins, j'ai travaillé sur ce qu'on en expose : des profils prêts à l'emploi (utilisateur, manager, administrateur) couvrant la majorité des cas, et une interface dédiée pour ajuster un profil ou les droits d'une personne précise.",
          "Un manager peut régler une sous-sélection de droits pour les membres de son projet, sur ce projet uniquement, sans toucher au reste de l'organisation. Côté interface, les droits sont regroupés en familles repliables pour en cocher un ensemble d'un coup, et surtout chaque droit est formulé en langage métier avec ses conséquences explicites avant validation. C'est le genre de détail qui ne coûte presque rien au développement et qui vide une file de tickets.",
        ],
      },
      {
        index: '05',
        title: 'Labels et thèmes par organisation : une décision de schéma',
        body: [
          "En revue des tickets clients, un collègue et moi avons repéré une série récurrente : le vocabulaire de la plateforme ne correspondait pas à celui du métier de chaque client. Un lexique neutre unique n'aurait satisfait personne, et renommer au cas par cas n'aurait pas tenu.",
          "Nous avons comparé le temps passé à traiter ces tickets avec le coût d'une fonctionnalité de libellés personnalisables. Le calendrier a emporté la décision : la refonte et la personnalisation des thèmes touchaient déjà la base de données, donc le surcoût se limitait à l'incrément, alors que la même fonctionnalité six mois plus tard aurait demandé une seconde migration. Chaque organisation a pu adapter ses libellés, importer ses propres langues et appliquer son identité visuelle.",
          'Les thèmes ont servi un second usage non prévu au départ : proposer des variantes adaptées au daltonisme et à d’autres troubles visuels, sans ligne de code supplémentaire.',
        ],
        detail: {
          heading: 'Argumenter un chantier en coût, pas en confort',
          bullets: [
            "Le design n'était pas le poste prioritaire d'une startup : chaque chantier devait se justifier",
            "J'ai appris à chiffrer le temps de support perdu et les ventes freinées",
            'Et à présenter le moment comme un argument : le coût marginal dans une migration déjà prévue',
            'Cet argumentaire a débloqué plusieurs décisions, dont celle-ci',
          ],
        },
      },
    ],
    reflection: {
      label: "Ce que j'en retiens",
      text: "Une méthode doit survivre à celui qui la porte. J'avais installé des revues produit et des réflexes UX dans l'équipe, mais ils reposaient beaucoup sur ma présence. Depuis, je documente systématiquement les recherches, les décisions et les rituels, et c'est devenu une habitude de code autant que de produit : un fichier de décisions dans le dépôt, des commentaires qui expliquent le pourquoi et pas le quoi.",
    },
    impact: [
      { label: 'Étapes du parcours critique', value: '15 → 7' },
      { label: "Taux d'abandon", value: '≈ −25 % (relatif)' },
      { label: 'Projets menés jusqu’à une app utilisable', value: '+17 à 20 %' },
      { label: 'Méthode de validation', value: 'A/B test + avant/après' },
    ],
    closing:
      "La plateforme est devenue utilisable, et donc vendable, à des clients sans bagage scientifique. Les sollicitations du support ont baissé, et l'équipe produisait de nouveaux écrans plus vite, avec beaucoup moins d'allers-retours entre conception et développement. Rien de tout cela n'a demandé d'interruption de service.",
  },
  {
    slug: 'skales-bibliotheque-composants',
    title: 'Une bibliothèque de 200 composants, thémable à l’exécution',
    summary:
      "Design system et bibliothèque React de tout l'écosystème SKALES : environ 200 composants construits à trois développeurs, capables d'afficher l'identité visuelle de chaque client sans qu'une seule ligne de composant change.",
    sector: 'Design system · bibliothèque React',
    tags: ['React', 'Material UI', 'Design tokens', 'Storybook', 'Accessibilité'],
    year: '2020 · 2025',
    readingTime: '6 min',
    cover: { variant: 'grid', primary: '#38bdf8', secondary: '#34d399' },
    meta: {
      client: 'SKALES : plateforme, add-ons, apps clientes, outils low-code',
      role: 'Initiateur et responsable du design system, co-développeur de la bibliothèque React',
      timeline: 'Design system fin 2020, bibliothèque dès 2021',
      whatChanged:
        'Des composants réécrits par chaque application devenus un socle unique, thémable par client',
    },
    stack: ['React', 'Material UI', 'Storybook', 'Figma', 'Design tokens'],
    linksNote:
      "La bibliothèque appartient à SKALES et n'est pas publique. Les décisions et les chiffres cités ici viennent de mes propres notes de conception, que je peux présenter en entretien.",
    overview: {
      problem: [
        "Chaque application de l'écosystème recodait ses boutons, ses formulaires et ses tableaux, avec leurs petites différences et leurs bugs propres. Le même bouton existait en plusieurs versions, et chaque correction devait être répliquée dans chaque application, quand elle l'était.",
        "Le symptôme le plus parlant portait sur les états. Des boutons censés être désactivés ne l'affichaient pas : ni grisés ni masqués, ils invitaient à cliquer sur une action impossible. Sans gravité pour la sécurité, mais une source constante de confusion et de tickets.",
        "En parallèle, le produit devait afficher l'identité visuelle de chaque client. Avec les composants d'alors, cela voulait dire une variante de code par client, c'est-à-dire une impasse.",
      ],
      solution: [
        "Un système où tout part de décisions élémentaires nommées, les design tokens. Les composants ne contiennent aucune valeur en dur, donc changer de thème revient à changer les tokens et jamais les composants. C'est exactement ce qui a rendu possible le theming par client, et des variantes adaptées aux troubles visuels sans code supplémentaire.",
        "Et un système traité comme un produit, avec deux publics. Pour ceux qui construisent, la promesse était la vitesse et la fiabilité. Pour ceux qui en bénéficient, la cohérence et l'appropriation. Ce sont deux critères d'acceptation différents, donc deux façons de mesurer si le système marche.",
      ],
    },
    approachIntro:
      'Choisir la fondation en coût de production réel, puis traiter le système comme un produit versionné.',
    methods: [
      'Audit des composants existants',
      'Benchmark de fondations techniques',
      'Design tokens',
      'Développement React',
      'Figma + Storybook',
      'Contrastes WCAG',
    ],
    steps: [
      {
        index: '01',
        title: 'Choisir la fondation en raisonnant en heures de développement',
        body: [
          "Nous étions trois développeurs pour environ 200 composants. À ce rapport, le critère de choix n'est pas la liberté visuelle mais le coût d'implémentation de chaque état, chaque interaction clavier et chaque comportement d'accessibilité qu'il faudrait écrire soi-même.",
          "Material UI a été retenu après comparaison. L'argument décisif était la thématisation à l'exécution, exactement ce qu'il fallait pour afficher l'identité de chaque client depuis une configuration plutôt qu'un build par client. Son principal défaut, un style très reconnaissable, se corrigeait par nos propres tokens. Chakra UI a aussi été testé puis écarté : son écosystème était encore restreint à l'époque.",
        ],
        table: {
          headers: ['Option', 'Atout', 'Limite pour notre cas'],
          rows: [
            [
              'HTML/CSS natif',
              'Liberté visuelle totale, zéro dépendance',
              'Tout à reconstruire : états, accessibilité, navigation clavier. Coût intenable à trois',
            ],
            [
              'Bootstrap',
              'Connu de tous, rapide à démarrer',
              'Rendu daté et reconnaissable, thématisation profonde laborieuse',
            ],
            [
              'Material UI',
              'Thématisation dynamique, accessibilité intégrée, composants riches (tableaux, sélecteurs de date)',
              'Look Material à neutraliser, surcharges de style parfois verbeuses',
            ],
          ],
          chosenRow: 2,
        },
      },
      {
        index: '02',
        title: 'Des tokens avant les composants',
        body: [
          'Tout part de décisions élémentaires nommées : couleurs, typographie, espacements, rayons, états. Les composants ne lisent que des tokens, ce qui déplace la question du theming hors du code des composants une fois pour toutes.',
          "La palette d'origine posait un vrai problème d'accessibilité : le vert de la marque n'a qu'un contraste de 1,89:1 avec du texte blanc, loin des 4,5:1 requis. Plutôt que de le retirer, je lui ai donné un rôle où il fonctionne, accent sur fond sombre à 7,98:1, et confié les actions principales au bleu pétrole à 8,08:1. L'identité est préservée et les contrastes sont conformes. C'est la même méthode des rôles de couleur que j'applique sur mes propres projets, celui-ci compris.",
          "Côté typographie, les clients choisissaient leur police parmi les Google Fonts : le système fixait donc l'échelle et les graisses, pas la famille. Inter par défaut pour l'interface, pour sa lisibilité en petite taille et ses chiffres tabulaires dans les tableaux, et Manrope pour les titres.",
        ],
        detail: {
          heading: 'Répartition des rôles de couleur',
          bullets: [
            'Action principale : Bleu 700, texte blanc (8,08:1)',
            'Accent et mise en avant : Vert 400, texte Neutre 900 (7,98:1)',
            'Texte principal : Neutre 900 sur Neutre 100 (13,30:1)',
            'Erreur : 5,62:1 · Avertissement : 4,67:1, tous vérifiés selon les WCAG',
          ],
        },
      },
      {
        index: '03',
        title: 'Les états définis une fois, pas par application',
        body: [
          "Chaque composant interactif spécifie la même liste d'états : par défaut, survol, focus, actif, désactivé, chargement, erreur. Le bug des boutons désactivés ne pouvait plus réapparaître, puisque l'état n'était plus redéfini application par application.",
          "Le même raisonnement couvre la validation des saisies : quand annoncer une erreur, comment la formuler, et ce que l'utilisateur doit pouvoir faire ensuite. Ces règles vivent dans le système et dans sa documentation, pas dans la mémoire de chaque développeur.",
        ],
      },
      {
        index: '04',
        title: 'Faire vivre le système, et le développer moi-même',
        body: [
          "Un design system ne vaut que s'il reste la source de vérité. J'ai conçu la documentation pour qu'un composant Figma et son équivalent codé soient strictement identiques : Storybook côté code, et pour chaque composant une fiche avec cotes, typographies, couleurs et variantes d'états. Tout nouveau besoin client suivait le même chemin, sans raccourci.",
          "Participer au développement React aux côtés de deux développeurs a été déterminant, et c'est le point que je retiens pour un poste de développeur plus que pour un poste de design : la fidélité entre maquette et produit ne dépendait d'aucune traduction, et je concevais en connaissant le coût de chaque choix. Quelques développeurs ont trouvé le processus plus long au début ; la stabilité obtenue les a convaincus.",
        ],
        detail: {
          heading: 'La gouvernance en quatre temps',
          bullets: [
            'Nouveau besoin client identifié',
            'Prototype et validation',
            'Intégration simultanée dans Figma et Storybook',
            'Mise en production sur les applications',
          ],
        },
      },
    ],
    reflection: {
      label: "Ce que j'en retiens",
      text: "Poser une référence avant de changer. Les gains étaient évidents pour l'équipe et difficiles à chiffrer, parce que le coût des tickets d'interface n'avait jamais été suivi avant le projet. Aujourd'hui, je mets en place dès le lancement quelques indicateurs simples, tickets d'interface, temps de livraison d'un écran, taux de réutilisation, pour pouvoir démontrer la valeur d'un socle et pas seulement la constater.",
    },
    impact: [
      { label: 'Composants du système', value: '≈ 200' },
      { label: 'Produits SKALES couverts', value: 'La totalité' },
      { label: 'Vitesse sur les applications complexes', value: '×2 à ×2,5' },
      { label: 'Temps récupéré par développeur', value: '≈ ½ journée / semaine' },
    ],
    closing:
      "Au lancement, le gain sur la production d'un écran n'était que de 5 % environ, insuffisant pour rentabiliser l'effort de construction, et il fallait le dire. Une fois le système et la bibliothèque arrivés à maturité, nous produisions des applications complexes 2 à 2,5 fois plus vite que nos concurrents, un constat partagé par plusieurs clients.",
  },
  {
    slug: 'monorepo-en-production',
    title: 'Un monorepo en production, du schéma Prisma au reverse proxy',
    summary:
      'Plateforme personnelle en service : Next.js 15 et Express 5 dans un monorepo pnpm/Turborepo, PostgreSQL via Prisma, OAuth2 écrit à la main, une centaine de tests, et un déploiement automatique en 2 min 20 sur un VPS partagé derrière Traefik.',
    sector: 'Projet personnel · en production',
    tags: ['Next.js', 'Express', 'PostgreSQL', 'Docker', 'CI/CD', 'OAuth2'],
    year: '2026',
    readingTime: '8 min',
    cover: { variant: 'orbit', primary: '#34d399', secondary: '#fbbf24' },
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
    cover: { variant: 'signal', primary: '#fbbf24', secondary: '#f0abfc' },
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
