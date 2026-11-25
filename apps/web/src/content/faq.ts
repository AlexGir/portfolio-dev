export interface FaqEntry {
  question: string;
  /** One paragraph per entry. */
  answer: string[];
}

/**
 * The questions a recruiter asks in the first five minutes, answered once.
 * Ported from the Webflow portfolio; the availability answer is his own wording
 * and should stay his.
 */
export const faq: FaqEntry[] = [
  {
    question: 'À partir de quand es-tu disponible ?',
    answer: [
      "Disponible dès à présent. Je cherche un CDI (CDD possible selon négociation) en Île-de-France, et je reste ouvert aux belles opportunités, où qu'elles se trouvent.",
    ],
  },
  {
    question: 'Quelle est ton expérience technique, concrètement ?',
    answer: [
      "J'ai commencé en sortie d'université dans une structure de type start-up, ce qui m'a donné une bonne autonomie sur l'apprentissage de nouvelles technologies. Depuis 2020, je développe des applications web : JavaScript et TypeScript, React et Next.js côté interface, Node, Express et Moleculer côté serveur, PostgreSQL pour les données.",
      "Je ne m'arrête pas au code applicatif. Tests automatisés, images Docker, CI, mise en production et mesure d'audience font partie de ce que je livre. Les études de cas de ce site détaillent les décisions prises et ce qu'elles ont coûté.",
    ],
  },
  {
    question: 'Tu es développeur ou designer ?',
    answer: [
      "Les deux, dans l'ordre que le poste demande. Mon master est un cursus mixte informatique et conception d'interfaces, et chez SKALES j'ai tenu les deux rôles : je développais en React et Node, et j'étais responsable du design produit de l'entreprise.",
      "En pratique, je peux discuter une maquette avec un designer sans traducteur et chiffrer ce qu'elle coûtera à construire. Si c'est le versant design produit qui vous intéresse, il a son propre portfolio sur alexandregiraud.tech.",
    ],
  },
  {
    question: 'Parles-tu différentes langues ?',
    answer: [
      "Français natif, et un anglais professionnel que je pratique quotidiennement à l'écrit comme à l'oral, documentation technique comprise.",
    ],
  },
];
