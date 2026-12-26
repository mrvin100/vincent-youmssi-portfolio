import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { ArticleActions } from "@/components/article-actions";
import { MdxContent } from "@/components/mdx-content";
import { getArticle, getArticleSlugs } from "@/lib/articles";
import { personal, SITE_URL } from "@/data/personal";
import { ROUTES } from "@/data/routes";
import { getDictionary } from "@/data/ui";
import { LANGS, localizedPath, toLang } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
};

export function generateStaticParams() {
  return LANGS.flatMap((lang) =>
    getArticleSlugs().map((slug) => ({ lang, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = toLang(rawLang);
  const article = getArticle(slug);

  if (!article) return {};

  const url = `${SITE_URL}${localizedPath(`${ROUTES.ARTICLES}/${slug}`, lang)}`;

  return {
    title: article.title,
    description: article.description,
    alternates: languageAlternates(`${ROUTES.ARTICLES}/${slug}`),
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      url,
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
  const { lang: rawLang, slug } = await params;
  const lang = toLang(rawLang);
  const dict = getDictionary(lang);
  const article = getArticle(slug);

  if (!article) notFound();

  const url = `${SITE_URL}${localizedPath(`${ROUTES.ARTICLES}/${slug}`, lang)}`;

  return (
    <article className="space-y-8">
      <header className="space-y-3">
        <Link
          href={localizedPath(ROUTES.ARTICLES, lang)}
          className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          ← {dict.articles.title}
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
          <span className="text-muted-foreground/40">·</span>
          <span>{dict.articles.readingTime(article.readingMinutes)}</span>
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
          lang={lang}
          shareLabel={dict.articles.share}
          copiedLabel={dict.articles.linkCopied}
        />
      </header>

      {/* Article bodies are written in English in both locales. */}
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
            inLanguage: "en",
            url,
            mainEntityOfPage: url,
          }),
        }}
      />
    </article>
  );
}
