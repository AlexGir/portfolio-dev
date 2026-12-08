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
    context: 'Missions et projets personnels, construits seul de bout en bout.',
    bullets: [
      'Monorepo complet mis en production : Next.js 15 et Express 5, PostgreSQL via Prisma, flux OAuth2 écrit à la main, une centaine de tests automatisés, et le déploiement qui va avec.',
      'Lecteur de livres audio en Python : extraction PDF et EPUB, puis synthèse vocale française en local à 1,40x le temps réel sur un seul cœur et sans GPU.',
      'Usage des agents IA dans le travail de développement, évalué sur de vraies tâches plutôt que sur des démonstrations.',
    ],
    tags: ['TypeScript', 'Next.js', 'Express', 'PostgreSQL', 'Prisma', 'Python', 'Docker'],
  },
  {
    period: '2021 · 2025',
    role: 'Développeur full stack et responsable du design produit',
    org: 'SKALES',
    context:
      "Éditeur de SaaS B2B pour des laboratoires de recherche, des structures de santé et des équipes d'innovation.",
    bullets: [
      "Refonte de la plateforme de gestion de projets sans jamais interrompre le service, par incréments livrables : modèle de droits, affichage selon le rôle de l'utilisateur, libellés et thèmes propres à chaque organisation.",
      "Co-développeur de la bibliothèque React partagée par tout l'écosystème : environ 200 composants dont les couleurs et les libellés sont résolus à l'exécution, pour qu'un même composant serve tous les clients. J'en tenais aussi le design system.",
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
      "Refonte de Simptopy, la plateforme web de l'entreprise, de l'audit de l'existant jusqu'au développement des écrans.",
      "Première prise en main de la stack que j'ai gardée ensuite : React, Node, et les tests sous Mocha.",
    ],
    tags: ['React', 'Node.js', 'Mocha'],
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
