import type { Metadata } from "next";
import { CertificationsAccordion } from "@/components/certifications-accordion";
import { resolveCertifications } from "@/lib/resolve";
import { RelatedNav } from "@/components/related-nav";
import { certificationGroups } from "@/data/certifications";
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
    title: getDictionary(lang).certifications.title,
    description:
      lang === "fr"
        ? "Certifications de Vincent Youmssi : AWS AI Practitioner Challenge, freeCodeCamp, Microsoft Learn et hackathons."
        : "Professional certifications of Vincent Youmssi, including the AWS AI Practitioner Challenge, freeCodeCamp, Microsoft Learn TypeScript paths, and hackathon participations.",
    alternates: languageAlternates(ROUTES.CERTIFICATIONS),
  };
}

export default async function CertificationsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  const dict = getDictionary(lang);

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        {dict.certifications.title}
      </h1>
      <CertificationsAccordion
        groups={resolveCertifications(certificationGroups, lang, dict.certifications)}
        verifyLabel={dict.certifications.verify}
      />
      <RelatedNav
        lang={lang}
        links={[
          { href: ROUTES.EDUCATION, key: "education" },
          { href: ROUTES.PROJECTS, key: "projects" },
        ]}
      />
    </section>
  );
}
