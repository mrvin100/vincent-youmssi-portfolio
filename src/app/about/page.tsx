import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import { SkillGroup } from "@/components/skill-group";
import { RelatedNav } from "@/components/related-nav";
import { personal } from "@/data/personal";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { ROUTES } from "@/data/routes";
import { t } from "@/lib/i18n";
import { getYearsOfExperienceLabel } from "@/lib/experience-years";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${personal.name}, a software engineer and full-stack developer specializing in Next.js, Spring Boot, identity systems (OAuth2, JWT), DevOps, and AI. Based in ${personal.location}.`,
  alternates: {
    canonical: ROUTES.ABOUT,
  },
};

/** Distinct employers, so the figure follows the data instead of being retyped.
 *  Community organisations are not counted as companies. */
const companies = new Set(
  experience
    .filter((item) => t(item.type, "en") !== "Community")
    .map((item) => item.company),
).size;

export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          About
        </h1>
        <p className="text-muted-foreground">{personal.location}</p>
      </div>

      <p className="leading-relaxed text-muted-foreground">{t(personal.aboutBio)}</p>

      <div className="flex gap-8 text-sm">
        <div>
          <p className="text-2xl font-bold text-foreground">
            {getYearsOfExperienceLabel()}
          </p>
          <p className="text-muted-foreground">Years experience</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{companies}+</p>
          <p className="text-muted-foreground">Companies</p>
        </div>
      </div>

      <Separator />

      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-foreground">
          Positions & Profiles
        </h2>
        {skills.map((group) => (
          <SkillGroup key={t(group.category)} group={group} />
        ))}
      </div>

      <Separator />

      <div className="flex gap-12 text-sm">
        <div>
          <h2 className="mb-2 font-semibold text-foreground">Languages</h2>
          <ul className="space-y-1 text-muted-foreground">
            {personal.languages.map((lang) => {
              const label = t(lang);
              return <li key={label}>{label}</li>;
            })}
          </ul>
        </div>
        <div>
          <h2 className="mb-2 font-semibold text-foreground">Hobbies</h2>
          <ul className="space-y-1 text-muted-foreground">
            {personal.hobbies.map((hobby) => {
              const label = t(hobby);
              return <li key={label}>{label}</li>;
            })}
          </ul>
        </div>
      </div>

      <p className="flex gap-3 text-sm text-muted-foreground/60">
        <a
          href={personal.cvLink}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-muted-foreground"
        >
          Resume
        </a>
        <a
          href="/resume.pdf?lang=fr"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-muted-foreground"
        >
          CV (français)
        </a>
      </p>

      <RelatedNav
        links={[
          { href: ROUTES.EXPERIENCE, label: "Work Experience" },
          { href: ROUTES.PROJECTS, label: "Projects" },
        ]}
      />
    </section>
  );
}
