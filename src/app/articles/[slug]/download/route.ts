import { getArticle, getArticleSlugs, getArticleSource } from "@/lib/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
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
