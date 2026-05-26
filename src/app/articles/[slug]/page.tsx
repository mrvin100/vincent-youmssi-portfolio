import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ArticleActions } from "@/components/article-actions";
import { MdxContent } from "@/components/mdx-content";
import { getArticle, getArticleSlugs } from "@/lib/articles";
import { personal } from "@/data/personal";
import { ROUTES } from "@/data/routes";
import { formatDate } from "@/lib/utils";

const baseUrl = "https://vincent-youmssi-portfolio.vercel.app";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `${ROUTES.ARTICLES}/${slug}`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      url: `${baseUrl}${ROUTES.ARTICLES}/${slug}`,
      authors: [personal.name],
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <Link
          href={ROUTES.ARTICLES}
          className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          ← Articles
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          <span className="text-muted-foreground/40">·</span>
          <span>{article.readingTime}</span>
        </div>
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <ArticleActions
          title={article.title}
          description={article.description}
          slug={slug}
        />
      </header>

      <MdxContent source={article.content} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.description,
            datePublished: article.date,
            author: { "@type": "Person", name: personal.name },
            keywords: article.tags.join(", "),
            url: `${baseUrl}${ROUTES.ARTICLES}/${slug}`,
            mainEntityOfPage: `${baseUrl}${ROUTES.ARTICLES}/${slug}`,
          }),
        }}
      />
    </article>
  );
}
