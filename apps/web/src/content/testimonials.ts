export interface Testimonial {
  quote: string;
  /** Initials rather than full names: that is how they were already published. */
  author: string;
  role: string;
}

/**
 * Carried over from the Webflow portfolio, where these were published with
 * initials only. The wording is the authors' own and is left untouched.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Travailler avec Alexandre a été un vrai plaisir. Il pense en amont à l'intégration et a des connaissances sérieuses en développement web !",
    author: 'E. S.',
    role: 'Développeur',
  },
  {
    quote:
      "Son approche centrée utilisateur, sa rigueur sur les tests utilisateurs et sa capacité à concevoir des solutions innovantes et des visuels élégants ont élevé la qualité de notre travail. J'apprécie aussi bien son travail que sa personnalité !",
    author: 'M. R.',
    role: 'Développeur et UX designer senior',
  },
  {
    quote:
      "Toujours à l'écoute des contraintes techniques et business tout en étant à l'écoute des utilisateurs ! Alexandre sait s'imposer et mettre en avant des problématiques insoupçonnées.",
    author: 'T. A.',
    role: 'Chef de projet web',
  },
];
