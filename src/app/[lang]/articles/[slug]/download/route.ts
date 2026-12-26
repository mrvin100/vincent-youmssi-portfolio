import { getArticle, getArticleSlugs, getArticleSource } from "@/lib/articles";
import { LANGS } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) =>
    getArticleSlugs().map((slug) => ({ lang, slug })),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string; slug: string }> },
) {
  const { slug } = await params;

  // getArticle returns null for missing or unpublished (draft) articles.
  if (!getArticle(slug)) {
    return new Response("Not found", { status: 404 });
  }

  const source = getArticleSource(slug);
  if (source === null) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(source, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.mdx"`,
    },
  });
}
