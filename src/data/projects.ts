import type { LocalizedText } from "@/lib/i18n";

export interface SubProject {
  name: string;
  url?: string;
}

export interface Project {
  name: string;
  role: LocalizedText;
  period: LocalizedText;
  type: "Personal" | "Freelance" | "Community";
  description: LocalizedText[];
  tech: string[];
  url?: string;
  subProjects?: SubProject[];
  /** Excluded from the generated resume when false. */
  onResume?: boolean;
}

export const projects: Project[] = [
  {
    name: "48Org",
    role: { en: "Organisation Member, K48", fr: "Membre de l'organisation K48" },
    period: { en: "Jan 2026 – Present", fr: "Janv. 2026 – Présent" },
    type: "Community",
    description: [
      {
        en: "Central organization owning the identity and alumni platforms for the K48 community.",
        fr: "Organisation centrale portant les plateformes d'identité et d'alumni de la communauté K48.",
      },
      {
        en: "48ID: API-first Identity-as-a-Service (IDaaS) for the K48 ecosystem. Eliminates fragmented authentication by providing centralized identity, JWT/OAuth2 token issuance, RBAC, and SSO. Built with Spring Boot 3 (Spring Modulith), PostgreSQL, Redis, and a Next.js 16 BFF admin portal.",
        fr: "48ID : Identity-as-a-Service (IDaaS) API-first pour l'écosystème K48. Supprime la fragmentation de l'authentification grâce à une identité centralisée, l'émission de jetons JWT/OAuth2, le RBAC et le SSO. Construit avec Spring Boot 3 (Spring Modulith), PostgreSQL, Redis et un portail d'administration BFF en Next.js 16.",
      },
      {
        en: "48Hub: Alumni directory and networking platform. Authenticates exclusively via 48ID (OAuth2) and verifies student identity before displaying profiles.",
        fr: "48Hub : annuaire alumni et plateforme de mise en relation. S'authentifie exclusivement via 48ID (OAuth2) et vérifie l'identité étudiante avant d'afficher les profils.",
      },
      {
        en: "Ecosystem role: trust anchor for 48Hub, LP48, and future K48 apps. SSO-ready; student developers integrate auth in less than one day.",
        fr: "Rôle dans l'écosystème : socle de confiance pour 48Hub, LP48 et les futures applications K48. Prêt pour le SSO ; les étudiants développeurs intègrent l'authentification en moins d'une journée.",
      },
    ],
    tech: [
      "Spring Boot 3", "Java 21", "Spring Modulith", "PostgreSQL", "Redis",
      "Next.js 16", "TypeScript", "TailwindCSS", "shadcn/ui", "TanStack Query",
      "Zustand", "React Hook Form", "Zod", "ky", "Docker", "Vercel",
      "OAuth2", "OpenID Connect", "JWT", "bcrypt",
    ],
    subProjects: [
      { name: "48ID", url: "https://48id.vercel.app/" },
      { name: "48Hub", url: "https://48hub.vercel.app/" },
    ],
  },
  {
    name: "48 Projects",
    role: { en: "Organisation Member, K48", fr: "Membre de l'organisation K48" },
    period: { en: "Jul 2025 – Jan 2026", fr: "Juil. 2025 – Janv. 2026" },
    type: "Community",
    description: [
      {
        en: "Contributed to an organisation to build five enterprise-grade full-stack web apps.",
        fr: "Contribution au sein d'une organisation à la réalisation de cinq applications web full-stack de niveau entreprise.",
      },
    ],
    tech: [
      "Next.js", "shadcn/ui", "TanStack Query", "Axios", "Spring Boot",
      "MinIO", "Docker", "Render", "Vercel", "NextAuth", "Zod", "Stripe",
      "Chart.js", "PDF-Box", "eDrive", "FullCalendar", "WebSocket",
    ],
    subProjects: [
      { name: "Grade Management System", url: "https://grady48.vercel.app/" },
      { name: "Internship Management System", url: "https://stagelink-cameroon.vercel.app/" },
      { name: "Registration Management System", url: "https://mongo48.vercel.app/" },
      { name: "Clinical Management System", url: "https://belvicare.vercel.app/" },
    ],
  },
  {
    name: "Blur",
    role: { en: "Community Builder | Contributor", fr: "Animateur de communauté | Contributeur" },
    period: { en: "Aug 2025 – Feb 2026", fr: "Août 2025 – Févr. 2026" },
    type: "Community",
    description: [
      {
        en: "Open-source racing event management platform. Web application for managing racing events, parties, and competitive gameplay with real-time race tracking and user management.",
        fr: "Plateforme open-source de gestion d'événements de course. Application web pour organiser des courses, des parties et des compétitions, avec suivi des courses en temps réel et gestion des utilisateurs.",
      },
      {
        en: "Features include party management, real-time race tracking, score system, map integration, car attribution, dark mode, and mobile-first responsive design.",
        fr: "Fonctionnalités : gestion des parties, suivi des courses en temps réel, système de score, intégration cartographique, attribution des véhicules, mode sombre et design responsive mobile-first.",
      },
    ],
    tech: [
      "Next.js", "React", "TypeScript", "TailwindCSS", "Radix UI",
      "TanStack Query", "Zustand", "React Hook Form", "Zod", "Better Auth",
      "next-themes", "Sonner", "Lucide Icons",
      "Spring Boot", "Java", "PostgreSQL", "Spring Security", "JWT",
      "Hibernate", "Swagger", "MapStruct", "Docker",
    ],
    url: "https://blur-delta.vercel.app/",
  },
  {
    name: "MyFlair",
    role: { en: "Lead Frontend Developer, Webinflu", fr: "Lead Développeur Frontend, Webinflu" },
    period: { en: "Jul 2024 – Jan 2026", fr: "Juil. 2024 – Janv. 2026" },
    type: "Freelance",
    description: [
      {
        en: "Responsible for the complete frontend architecture and its development for the MyFlair project.",
        fr: "Responsable de l'architecture frontend complète et de son développement pour le projet MyFlair.",
      },
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "shadcn/ui", "Prisma ORM", "Zustand", "TanStack Query", "Webhook", "v0", "Cursor"],
    url: "https://my-flair-six.vercel.app/",
  },
  {
    name: "Mappeos",
    role: { en: "Frontend Web Developer, Freelance", fr: "Développeur Web Frontend, Freelance" },
    period: { en: "May 2024 – Dec 2024", fr: "Mai 2024 – Déc. 2024" },
    type: "Freelance",
    description: [
      {
        en: "Created web interfaces (dashboard, privacy pages) and managed the loading strategy and reusable components of the Mappeos web application.",
        fr: "Création des interfaces web (tableau de bord, pages de confidentialité) et gestion de la stratégie de chargement et des composants réutilisables de l'application Mappeos.",
      },
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Zustand", "React Hook Form", "Axios", "MDX", "GitHub", "shadcn/ui", "Kanban Board", "SSR"],
    url: "https://mappeos.com",
  },
];
