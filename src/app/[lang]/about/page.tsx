import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import { SkillGroup } from "@/components/skill-group";
import { RelatedNav } from "@/components/related-nav";
import { personal } from "@/data/personal";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { ROUTES } from "@/data/routes";
import { getDictionary } from "@/data/ui";
import { otherLang, t, toLang } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";
import { getYearsOfExperienceLabel } from "@/lib/experience-years";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return {
    title: getDictionary(lang).about.title,
    description:
      lang === "fr"
        ? `Découvrez ${personal.name}, ingénieur logiciel spécialisé en Next.js, Spring Boot, systèmes d'identité (OAuth2, JWT), DevOps et IA. Basé à ${personal.location}.`
        : `Learn more about ${personal.name}, a software engineer and full-stack developer specializing in Next.js, Spring Boot, identity systems (OAuth2, JWT), DevOps, and AI. Based in ${personal.location}.`,
    alternates: languageAlternates(ROUTES.ABOUT),
  };
}

/** Distinct employers, so the figure follows the data instead of being retyped.
 *  Community organisations are not counted as companies. */
const companies = new Set(
  experience
    .filter((item) => t(item.type, "en") !== "Community")
    .map((item) => item.company),
).size;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  const dict = getDictionary(lang);

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {dict.about.title}
        </h1>
        <p className="text-muted-foreground">{personal.location}</p>
      </div>

      <p className="leading-relaxed text-muted-foreground">
        {t(personal.aboutBio, lang)}
      </p>

      <div className="flex gap-8 text-sm">
        <div>
          <p className="text-2xl font-bold text-foreground">
            {getYearsOfExperienceLabel()}
          </p>
          <p className="text-muted-foreground">{dict.about.yearsExperience}</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{companies}+</p>
          <p className="text-muted-foreground">{dict.about.companies}</p>
        </div>
      </div>

      <Separator />

      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">
          {dict.about.positions}
        </h2>
        {skills.map((group) => (
          <SkillGroup key={t(group.category, lang)} group={group} lang={lang} />
        ))}
      </div>

      <Separator />

      <div className="flex gap-12 text-sm">
        <div>
          <h2 className="mb-2 font-semibold text-foreground">
            {dict.about.languages}
          </h2>
          <ul className="space-y-1 text-muted-foreground">
            {personal.languages.map((entry) => {
              const label = t(entry, lang);
              return <li key={label}>{label}</li>;
            })}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 font-semibold text-foreground">
            {dict.about.hobbies}
          </h2>
          <ul className="space-y-1 text-muted-foreground">
            {personal.hobbies.map((entry) => {
              const label = t(entry, lang);
              return <li key={label}>{label}</li>;
            })}
          </ul>
        </div>
      </div>

      <p className="flex gap-3 text-sm text-muted-foreground/60">
        <a
          href={`${personal.cvLink}?lang=${lang}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-muted-foreground"
        >
          {dict.about.resume}
        </a>
        <a
          href={`${personal.cvLink}?lang=${otherLang(lang)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-muted-foreground"
        >
          {dict.about.resumeOther}
        </a>
      </p>

      <RelatedNav
        lang={lang}
        links={[
          { href: ROUTES.EXPERIENCE, key: "experience" },
          { href: ROUTES.PROJECTS, key: "projects" },
        ]}
      />
    </section>
  );
}
