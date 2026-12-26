import type { Metadata } from "next";
import { RelatedNav } from "@/components/related-nav";
import { education } from "@/data/education";
import { ROUTES } from "@/data/routes";
import { getDictionary } from "@/data/ui";
import { t, toLang } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return {
    title: getDictionary(lang).education.title,
    description:
      lang === "fr"
        ? "Parcours academique de Vincent Youmssi."
        : "Academic background and education of Vincent Youmssi.",
    alternates: languageAlternates(ROUTES.EDUCATION),
  };
}

export default async function EducationPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  const dict = getDictionary(lang);

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        {dict.education.title}
      </h1>
      <div className="divide-y divide-border">
        {education.map((item) => (
          <article key={item.institution} className="flex flex-col gap-1 py-4">
            <h3 className="font-semibold text-foreground">{t(item.degree, lang)}</h3>
            <p className="text-muted-foreground">{item.institution}</p>
            <p className="text-sm text-muted-foreground/70">
              {item.location}
              {item.period && ` · ${t(item.period, lang)}`}
            </p>
          </article>
        ))}
      </div>
      <RelatedNav
        lang={lang}
        links={[
          { href: ROUTES.CERTIFICATIONS, key: "certifications" },
          { href: ROUTES.ABOUT, key: "about" },
        ]}
      />
    </section>
  );
}
