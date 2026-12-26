import Link from "next/link";
import { personal } from "@/data/personal";
import { HOME_NAV_ITEMS } from "@/data/routes";
import { getDictionary } from "@/data/ui";
import { localizedPath, t, toLang } from "@/lib/i18n";

export default async function Home({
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
          {personal.name}
        </h1>
        <p className="text-muted-foreground">{t(personal.title, lang)}</p>
      </div>
      <p className="leading-relaxed text-muted-foreground">{t(personal.bio, lang)}</p>
      <nav className="flex flex-col gap-2">
        {HOME_NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={localizedPath(item.href, lang)}
            className="text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {dict.home[item.key]}
          </Link>
        ))}
      </nav>
    </section>
  );
}
