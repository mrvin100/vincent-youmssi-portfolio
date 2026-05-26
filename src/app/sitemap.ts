import type { MetadataRoute } from "next";
import { SITEMAP_ROUTES, ROUTES } from "@/data/routes";
import { getAllArticles } from "@/lib/articles";

const baseUrl = "https://vincent-youmssi-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = SITEMAP_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-04-23"),
    changeFrequency: "monthly" as const,
    priority: route === ROUTES.HOME ? 1 : 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${baseUrl}${ROUTES.ARTICLES}/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
