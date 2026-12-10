export interface StackArea {
  title: string;
  summary: string;
  skills: string[];
}

/**
 * The ten technologies to put in front of someone who reads for eight seconds.
 *
 * Not a ranking and not everything: the subset used on a real project in the
 * last two years, which is what the rest of the page then backs up. Each entry
 * must also appear in an area below, and a test enforces it, so this list can
 * never drift into claiming something the stack does not.
 */
export const coreSkills: string[] = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Prisma',
  'Tailwind CSS',
  'Docker',
  'Vitest',
];

/**
 * Grouped so the section reads as capabilities rather than a keyword dump, and
 * ordered the way a technical reader scans it: the code first, then what keeps
 * it alive in production, and the product/design background last, where it
 * reads as a differentiator instead of a change of job title.
 *
 * Only tools actually used on a real project. A stack list that includes
 * everything proves nothing.
 */
export const stackAreas: StackArea[] = [
  {
    title: 'Frontend',
    summary: 'Des interfaces typées, accessibles, et qui restent lisibles après deux ans.',
    skills: [
      'TypeScript',
      'React',
      'Next.js (App Router)',
      'Tailwind CSS',
      'Material UI',
      'HTML / CSS',
      'Accessibilité WCAG',
    ],
  },
  {
    title: 'Backend & API',
    summary: "Des services dont le contrat est explicite et validé à l'entrée.",
    skills: ['Node.js', 'Express', 'REST', 'GraphQL (Yoga)', 'Moleculer', 'Zod', 'OAuth2 / JWT'],
  },
  {
    title: 'Données',
    summary: 'Modéliser avant de coder, et faire porter les invariants par le schéma.',
    skills: ['PostgreSQL', 'Prisma', 'Migrations versionnées', 'Modélisation relationnelle'],
  },
  {
    title: 'Tests & qualité',
    summary: 'Écrits avec le code, pas après. Ce qui franchit une frontière est testé.',
    skills: [
      'Vitest',
      'Playwright',
      'Mocha',
      'pytest',
      'TypeScript strict',
      'ESLint / Prettier',
      'Revue de code',
      'Git',
    ],
  },
  {
    title: 'Infra & déploiement',
    summary: 'De quoi mettre en ligne et exploiter ce que je développe.',
    skills: [
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'Traefik',
      'VPS Linux',
      'pnpm workspaces',
      'Turborepo',
      'Umami auto-hébergé',
    ],
  },
  {
    title: 'Python & IA',
    summary: "Mon second langage, surtout là où il n'y a pas de meilleur choix.",
    skills: ['Python', 'uv', 'PyMuPDF', 'PyTorch (CPU)', 'Agents IA (Claude Code)', 'n8n'],
  },
  {
    title: 'Produit & conception',
    summary: "Le bagage que j'apporte en plus du code : savoir pourquoi un écran est comme il est.",
    skills: [
      'UX research',
      'Figma',
      'Design systems',
      'Design tokens',
      'User stories',
      'Scrum',
      'Git / Jira',
    ],
  },
];
