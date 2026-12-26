import type { LocalizedText } from "@/lib/i18n";

export interface Experience {
  role: LocalizedText;
  type: LocalizedText;
  company: string;
  location: string;
  period: LocalizedText;
  description: LocalizedText[];
  tech: string[];
  /** Excluded from the generated resume when false. */
  onResume?: boolean;
}

export const experience: Experience[] = [
  {
    role: { en: "Software Engineer", fr: "Ingénieur Logiciel" },
    type: { en: "Full-time", fr: "CDD" },
    company: "Afriland First Bank",
    location: "Coleah Conakry, Guinea",
    period: { en: "Apr 2026 – Present", fr: "Avr. 2026 – Présent" },
    description: [
      {
        en: "Contribute to the RTGS (Real Time Gross Settlement) middleware initiative: automating MT103/FT100 message flows to the Central Bank, eliminating manual double-entry across ALT Bank and the FTG platform.",
        fr: "Contribution à l'initiative middleware RTGS (Real Time Gross Settlement) : automatisation des flux de messages MT103/FT100 vers la Banque Centrale, suppression de la double saisie manuelle entre ALT Bank et la plateforme FTG.",
      },
      {
        en: "Develop programmatic APIs for the ALT Bank Core Banking System (CBS) to enable modern service integration.",
        fr: "Développement d'API programmatiques pour le Core Banking System (CBS) d'ALT Bank afin de permettre l'intégration de services modernes.",
      },
      {
        en: "Architect a unified Monétique & Digitale resident that centralizes banking flows toward ALT Bank, replacing previously separated SARA and Monétique systems.",
        fr: "Conception d'un résident Monétique & Digitale unifié centralisant les flux bancaires vers ALT Bank, en remplacement des systèmes SARA et Monétique jusque-là séparés.",
      },
    ],
    tech: ["Java", "Spring Boot", "REST APIs", "Middleware Architecture", "Banking Protocols", "RTGS", "MT103", "FT100"],
  },
  {
    role: { en: "Project Manager | Teacher", fr: "Chef de Projet | Formateur" },
    type: { en: "Community", fr: "Associatif" },
    company: "48Org",
    location: "Yaoundé, Cameroon",
    period: { en: "Jan 2026 – Present", fr: "Janv. 2026 – Présent" },
    description: [
      {
        en: "Led architecture and delivery of the 48ID identity platform and 48Hub alumni portal.",
        fr: "Pilotage de l'architecture et de la livraison de la plateforme d'identité 48ID et du portail alumni 48Hub.",
      },
      {
        en: "Defined API-first design philosophy (OAuth2, OIDC, JWT), built a 4-phase roadmap, and mentored student developers on secure auth integration.",
        fr: "Définition d'une approche API-first (OAuth2, OIDC, JWT), construction d'une feuille de route en 4 phases et encadrement d'étudiants développeurs sur l'intégration d'authentification sécurisée.",
      },
      {
        en: "Managed ecosystem-wide standards to eliminate duplicated login systems across K48 projects.",
        fr: "Gestion des standards de l'écosystème afin de supprimer les systèmes de connexion dupliqués entre les projets K48.",
      },
    ],
    tech: [
      "Spring Boot", "Next.js", "OAuth2", "OpenID Connect", "JWT",
      "PostgreSQL", "Redis", "Docker", "Vercel",
    ],
  },
  {
    role: { en: "DevOps | Full Stack Web Developer", fr: "DevOps | Développeur Web Full Stack" },
    type: { en: "Community", fr: "Associatif" },
    company: "48Projects",
    location: "Yaoundé, Cameroon",
    period: { en: "Jul 2025 – Jan 2026", fr: "Juil. 2025 – Janv. 2026" },
    description: [
      {
        en: "Delivered four full-stack community platforms for the K48 ecosystem: an academic grade manager with automated averages and official PDF/Excel transcript generation; a registration portal with multi-step onboarding, secure document upload, integrated payments, and real-time status tracking; Cameroon's first student internship platform with profile-based matching and convention signing workflow; and a clinical management system with real-time scheduling, secure internal chat, patient records, billing, and role-based access.",
        fr: "Livraison de quatre plateformes full-stack pour l'écosystème K48 : un gestionnaire de notes avec calcul automatisé des moyennes et génération de relevés officiels PDF/Excel ; un portail d'inscription avec parcours multi-étapes, dépôt sécurisé de documents, paiements intégrés et suivi en temps réel ; la première plateforme de stages étudiants du Cameroun, avec mise en relation par profil et circuit de signature des conventions ; et un système de gestion clinique avec planification en temps réel, messagerie interne sécurisée, dossiers patients, facturation et accès par rôle.",
      },
      {
        en: "Implemented Docker containerization, zero-config Vercel deployments, and security hardening across all projects.",
        fr: "Mise en place de la conteneurisation Docker, de déploiements Vercel sans configuration et du durcissement de la sécurité sur l'ensemble des projets.",
      },
    ],
    tech: [
      "Next.js", "shadcn/ui", "TanStack Query", "Axios", "Spring Boot",
      "MinIO", "Docker", "Render", "Vercel", "NextAuth", "Zod", "Stripe",
      "Chart.js", "PDF-Box", "eDrive", "FullCalendar", "WebSocket",
    ],
  },
  {
    role: { en: "Software Engineer", fr: "Ingénieur Logiciel" },
    type: { en: "Internship", fr: "Stage" },
    company: "ADAF Foundation",
    location: "Nouvelle route Bastos, Yaoundé Cameroon",
    period: { en: "Jun 2025 – Sep 2025", fr: "Juin 2025 – Sept. 2025" },
    description: [
      {
        en: "Built the foundation's website (Home, About, Partners, Blog) on both frontend and backend using Next.js and Strapi CMS.",
        fr: "Réalisation du site de la fondation (Accueil, À propos, Partenaires, Blog) en frontend et backend avec Next.js et Strapi CMS.",
      },
    ],
    tech: ["Next.js", "Strapi CMS", "Cloudinary", "Neon", "Dokploy", "VPS", "SSG", "ISR"],
  },
  {
    role: { en: "Software Engineer", fr: "Ingénieur Logiciel" },
    type: { en: "Remote", fr: "Télétravail" },
    company: "Yaakyi LTD",
    location: "United Kingdom",
    period: { en: "Jan 2025 – Jun 2025", fr: "Janv. 2025 – Juin 2025" },
    description: [
      {
        en: "Designed the new homepage for Deluxe Yachting Zurich, a yacht charter agency in Germany.",
        fr: "Conception de la nouvelle page d'accueil de Deluxe Yachting Zurich, agence de location de yachts en Allemagne.",
      },
      {
        en: "Led the development of the Kelanie Designs project (\"Coming Soon\" page), an Italian luxury jewelry brand.",
        fr: "Pilotage du développement du projet Kelanie Designs (page « Coming Soon »), marque italienne de joaillerie de luxe.",
      },
    ],
    tech: ["Medusa.js", "Mautic CRM", "Strapi CMS", "vanilla-cookieconsent", "Google Analytics", "Docker", "SonarQube", "Cypress", "GitLab", "IntelliJ IDEA", "Jira", "Scrum", "Google Meet", "Confluence"],
  },
  {
    role: { en: "Web Developer", fr: "Développeur Web" },
    type: { en: "Internship", fr: "Stage" },
    company: "PKFokam Research Center",
    location: "Tradex Emana, Yaoundé Cameroon",
    period: { en: "Sep 2024 – Dec 2024", fr: "Sept. 2024 – Déc. 2024" },
    description: [
      {
        en: "Developed a web application using React and explored all its basic concepts (hooks, states, props, context, etc.) and integrated tests (unit, integration, e2e) using Jest and Cypress.",
        fr: "Développement d'une application web React couvrant l'ensemble de ses concepts de base (hooks, états, props, contexte, etc.) et intégration de tests unitaires, d'intégration et end-to-end avec Jest et Cypress.",
      },
    ],
    tech: ["React.js", "Jest", "Cypress", "json-server", "Bash", "GitHub", "Vercel"],
  },
  {
    role: { en: "Lead Frontend Developer", fr: "Lead Développeur Frontend" },
    type: { en: "Remote", fr: "Télétravail" },
    company: "Webinflu | Flair",
    location: "Montfermeil, France",
    period: { en: "Jul 2024 – Jan 2026", fr: "Juil. 2024 – Janv. 2026" },
    description: [
      {
        en: "Responsible for the complete frontend architecture and its development for the MyFlair project.",
        fr: "Responsable de l'architecture frontend complète et de son développement pour le projet MyFlair.",
      },
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "shadcn/ui", "Prisma ORM", "Zustand", "TanStack Query", "Webhook", "v0", "Cursor"],
    onResume: false,
  },
  {
    role: { en: "Frontend Web Developer", fr: "Développeur Web Frontend" },
    type: { en: "Remote", fr: "Télétravail" },
    company: "Freelance | Mappeos",
    location: "Angers, France",
    period: { en: "May 2024 – Dec 2024", fr: "Mai 2024 – Déc. 2024" },
    description: [
      {
        en: "Created web interfaces (dashboard, privacy pages) and managed the loading strategy and reusable components of the Mappeos web application.",
        fr: "Création des interfaces web (tableau de bord, pages de confidentialité) et gestion de la stratégie de chargement et des composants réutilisables de l'application Mappeos.",
      },
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Zustand", "React Hook Form", "Axios", "MDX", "GitHub", "shadcn/ui", "Kanban Board", "SSR"],
  },
  {
    role: { en: "Coordinator / Manager", fr: "Coordinateur / Manager" },
    type: { en: "On-site", fr: "Sur site" },
    company: "Team48",
    location: "Tradex Emana, Yaoundé Cameroon",
    period: { en: "Nov 2023 – May 2024", fr: "Nov. 2023 – Mai 2024" },
    description: [
      {
        en: "Worked at a marketing and web agency where I managed client appointments for commercial purposes and was also responsible for validating the quality of projects ready for delivery, both technically and non-technically.",
        fr: "Au sein d'une agence marketing et web : gestion des rendez-vous clients à des fins commerciales et validation de la qualité des projets prêts à être livrés, sur les plans technique et non technique.",
      },
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Font Awesome", "Boxicons", "Canvas", "Google Docs", "Google Meet", "Google Sheets", "Git", "GitHub"],
  },
];
