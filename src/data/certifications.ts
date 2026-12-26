import type { LocalizedText } from "@/lib/i18n";

export interface Certification {
  name: string;
  summary?: LocalizedText;
  /** Link to the issued certificate. */
  url?: string;
  /** Link to a project built during the program. */
  demoUrl?: string;
  demoLabel?: string;
}

export interface CertificationGroup {
  trainer: string;
  url?: string;
  certifications: Certification[];
}

/** Ordered by weight: verified programs and competitions first, short courses last. */
export const certificationGroups: CertificationGroup[] = [
  {
    trainer: "AWS AI & ML Scholars 2026",
    certifications: [
      {
        name: "AWS AI Practitioner Challenge",
        summary: {
          en: "Completed 20 June 2026 (started 23 April 2026) through Udacity and Accenture. Covered generative AI, NLP, computer vision and the AWS AI service stack, followed by AWS Skill Builder access and the agentic AI engineering track reserved for the top 4,500 learners.",
          fr: "Terminé le 20 juin 2026 (débuté le 23 avril 2026) via Udacity et Accenture. Programme couvrant l'IA générative, le NLP, la vision par ordinateur et les services IA d'AWS, suivi d'un accès AWS Skill Builder et du parcours d'ingénierie en IA agentique réservé aux 4 500 meilleurs apprenants.",
        },
        url: "https://www.udacity.com/certificate/e/6bcff8c4-3818-11f1-8bb7-a7d7c95b9b73",
        demoUrl: "https://partyrock.aws/u/mrvin100/3AHoX0aLG/Strategic-Brief-Builder-Pro",
        demoLabel: "Strategic Brief Builder Pro",
      },
    ],
  },
  {
    trainer: "freeCodeCamp",
    certifications: [
      {
        name: "Relational Database",
        summary: {
          en: "PostgreSQL, Bash scripting, Git.",
          fr: "PostgreSQL, scripts Bash, Git.",
        },
        url: "https://www.freecodecamp.org/certification/mrvin100/relational-database-v8",
      },
      {
        name: "JavaScript Algorithms and Data Structures",
        summary: {
          en: "ES6, data structures, algorithm scripting, OOP, functional programming.",
          fr: "ES6, structures de données, algorithmique, POO, programmation fonctionnelle.",
        },
        url: "https://www.freecodecamp.org/certification/mrvin100/javascript-algorithms-and-data-structures-v8",
      },
      {
        name: "JavaScript Algorithms and Data Structures (Legacy)",
        summary: {
          en: "Palindrome checker, Roman numeral converter, Caesar cipher, cash register.",
          fr: "Vérificateur de palindrome, convertisseur de chiffres romains, chiffre de César, caisse enregistreuse.",
        },
        url: "https://www.freecodecamp.org/certification/mrvin100/javascript-algorithms-and-data-structures",
      },
      {
        name: "Responsive Web Design",
        summary: {
          en: "HTML5, CSS3, Flexbox, Grid, accessibility, responsive design.",
          fr: "HTML5, CSS3, Flexbox, Grid, accessibilité, design responsive.",
        },
        url: "https://www.freecodecamp.org/certification/mrvin100/responsive-web-design",
      },
    ],
  },
  {
    trainer: "Hackathons",
    certifications: [
      {
        name: "Cameroon International Tech Summit 2024 (CITS24)",
        summary: {
          en: "72-hour national hackathon at Hotel Franco Yaoundé. Represented the Centre Region among 350 innovators.",
          fr: "Hackathon national de 72 heures à l'Hôtel Franco de Yaoundé. Représentant de la région du Centre parmi 350 innovateurs.",
        },
        url: "https://drive.google.com/file/d/11pG-CDpd9d8Hl96exMRKuBM2yN7KgTlZ/view?usp=sharing",
      },
      {
        name: "EastHacks 2024",
        summary: {
          en: "Built a project around sustainability.",
          fr: "Réalisation d'un projet autour du développement durable.",
        },
        url: "https://ibb.co/dP3J35k",
      },
    ],
  },
  {
    trainer: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/users/mrvin100/",
    certifications: [
      {
        name: "Build JavaScript Applications Using TypeScript",
        summary: { en: "Complete learning path.", fr: "Parcours complet." },
      },
      { name: "Organize Code Using TypeScript Namespaces" },
      { name: "Access External Libraries from TypeScript" },
      { name: "Define Generics in TypeScript" },
      { name: "Declare and Instantiate Classes in TypeScript" },
      { name: "Develop Typed Functions Using TypeScript" },
      { name: "Implement Interfaces in TypeScript" },
      { name: "Declare Variable Types in TypeScript" },
      { name: "Get Started with TypeScript" },
    ],
  },
  {
    trainer: "Openclassrooms",
    certifications: [
      { name: "Understand How Algorithms Work" },
      { name: "Understand the Web" },
      { name: "Build Your Website with HTML5 and CSS3" },
      { name: "Learn to Program with JavaScript" },
      { name: "Create Dynamic Web Pages with JavaScript" },
      { name: "Use the Command Line in a Terminal" },
      { name: "Get Started with React" },
      { name: "Get Started with Linux" },
      { name: "Manage Code with Git and GitHub" },
      { name: "Understand Your Audience with Google Analytics" },
      { name: "Get Started with Digital Marketing" },
      { name: "Set Up an Information Monitoring System" },
    ],
  },
];
