import type { LocalizedText } from "@/lib/i18n";

export interface Education {
  degree: LocalizedText;
  institution: string;
  location: string;
  period: LocalizedText;
}

export const education: Education[] = [
  {
    degree: { en: "Software Engineering", fr: "Génie Logiciel" },
    institution: "PKFokam Institute of Excellence (KFOKAM 48)",
    location: "Tradex Emana, Yaoundé, Cameroon",
    period: { en: "Jun 2023 – Now", fr: "Juin 2023 – Présent" },
  },
  {
    degree: {
      en: "University Diploma of Technology in Automation and Industrial Computing",
      fr: "Diplôme Universitaire de Technologie en Automatisme et Informatique Industrielle",
    },
    institution: "Fotso Victor University Institute of Technology",
    location: "Nkouo, Bandjoun, Cameroon",
    period: { en: "Jun 2022", fr: "Juin 2022" },
  },
  {
    degree: {
      en: "High School Diploma, Mathematics and Physical Sciences",
      fr: "Baccalauréat, Mathématiques et Sciences Physiques",
    },
    institution: "Ndogpassi High School",
    location: "Entrée Lycée, Douala, Cameroon",
    period: { en: "Jul 2020", fr: "Juil. 2020" },
  },
];
