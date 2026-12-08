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
 * two technical case studies kept as depth for whoever wants it. Every text
 * here is written to be read in one pass, which is why there is one bio and
 * not two.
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
  /**
   * The profile block, two paragraphs. One page means one bio: a longer
   * version would have nowhere to be read, and two copies of a biography
   * drift apart.
   */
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
    "Je conçois et développe des applications web de bout en bout, de la base de données à l'interface.",
  tagline:
    "Je conçois et développe des applications web de bout en bout, de la base de données à l'interface. Mon double parcours développement et UX me permet de faire le lien entre les contraintes techniques, le produit et ses utilisateurs.",
  facts: [
    { label: 'Expérience', value: 'Depuis 2020, en SaaS B2B' },
    { label: 'Formation', value: 'Master informatique & IHM, Paris-Saclay' },
    { label: 'Localisation', value: 'Île-de-France, télétravail' },
    { label: 'Recherche', value: 'CDI, CDD négociable, freelance' },
  ],
  bio: [
    "Je développe des applications web depuis 2020, en JavaScript et TypeScript, autour de React côté interface et de Node côté serveur. L'essentiel vient de SKALES, un éditeur de SaaS B2B dont les clients sont des laboratoires de recherche et des structures de santé : j'y suis entré en stage et j'y suis resté près de cinq ans, sur la plateforme, sur la bibliothèque de composants et sur les applications livrées aux clients.",
    "Je travaille en TypeScript strict du modèle de données à l'interface, avec Next.js et Express, PostgreSQL via Prisma, et des tests écrits en même temps que le code. Mon master d'informatique à Paris-Saclay était spécialisé en interaction homme-machine, ce qui me sert surtout à discuter une maquette sans traducteur et à savoir ce qu'elle coûtera à construire.",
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
