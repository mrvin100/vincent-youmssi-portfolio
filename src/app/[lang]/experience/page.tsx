import type { Metadata } from "next";
import { ExperienceAccordion } from "@/components/experience-accordion";
import { resolveExperience } from "@/lib/resolve";
import { RelatedNav } from "@/components/related-nav";
import { experience } from "@/data/experience";
import { ROUTES } from "@/data/routes";
import { getDictionary } from "@/data/ui";
import { toLang } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return {
    title: getDictionary(lang).experience.title,
    description:
      lang === "fr"
        ? "Parcours professionnel de Vincent Youmssi : middleware bancaire, plateformes d'identite et developpement full-stack."
        : "Work experience of Vincent Youmssi across banking middleware, identity platforms, and full-stack delivery.",
    alternates: languageAlternates(ROUTES.EXPERIENCE),
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  const dict = getDictionary(lang);

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        {dict.experience.title}
      </h1>
      <ExperienceAccordion items={resolveExperience(experience, lang)} />
      <RelatedNav
        lang={lang}
        links={[
          { href: ROUTES.PROJECTS, key: "projects" },
          { href: ROUTES.CERTIFICATIONS, key: "certifications" },
        ]}
      />
    </section>
  );
}
