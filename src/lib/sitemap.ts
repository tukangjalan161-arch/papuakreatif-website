// Sitemap static generator — runs at build time
import { getAllArticles } from "@/lib/articles";

const BASE_URL = "https://papuakreatif.id";

export function generateSitemap(): string {
  const articles = getAllArticles();
  const now = new Date().toISOString().split("T")[0];

  const staticRoutes = [
    { loc: "/", priority: "1.0", changefreq: "daily" },
    { loc: "/wedding", priority: "0.9", changefreq: "weekly" },
    { loc: "/event", priority: "0.9", changefreq: "weekly" },
    { loc: "/gym", priority: "0.8", changefreq: "monthly" },
    { loc: "/glamping", priority: "0.8", changefreq: "weekly" },
    { loc: "/equipment", priority: "0.7", changefreq: "weekly" },
    { loc: "/portfolio", priority: "0.7", changefreq: "monthly" },
    { loc: "/vendor-directory", priority: "0.6", changefreq: "monthly" },
    { loc: "/blog", priority: "0.9", changefreq: "daily" },
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
`;

  for (const route of staticRoutes) {
    xml += `  <url>
    <loc>${BASE_URL}${route.loc}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>
`;
  }

  for (const article of articles) {
    const pubDate = article.publishedAt.split("T")[0];
    xml += `  <url>
    <loc>${BASE_URL}/blog/${article.slug}</loc>
    <lastmod>${pubDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${article.featured ? "0.8" : "0.6"}</priority>
  </url>
`;
  }

  xml += `</urlset>`;
  return xml;
}