import type { Lang } from "@/lib/i18n";

/**
 * Interface strings. Content (experience, projects, education, skills,
 * certifications, bio) is localized in its own data file; this covers only the
 * chrome around it.
 */
export interface Dictionary {
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    articles: string;
    education: string;
    certifications: string;
    contact: string;
  };
  home: {
    about: string;
    experience: string;
    projects: string;
    articles: string;
    education: string;
    certifications: string;
    contact: string;
  };
  about: {
    title: string;
    yearsExperience: string;
    companies: string;
    positions: string;
    languages: string;
    hobbies: string;
    resume: string;
    resumeOther: string;
  };
  experience: { title: string };
  projects: { title: string; demo: string; subProjects: string };
  articles: {
    title: string;
    intro: string;
    empty: string;
    englishNotice: string;
    share: string;
    linkCopied: string;
    readingTime: (minutes: number) => string;
  };
  education: { title: string };
  certifications: {
    title: string;
    verify: string;
    count: (n: number) => string;
  };
  contact: {
    title: string;
    intro: string;
    bookTitle: string;
    bookIntro: string;
    bookCta: string;
    social: string;
  };
  related: string;
  themeToggle: string;
  languageToggle: string;
}

const en: Dictionary = {
  nav: {
    home: "Home",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    articles: "Articles",
    education: "Education",
    certifications: "Certifications",
    contact: "Contact",
  },
  home: {
    about: "About me",
    experience: "Work experience",
    projects: "Projects",
    articles: "Articles",
    education: "Education",
    certifications: "Certifications",
    contact: "Get in touch",
  },
  about: {
    title: "About",
    yearsExperience: "Years experience",
    companies: "Companies",
    positions: "Positions & Profiles",
    languages: "Languages",
    hobbies: "Hobbies",
    resume: "Resume",
    resumeOther: "CV (français)",
  },
  experience: { title: "Experience" },
  projects: { title: "Projects", demo: "Demo", subProjects: "Projects" },
  articles: {
    title: "Articles",
    intro:
      "Notes and deep dives on engineering, architecture, and the things I build.",
    empty: "No articles published yet.",
    englishNotice: "",
    share: "Share",
    linkCopied: "Link copied",
    readingTime: (minutes) => `${minutes} min read`,
  },
  education: { title: "Education" },
  certifications: {
    title: "Certifications",
    verify: "Verify",
    count: (n) => `${n} ${n === 1 ? "certificate" : "certificates"}`,
  },
  contact: {
    title: "Contact",
    intro: "Let's connect. Schedule a call or find me on social media.",
    bookTitle: "Book a call",
    bookIntro:
      "Schedule a 30-minute call to discuss projects, collaboration, or opportunities.",
    bookCta: "Schedule on Cal.com",
    social: "Social",
  },
  related: "Related:",
  themeToggle: "Toggle theme",
  languageToggle: "Passer en français",
};

const fr: Dictionary = {
  nav: {
    home: "Accueil",
    about: "À propos",
    experience: "Expérience",
    projects: "Projets",
    articles: "Articles",
    education: "Formation",
    certifications: "Certifications",
    contact: "Contact",
  },
  home: {
    about: "À propos de moi",
    experience: "Expérience professionnelle",
    projects: "Projets",
    articles: "Articles",
    education: "Formation",
    certifications: "Certifications",
    contact: "Me contacter",
  },
  about: {
    title: "À propos",
    yearsExperience: "Ans d'expérience",
    companies: "Entreprises",
    positions: "Fonctions & Profils",
    languages: "Langues",
    hobbies: "Centres d'intérêt",
    resume: "CV",
    resumeOther: "Resume (English)",
  },
  experience: { title: "Expérience" },
  projects: { title: "Projets", demo: "Démo", subProjects: "Projets" },
  articles: {
    title: "Articles",
    intro:
      "Notes et analyses sur l'ingénierie, l'architecture et ce que je construis.",
    empty: "Aucun article publié pour le moment.",
    englishNotice: "Les articles sont rédigés en anglais.",
    share: "Partager",
    linkCopied: "Lien copié",
    readingTime: (minutes) => `${minutes} min de lecture`,
  },
  education: { title: "Formation" },
  certifications: {
    title: "Certifications",
    verify: "Vérifier",
    count: (n) => `${n} certificat${n === 1 ? "" : "s"}`,
  },
  contact: {
    title: "Contact",
    intro:
      "Prenons contact. Réservez un appel ou retrouvez-moi sur les réseaux.",
    bookTitle: "Réserver un appel",
    bookIntro:
      "Réservez un appel de 30 minutes pour parler projets, collaboration ou opportunités.",
    bookCta: "Réserver sur Cal.com",
    social: "Réseaux",
  },
  related: "À lire aussi :",
  themeToggle: "Changer de thème",
  languageToggle: "Switch to English",
};

const dictionaries: Record<Lang, Dictionary> = { en, fr };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}
