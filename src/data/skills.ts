import type { LocalizedText } from "@/lib/i18n";

export interface SkillGroup {
  category: LocalizedText;
  items: LocalizedText[];
}

export const skills: SkillGroup[] = [
  {
    category: { en: "Engineering", fr: "Ingénierie" },
    items: [
      { en: "Software Engineer", fr: "Ingénieur Logiciel" },
      { en: "Associate Project Manager", fr: "Chef de Projet Associé" },
    ],
  },
  {
    category: { en: "Digital Marketing", fr: "Marketing Digital" },
    items: [
      { en: "Content Creator on LinkedIn", fr: "Créateur de contenu sur LinkedIn" },
      { en: "Associate Marketing Strategist", fr: "Stratège Marketing Associé" },
    ],
  },
  {
    category: { en: "Soft Skills", fr: "Compétences Humaines" },
    items: [
      { en: "Problem Solving", fr: "Résolution de problèmes" },
      { en: "Communication", fr: "Communication" },
      { en: "Team Collaboration", fr: "Travail en équipe" },
      { en: "Imagination", fr: "Imagination" },
    ],
  },
];
