import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { RelatedNav } from "@/components/related-nav";
import { getAllArticles } from "@/lib/articles";
import { ROUTES } from "@/data/routes";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Articles and writing by Vincent Youmssi on full-stack engineering, identity systems, Next.js, Spring Boot, and DevOps.",
  alternates: {
    canonical: ROUTES.ARTICLES,
  },
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Articles
        </h1>
        <p className="text-muted-foreground">
          Notes and deep dives on engineering, architecture, and the things I
          build.
        </p>
      </div>

      {articles.length === 0 ? (
        <p className="text-muted-foreground">No articles published yet.</p>
      ) : (
        <ul className="space-y-8">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`${ROUTES.ARTICLES}/${article.slug}`}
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
                    {formatDate(article.date)}
                  </time>
                </div>
                {article.description && (
                  <p className="text-sm text-muted-foreground">
                    {article.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {article.readingTime}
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
        links={[
          { href: ROUTES.PROJECTS, label: "Projects" },
          { href: ROUTES.EXPERIENCE, label: "Work Experience" },
        ]}
      />
    </section>
  );
}
