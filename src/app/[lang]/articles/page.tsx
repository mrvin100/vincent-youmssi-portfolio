import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { RelatedNav } from "@/components/related-nav";
import { getAllArticles } from "@/lib/articles";
import { ROUTES } from "@/data/routes";
import { getDictionary } from "@/data/ui";
import { localizedPath, toLang } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).lang);
  return {
    title: getDictionary(lang).articles.title,
    description:
      lang === "fr"
        ? "Articles de Vincent Youmssi sur l'ingenierie full-stack, les systemes d'identite, Next.js, Spring Boot et le DevOps."
        : "Articles and writing by Vincent Youmssi on full-stack engineering, identity systems, Next.js, Spring Boot, and DevOps.",
    alternates: languageAlternates(ROUTES.ARTICLES),
  };
}

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = toLang((await params).lang);
  const dict = getDictionary(lang);
  const articles = getAllArticles();

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {dict.articles.title}
        </h1>
        <p className="text-muted-foreground">{dict.articles.intro}</p>
        {dict.articles.englishNotice && (
          <p className="text-sm text-muted-foreground/70">
            {dict.articles.englishNotice}
          </p>
        )}
      </div>

      {articles.length === 0 ? (
        <p className="text-muted-foreground">{dict.articles.empty}</p>
      ) : (
        <ul className="space-y-8">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={localizedPath(`${ROUTES.ARTICLES}/${article.slug}`, lang)}
                className="group block space-y-2"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-semibold text-foreground underline-offset-4 group-hover:underline">
                    {article.title}
                  </h2>
                  <time
                    dateTime={article.date}
                    className="shrink-0 text-sm text-muted-foreground"
                  >
                    {formatDate(article.date, lang)}
                  </time>
                </div>
                {article.description && (
                  <p className="text-sm text-muted-foreground">
                    {article.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {dict.articles.readingTime(article.readingMinutes)}
                  </span>
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <RelatedNav
        lang={lang}
        links={[
          { href: ROUTES.PROJECTS, key: "projects" },
          { href: ROUTES.EXPERIENCE, key: "experience" },
        ]}
      />
    </section>
  );
}
