export const SITE_URL = "https://vincent-youmssi-portfolio.vercel.app";

export const personal = {
  name: "Vincent Youmssi",
  /** Full legal name, as it appears on certificates and the resume header. */
  legalName: "Youmssi Toguem Jean Vincent",
  title: { en: "Software Engineer", fr: "Ingénieur Logiciel" },
  bio: {
    en: "Curious software engineer who enjoys tackling challenges and finding simple, effective solutions. Building things for the world, one step at a time.",
    fr: "Ingénieur logiciel curieux, qui aime relever des défis et trouver des solutions simples et efficaces. Je construis des choses pour le monde, une étape à la fois.",
  },
  aboutBio: {
    en: "Only struggle sets you free. Our dream doesn't have an expiry date, so let's take a deep breath and try again. I move forward at my own pace, with open eyes and an honest heart. Simple, authentic, clear.",
    fr: "Seul l'effort rend libre. Notre rêve n'a pas de date de péremption : respirons un grand coup et réessayons. J'avance à mon rythme, les yeux ouverts et le cœur honnête. Simple, authentique, clair.",
  },
  location: "Yaoundé, Cameroon",
  email: "vincentyoumssi@gmail.com",
  phone: "+237 658 778 110",
  calLink: "https://cal.com/vincent-youmssi/30min",
  /** Rendered on demand from this repository's data. */
  cvLink: "/resume.pdf",
  social: {
    github: "mrvin100",
    linkedin: "mrvin100",
    youtube: "@jean-doe",
  },
  languages: [
    { en: "English (C1)", fr: "Anglais (C1)" },
    { en: "French (Native)", fr: "Français (langue maternelle)" },
  ],
  hobbies: [
    { en: "Books", fr: "Lecture" },
    { en: "Movies", fr: "Cinéma" },
  ],
} as const;

export const socialUrls = {
  github: `https://github.com/${personal.social.github}`,
  linkedin: `https://linkedin.com/in/${personal.social.linkedin}`,
  youtube: `https://youtube.com/${personal.social.youtube}`,
  portfolio: SITE_URL,
} as const;
