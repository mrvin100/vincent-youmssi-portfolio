import type { MetadataRoute } from "next";
import { SITEMAP_ROUTES, ROUTES } from "@/data/routes";
import { getAllArticles } from "@/lib/articles";
import { SITE_URL } from "@/data/personal";
import { DEFAULT_LANG, LANGS, localizedPath } from "@/lib/i18n";

/** Each page is listed once per language, with hreflang links between them. */
function alternates(path: string) {
  return {
    languages: Object.fromEntries(
      LANGS.map((lang) => [lang, `${SITE_URL}${localizedPath(path, lang)}`]),
    ),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = LANGS.flatMap((lang) =>
    SITEMAP_ROUTES.map((route) => ({
      url: `${SITE_URL}${localizedPath(route, lang)}`,
      lastModified: new Date("2026-04-23"),
      changeFrequency: "monthly" as const,
      priority: route === ROUTES.HOME ? (lang === DEFAULT_LANG ? 1 : 0.9) : 0.8,
      alternates: alternates(route),
    })),
  );

  const articleRoutes: MetadataRoute.Sitemap = LANGS.flatMap((lang) =>
    getAllArticles().map((article) => {
      const path = `${ROUTES.ARTICLES}/${article.slug}`;
      return {
        url: `${SITE_URL}${localizedPath(path, lang)}`,
        lastModified: new Date(article.date),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: alternates(path),
      };
    }),
  );

  return [...staticRoutes, ...articleRoutes];
}
