import type { Dictionary } from "@/data/ui";

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  EXPERIENCE: "/experience",
  PROJECTS: "/projects",
  ARTICLES: "/articles",
  EDUCATION: "/education",
  CERTIFICATIONS: "/certifications",
  CONTACT: "/contact",
} as const;

export type RouteKey = keyof Dictionary["nav"];

/** The home page links to every other page, never to itself. */
export type HomeKey = keyof Dictionary["home"];

/** Labels come from the dictionary, so a route is named once per language. */
export const NAV_LINKS: { href: string; key: RouteKey }[] = [
  { href: ROUTES.HOME, key: "home" },
  { href: ROUTES.ABOUT, key: "about" },
  { href: ROUTES.EXPERIENCE, key: "experience" },
  { href: ROUTES.PROJECTS, key: "projects" },
  { href: ROUTES.ARTICLES, key: "articles" },
  { href: ROUTES.EDUCATION, key: "education" },
  { href: ROUTES.CONTACT, key: "contact" },
];

export const HOME_NAV_ITEMS: { href: string; key: HomeKey }[] = [
  { href: ROUTES.ABOUT, key: "about" },
  { href: ROUTES.EXPERIENCE, key: "experience" },
  { href: ROUTES.PROJECTS, key: "projects" },
  { href: ROUTES.ARTICLES, key: "articles" },
  { href: ROUTES.EDUCATION, key: "education" },
  { href: ROUTES.CERTIFICATIONS, key: "certifications" },
  { href: ROUTES.CONTACT, key: "contact" },
];

export const SITEMAP_ROUTES = [
  ROUTES.HOME,
  ROUTES.ABOUT,
  ROUTES.EXPERIENCE,
  ROUTES.PROJECTS,
  ROUTES.ARTICLES,
  ROUTES.EDUCATION,
  ROUTES.CERTIFICATIONS,
  ROUTES.CONTACT,
] as const;
