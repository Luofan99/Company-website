import type { MetadataRoute } from "next";

import { NEWS_DATA } from "@/lib/news-data";

const BASE_URL = "https://www.zingnex.com";

const STATIC_ROUTES = ["/", "/about/", "/case/", "/monitor/", "/news/", "/oldhome/", "/products/"];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
  }));

  const newsEntries = NEWS_DATA.map((article) => ({
    url: `${BASE_URL}/news/${article.id}/`,
    lastModified: new Date(article.date),
  }));

  return [...staticEntries, ...newsEntries];
}
