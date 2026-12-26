import type { Metadata } from "next";
import { ProjectsAccordion } from "@/components/projects-accordion";
import { resolveProjects } from "@/lib/resolve";
import { RelatedNav } from "@/components/related-nav";
import { projects } from "@/data/projects";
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
    title: getDictionary(lang).projects.title,
    description:
      lang === "fr"
        ? "Projets de Vincent Youmssi : 48ID, 48Hub, Blur, MyFlair et Mappeos."
        : "Projects by Vincent Youmssi, including 48ID, 48Hub, Blur, MyFlair, and Mappeos.",
    alternates: languageAlternates(ROUTES.PROJECTS),
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  const dict = getDictionary(lang);

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        {dict.projects.title}
      </h1>
      <ProjectsAccordion items={resolveProjects(projects, lang)} dict={dict.projects} />
      <RelatedNav
        lang={lang}
        links={[
          { href: ROUTES.EXPERIENCE, key: "experience" },
          { href: ROUTES.CERTIFICATIONS, key: "certifications" },
        ]}
      />
    </section>
  );
}
