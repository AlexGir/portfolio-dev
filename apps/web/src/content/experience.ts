/**
 * The CV content: paid positions, then education.
 *
 * Reverse chronological, which is the only order a recruiter reads. This
 * replaces the narrative timeline of the portfolio version: each entry answers
 * "what was the job, what did you build, what did it run on" and stops there.
 * The detail lives in the case studies.
 *
 * Every figure quoted in a bullet comes from a case study in
 * `case-studies.ts`, which is itself sourced from measurements and decision
 * notes. Nothing is rounded up for effect and nothing is invented.
 */

export interface Position {
  /** Short period label; it sits in the left margin. */
  period: string;
  role: string;
  /** Employer, or "Indépendant". */
  org: string;
  /** One line situating the employer, for a reader who does not know it. */
  context: string;
  /** What was built. Two to four entries, each a single sentence. */
  bullets: string[];
  /** What it actually ran on. */
  tags: string[];
}

export interface Education {
  period: string;
  title: string;
  org: string;
  detail: string;
}

export const positions: Position[] = [
  {
    period: 'Depuis juin 2025',
    role: 'Développeur full stack freelance',
    org: 'Indépendant',
    context: 'Missions et projets personnels construits seul, de la conception à la production.',
    bullets: [
      'Monorepo complet mis en production : Next.js 15 et Express 5, PostgreSQL via Prisma, flux OAuth2 écrit à la main, une centaine de tests automatisés.',
      'Exploitation du serveur comprise : images Docker, reverse proxy Traefik, CI GitHub Actions, et un déploiement automatique en 2 min 20 sans étape manuelle.',
      'Lecteur de livres audio en Python : extraction PDF et EPUB, synthèse vocale française en local à 1,40x le temps réel sur un seul cœur, sans GPU.',
      'Usage des agents IA dans le travail de développement, évalué sur de vraies tâches plutôt que sur des démonstrations.',
    ],
    tags: [
      'TypeScript',
      'Next.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Docker',
      'GitHub Actions',
      'Python',
    ],
  },
  {
    period: '2021 · 2025',
    role: 'Développeur full stack et responsable du design produit',
    org: 'SKALES',
    context:
      "Éditeur de SaaS B2B pour des laboratoires de recherche, des structures de santé et des équipes d'innovation.",
    bullets: [
      "Refonte de la plateforme de gestion de projets sans interruption de service : parcours critique ramené de 15 à 7 étapes, et 17 à 20 % de projets supplémentaires menés jusqu'au bout, mesurés avec l'instrumentation que j'ai posée.",
      "Initiateur du design system et co-développeur de la bibliothèque React partagée par tout l'écosystème : environ 200 composants, thémables à l'exécution pour chaque client sans qu'une ligne de composant change.",
      "Applications clientes livrées de l'interface au service, dans un rythme Scrum avec livraisons par incréments et revue de code.",
    ],
    tags: ['React', 'Node.js', 'Moleculer', 'Material UI', 'Design system', 'Mocha', 'Scrum'],
  },
  {
    period: 'Stage · 2020',
    role: 'Développeur web et UX/UI designer',
    org: 'SKALES',
    context: "Stage d'entrée dans l'entreprise, prolongé en CDI.",
    bullets: [
      "Audit d'interface de Simptopy, la plateforme web de l'entreprise, puis refonte complète du parcours.",
      "Première prise en main de la stack que j'ai gardée ensuite : React, Node, et les tests sous Mocha.",
    ],
    tags: ['React', 'Node.js', 'Mocha', 'Audit UX'],
  },
];

/**
 * Periods are the diploma labels rather than year ranges: the exact years are
 * not in the sources this content was written from, and an approximate date on
 * a CV is the kind of detail an interviewer checks.
 */
export const education: Education[] = [
  {
    period: 'Master',
    title: 'Master informatique, spécialité interaction homme-machine',
    org: 'Université Paris-Saclay',
    detail:
      "Moitié génie logiciel, moitié conception et évaluation d'interfaces. Travaux auprès de chercheurs sur les méthodes d'évaluation, et premières interfaces conçues puis testées dans des conditions professionnelles.",
  },
  {
    period: 'Licence',
    title: 'Licence informatique',
    org: 'Université Paris-Sud, aujourd’hui Paris-Saclay',
    detail:
      'Algorithmique, gestion des données, et développement web dans plusieurs langages dont JavaScript.',
  },
];
