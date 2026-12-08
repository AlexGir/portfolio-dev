/**
 * The projects section of the one page.
 *
 * Short entries on purpose: what the thing is, what it runs on, and a link
 * when the code can be read. No results, no figures, no narrative — the two
 * projects whose code is mine have a full case study at `/work/[slug]`, and
 * the two that belong to SKALES are described by what was built rather than
 * by what it changed, because those measurements are product outcomes and
 * this site is about the engineering.
 *
 * Nothing here is written to impress. If a sentence cannot be backed in an
 * interview, in front of the code or the repository, it does not go in.
 */

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** The project's own name, not an outcome headline. */
  name: string;
  period: string;
  /** Employer, or "Projet personnel". */
  context: string;
  /** One or two sentences. What it is and what I did on it. */
  summary: string;
  stack: string[];
  links?: ProjectLink[];
  /** Why there is no link, in one short clause. */
  note?: string;
  /** Slug of the full case study, when there is one. */
  caseStudy?: string;
}

export const projects: Project[] = [
  {
    name: 'Plateforme SaaS SKALES',
    period: '2020 · 2025',
    context: 'SKALES',
    summary:
      "Plateforme web qui centralise la gestion des utilisateurs, des organisations, des licences et l'accès aux applications des clients. J'y suis intervenu côté React et côté services Node, du modèle de droits jusqu'aux écrans qui l'exposent.",
    stack: ['React', 'Node.js', 'Moleculer', 'Material UI', 'Mocha'],
    note: 'Code propriétaire, non public.',
  },
  {
    name: 'Bibliothèque de composants SKALES',
    period: '2020 · 2025',
    context: 'SKALES',
    summary:
      "Bibliothèque React d'environ 200 composants partagée par tous les produits de l'entreprise, construite à trois développeurs. Les couleurs et les libellés sont résolus à l'exécution, donc un même composant rend l'identité de n'importe quel client sans être modifié.",
    stack: ['React', 'Material UI', 'Storybook', 'Design tokens'],
    note: 'Code propriétaire, non public.',
  },
  {
    name: 'alexandregiraud.tech',
    period: '2026',
    context: 'Projet personnel',
    summary:
      "Le site et l'API de mon portfolio de product design, dans un seul dépôt : Next.js côté site, Express côté API, PostgreSQL pour les données, et une centaine de tests. Je l'héberge et le mets en ligne moi-même.",
    stack: [
      'TypeScript',
      'Next.js 15',
      'Express 5',
      'PostgreSQL',
      'Prisma',
      'Zod',
      'Vitest',
      'Playwright',
      'Docker',
    ],
    links: [
      { label: 'Code sur GitHub', href: 'https://github.com/AlexGir/portfolio-platform' },
      { label: 'Le site en production', href: 'https://alexandregiraud.tech' },
    ],
    caseStudy: 'monorepo-en-production',
  },
  {
    name: 'Lecteur de livres audio',
    period: '2026',
    context: 'Projet personnel',
    summary:
      "Chaîne Python qui extrait le texte d'un PDF ou d'un EPUB et le lit en synthèse vocale française, en local, à 1,40x le temps réel sur un seul cœur et sans GPU. Interface Next.js installable, écoute hors ligne, surlignage synchronisé.",
    stack: ['Python 3.14', 'PyTorch (CPU)', 'Pocket TTS', 'PyMuPDF', 'Next.js', 'pytest'],
    note: "Code non public : l'application lit mes propres livres, protégés par le droit d'auteur.",
    caseStudy: 'lecteur-livres-audio',
  },
];
