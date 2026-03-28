import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://www.huadunfire.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: BASE_URL, priority: 1.0 },
    { url: `${BASE_URL}/about`, priority: 0.8 },
    { url: `${BASE_URL}/services`, priority: 0.9 },
    { url: `${BASE_URL}/products`, priority: 0.9 },
    { url: `${BASE_URL}/cases`, priority: 0.8 },
    { url: `${BASE_URL}/news`, priority: 0.7 },
    { url: `${BASE_URL}/contact`, priority: 0.8 },
    { url: `${BASE_URL}/emergency`, priority: 0.9 },
  ].map((r) => ({ ...r, lastModified: new Date(), changeFrequency: "monthly" as const }));

  const serviceRoutes = ["engineering", "equipment", "maintenance", "training", "consulting"].map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const productRoutes = Array.from({ length: 9 }, (_, i) => ({
    url: `${BASE_URL}/products/${i + 1}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseRoutes = Array.from({ length: 6 }, (_, i) => ({
    url: `${BASE_URL}/cases/${i + 1}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const newsRoutes = Array.from({ length: 6 }, (_, i) => ({
    url: `${BASE_URL}/news/${i + 1}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...caseRoutes, ...newsRoutes];
}
