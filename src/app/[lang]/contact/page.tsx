import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { personal } from "@/data/personal";
import { RelatedNav } from "@/components/related-nav";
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
    title: getDictionary(lang).contact.title,
    description:
      lang === "fr"
        ? `Contacter ${personal.name}. Ingénieur logiciel ouvert aux opportunités et collaborations.`
        : `Contact ${personal.name}. Software engineer open to new opportunities and collaborations.`,
    alternates: languageAlternates(ROUTES.CONTACT),
  };
}

const SOCIAL_LINKS = [
  { label: "Telegram", url: "https://t.me/mrvin100" },
  { label: "YouTube", url: "https://youtube.com/@jean-doe" },
  { label: "Devpost", url: "https://devpost.com/mrvin100" },
];

export default async function ContactPage({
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
          {dict.contact.title}
        </h1>
        <p className="text-muted-foreground">{dict.contact.intro}</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          {dict.contact.bookTitle}
        </h2>
        <p className="text-muted-foreground">{dict.contact.bookIntro}</p>
        <Button asChild>
          <a href={personal.calLink} target="_blank" rel="noopener noreferrer">
            {dict.contact.bookCta}
          </a>
        </Button>
      </div>

      <Separator />

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
          {dict.contact.social}
        </h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {SOCIAL_LINKS.map((link, i) => (
            <span key={link.label} className="flex items-center gap-x-4">
              {i > 0 && <span className="text-muted-foreground/40">·</span>}
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>
      </div>

      <RelatedNav
        lang={lang}
        links={[
          { href: ROUTES.ABOUT, key: "about" },
          { href: ROUTES.EXPERIENCE, key: "experience" },
        ]}
      />
    </section>
  );
}
