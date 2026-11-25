export interface JourneyEntry {
  /** Period label, e.g. "2021 · 2025". Kept short: it sits in the margin. */
  period: string;
  title: string;
  /** One paragraph per entry, two at most. This is a timeline and not a bio. */
  body: string[];
  /** Technologies or methods that entry is actually about. */
  tags?: string[];
}

/**
 * The timeline, ported from the Webflow portfolio and re-angled towards the
 * engineering work. Same six beats and the same facts; what each one is about
 * has moved from "ce que j'ai appris" to "ce que j'ai construit".
 */
export const journey: JourneyEntry[] = [
  {
    period: 'Université',
    title: 'Informatique à Paris-Saclay',
    body: [
      "J'ai fait l'essentiel de mes études supérieures à l'université Paris-Sud, aujourd'hui Paris-Saclay, par intérêt pour la science, l'informatique et la sociologie. J'y ai appris le métier par ses fondations : algorithmique, gestion des données, et le développement web dans plusieurs langages dont JavaScript.",
    ],
    tags: ['Algorithmique', 'Bases de données', 'JavaScript', 'HTML / CSS'],
  },
  {
    period: 'Master',
    title: 'Master informatique, spécialité interaction homme-machine',
    body: [
      "Mon master mêlait génie logiciel et conception d'interfaces. J'y ai travaillé auprès de chercheurs sur les méthodes d'évaluation d'interfaces, et c'est là que j'ai conçu, développé puis testé mes premières interfaces dans des conditions professionnelles.",
      "C'est le double bagage qui me suit depuis : je lis une spécification technique et un retour utilisateur avec les mêmes réflexes.",
    ],
    tags: ['Génie logiciel', 'IHM', "Tests d'utilisabilité"],
  },
  {
    period: 'Stage · 2020',
    title: 'Développeur web et UX/UI designer chez SKALES',
    body: [
      "Je suis entré chez SKALES pour un audit UX/UI de Simptopy, leur plateforme web, et j'ai enchaîné sur sa refonte complète. J'y ai découvert une stack large et exigeante, et j'y ai pris la main sur des outils que j'utilise encore aujourd'hui : React, Node, Mocha pour les tests.",
      "C'est aussi le moment où les méthodes vues en cours ont rencontré un vrai produit, avec de vrais utilisateurs et un backlog déjà chargé.",
    ],
    tags: ['React', 'Node.js', 'Mocha', 'Audit UX'],
  },
  {
    period: '2021 · 2025',
    title: 'Développeur full stack, designer, et le reste',
    body: [
      "Les missions se sont élargies : la plateforme de gestion de groupes et de projets, une bibliothèque de composants réutilisée par tout l'écosystème, et des applications clientes dont l'enjeu principal était l'intuitivité de l'interface.",
      "Mon profil transverse a servi des deux côtés. J'ai continué à développer en React, Node et Material UI, j'ai conçu et maintenu le design system de l'entreprise, et j'y ai découvert un intérêt marqué pour le pilotage de projet.",
    ],
    tags: ['React', 'Material UI', 'Design system', 'Moleculer', 'Scrum'],
  },
  {
    period: 'Depuis juin 2025',
    title: 'Freelance et projets personnels',
    body: [
      "Après SKALES, j'ai pris du recul pour me consacrer à mes propres projets et explorer le freelancing. J'en ai profité pour construire seul, de bout en bout, ce que j'avais toujours fait en équipe : un monorepo mis en production sur un serveur que j'administre, avec son API, sa base, ses tests et sa chaîne de déploiement.",
      "J'y ai ajouté un sujet qui m'occupe beaucoup : l'intégration des agents IA dans le travail de développement, évaluée sur de vraies tâches plutôt que sur des démonstrations, pour voir ce qu'ils font gagner et ce qu'ils font perdre.",
    ],
    tags: ['Next.js', 'Express', 'PostgreSQL', 'Docker', 'CI/CD', 'Python'],
  },
  {
    period: 'Aujourd’hui',
    title: 'Et maintenant ?',
    body: [
      "Je cherche un CDI (CDD négociable) et, avant tout, des projets stimulants. J'aime apprendre et je suis prêt à m'investir à fond pour un projet qui en vaut la peine.",
      'Les études de cas de ce site détaillent ce que j’ai construit et pourquoi j’ai tranché comme ça. Et si vous préférez juger sur pièce, je suis tout à fait prêt à relever le défi technique qu’il vous plaira.',
    ],
  },
];
