/**
 * Single source of truth for the portfolio's personal content.
 * Edit these values — nothing here is fetched or generated.
 *
 * This is the developer-facing portfolio (dev.alexandregiraud.tech). The
 * product design one (alexandregiraud.tech) leads with research and design
 * systems; here the engineering work is the subject and the design background
 * is the differentiator. Same person, two audiences.
 *
 * The site reads as a CV rather than a portfolio: one page, scannable, with
 * the case studies kept as depth for whoever wants it. So this file carries
 * both a long bio (for the full pages) and the short forms the one-pager uses.
 */

export interface SocialLink {
  label: string;
  href: string;
}

export interface ResumeLink {
  /** Served from `apps/web/public`. */
  href: string;
  /** Shown next to the link so a recruiter knows the file is current. */
  updated: string;
}

/**
 * One line of the identity block under the hero: the five facts a recruiter
 * checks before reading anything else. A CV header, not a feature list.
 */
export interface ProfileFact {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  /** The one-line positioning shown above the name. A job title, not a sentence. */
  role: string;
  location: string;
  /**
   * The hero line, one sentence. Deliberately shorter than `tagline`: at
   * display scale a three-clause sentence is read as a paragraph and skipped.
   */
  headline: string;
  /** Longer positioning, kept for the share card and the metadata. */
  tagline: string;
  /** The hero identity block. Label and value, in scanning order. */
  facts: ProfileFact[];
  /** Two paragraphs for the one-page profile block. */
  bioShort: string[];
  /** Full bio, one paragraph per entry. Used where there is room to read. */
  bio: string[];
  email: string;
  socials: SocialLink[];
  /**
   * Optional: the CV PDF is only linked when the file is actually shipped.
   * A dead "voir mon CV" link costs more than no link at all, and the dev CV
   * does not exist yet (the one on the design site is the Product Designer
   * version and would send the wrong signal here).
   */
  resume?: ResumeLink;
  /**
   * The other portfolio. Cross-linked rather than merged: a recruiter looking
   * for a developer and one looking for a product designer are not reading for
   * the same thing, and a single site that serves both ends up serving neither.
   */
  otherPortfolio: SocialLink & { note: string };
  /** Short, honest availability line shown near the contact CTA. */
  availability: string;
}

export const profile: Profile = {
  name: 'Alexandre Giraud',
  role: 'Développeur Full Stack · TypeScript',
  location: 'Île-de-France · télétravail',
  headline:
    'Je conçois et développe des applications web de bout en bout, de la base de données au serveur qui sert la page.',
  tagline:
    "Je conçois et développe des applications web de bout en bout, de la base de données à l'interface. Mon double parcours développement et UX me permet de faire le lien entre les contraintes techniques, le produit et ses utilisateurs.",
  facts: [
    { label: 'Expérience', value: 'Depuis 2020, en SaaS B2B' },
    { label: 'Formation', value: 'Master informatique & IHM, Paris-Saclay' },
    { label: 'Localisation', value: 'Île-de-France, télétravail' },
    { label: 'Recherche', value: 'CDI, CDD négociable, freelance' },
  ],
  bioShort: [
    "Je développe des applications web depuis 2020, en JavaScript et TypeScript, autour de React côté interface et de Node côté serveur. L'essentiel vient de SKALES, un éditeur de SaaS B2B dont les clients sont des laboratoires de recherche et des structures de santé : j'y suis entré en stage pour un audit d'interface et j'y suis resté près de cinq ans, sur la plateforme, sur la bibliothèque de composants et sur les applications livrées aux clients.",
    "Mon master d'informatique à Paris-Saclay était spécialisé en interaction homme-machine, moitié génie logiciel et moitié conception d'interfaces. Je livre aussi ce qui vient après le code : images Docker, CI GitHub Actions, VPS Linux. Ce site et son API tournent dans des conteneurs sur un serveur que j'administre, et un push sur la branche principale les déploie sans intervention.",
  ],
  bio: [
    "Je développe des applications web depuis 2020, en JavaScript et TypeScript, autour de React côté interface et de Node côté serveur. L'essentiel de cette expérience vient de SKALES, un éditeur de SaaS B2B dont les clients sont des laboratoires de recherche, des structures de santé et des entreprises qui font de l'innovation. J'y suis entré en stage pour un audit d'interface et j'y suis resté près de cinq ans, sur la plateforme, sur la bibliothèque de composants et sur les applications livrées aux clients.",
    "Ma formation est un master d'informatique à Paris-Saclay, spécialisé en interaction homme-machine : moitié génie logiciel, moitié conception et évaluation d'interfaces. C'est ce qui explique la façon dont je travaille aujourd'hui. Je sais ce qu'une fonctionnalité coûte à construire, et ce qu'une reprise coûte quand on change d'avis trois sprints plus tard, donc je pose la question au moment où elle sert encore à quelque chose.",
    "Côté technique, je travaille en TypeScript strict de la base de données à l'interface, avec Next.js et Express, PostgreSQL via Prisma, et des tests que j'écris en même temps que le code (Vitest pour les unités et l'intégration, Playwright pour les parcours). Je m'occupe aussi de ce qui vient après : images Docker, Compose, CI GitHub Actions et VPS Linux. Ce site et son API tournent dans des conteneurs sur un serveur que j'administre, et un push sur la branche principale les déploie sans intervention.",
    "Depuis juin 2025 je suis en freelance, et je consacre une partie de mon temps à mes propres projets, qui sont aussi mon terrain d'essai : un monorepo complet mis en production, un lecteur de livres audio en Python qui doit tenir sur deux cœurs sans GPU, et l'usage des agents IA dans le travail de développement, sur de vraies tâches plutôt que sur des démos.",
  ],
  email: 'alexandre.giraud1995@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AlexGir' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexandre-giraud-072624142' },
  ],
  otherPortfolio: {
    label: 'Portfolio product design',
    href: 'https://alexandregiraud.tech',
    note: 'Le même parcours vu du côté conception : recherche utilisateur, design systems, études de cas UX.',
  },
  availability:
    "Ouvert aux opportunités de développeur web en CDI, en Île-de-France ou à distance, et c'est ma priorité aujourd'hui. CDD négociable selon le projet, et disponible pour des missions freelance.",
};
