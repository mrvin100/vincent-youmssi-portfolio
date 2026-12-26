import type { LocalizedText } from "@/lib/i18n";

/**
 * Resume-only content. Everything else (experience, education, projects,
 * skills, contact details) is read from the same data the site renders, so the
 * PDF can never drift from the portfolio.
 */

export type ResumeVariant = "full" | "backend" | "frontend";

export interface ResumeConfig {
  /** Short professional summary printed under the contact line. */
  summary: LocalizedText;
  /** Section headings, so the PDF speaks the reader's language. */
  sections: {
    summary: LocalizedText;
    experience: LocalizedText;
    education: LocalizedText;
    projects: LocalizedText;
    skills: LocalizedText;
    languages: LocalizedText;
    hobbies: LocalizedText;
  };
  labels: {
    yearsOfExperience: LocalizedText;
    portfolio: LocalizedText;
  };
  /** Maximum experience entries printed, newest first. */
  maxExperience: number;
  /** Maximum project entries printed, newest first. Two keeps the
   *  resume on one page; see METRICS in src/lib/resume-document.tsx. */
  maxProjects: number;
  /** Tech keywords dropped from the PDF to keep lines readable. */
  maxTechPerEntry: number;
}

export const resumeConfig: ResumeConfig = {
  summary: {
    en: "Software engineer working across banking middleware and full-stack product delivery. Currently automating RTGS payment flows at Afriland First Bank in Conakry, and building API-first identity infrastructure for the K48 developer ecosystem.",
    fr: "Ingénieur logiciel intervenant sur le middleware bancaire et la livraison de produits full-stack. J'automatise actuellement les flux de paiement RTGS chez Afriland First Bank à Conakry et je construis une infrastructure d'identité API-first pour l'écosystème de développeurs K48.",
  },
  sections: {
    summary: { en: "Profile", fr: "Profil" },
    experience: { en: "Work Experience", fr: "Expérience Professionnelle" },
    education: { en: "Education", fr: "Formation" },
    projects: { en: "Community & Project Experience", fr: "Projets & Expérience Associative" },
    skills: { en: "Skills & Positions", fr: "Compétences & Fonctions" },
    languages: { en: "Languages", fr: "Langues" },
    hobbies: { en: "Hobbies", fr: "Centres d'intérêt" },
  },
  labels: {
    yearsOfExperience: { en: "years of experience", fr: "ans d'expérience" },
    portfolio: { en: "Portfolio", fr: "Portfolio" },
  },
  maxExperience: 5,
  maxProjects: 2,
  maxTechPerEntry: 10,
};

/** Tech keywords kept when tailoring the resume to a role. */
export const variantFocus: Record<ResumeVariant, string[] | null> = {
  full: null,
  backend: [
    "Java", "Spring Boot", "Spring Boot 3", "Java 21", "Spring Modulith",
    "PostgreSQL", "Redis", "Docker", "REST APIs", "OAuth2", "OpenID Connect",
    "JWT", "Middleware Architecture", "Banking Protocols", "RTGS", "MT103",
    "FT100", "Hibernate", "Spring Security", "Swagger", "MinIO",
  ],
  frontend: [
    "Next.js", "Next.js 16", "React", "React.js", "TypeScript", "TailwindCSS",
    "shadcn/ui", "Radix UI", "TanStack Query", "Zustand", "React Hook Form",
    "Zod", "MDX", "Jest", "Cypress", "SSR", "SSG", "ISR", "Vercel",
  ],
};
