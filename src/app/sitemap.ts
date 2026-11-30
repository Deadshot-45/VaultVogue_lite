import type { MetadataRoute } from "next";
import { DEFAULT_SITE_URL, getSitemapConfig, type DynamicSitemapItem } from "@/lib/seo";
import { serverFetch } from "@/lib/services/serverApi";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl =
    process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
  const dynamicItems: DynamicSitemapItem[] = [];

  try {
    const response = await serverFetch<any>("/products/getAll?limit=250");
    const rawList = response?.data || response;
    const items = Array.isArray(rawList)
      ? rawList
      : Array.isArray(rawList?.products)
      ? rawList.products
      : [];

    for (const item of items) {
      const id = item._id || item.id;
      if (id) {
        dynamicItems.push({
          id: String(id),
          slug: item.slug ? String(item.slug) : undefined,
          updatedAt: item.updatedAt || item.createdAt,
          changeFrequency: "weekly",
          priority: 0.8,
        });
      }
    }
  } catch {
    // If backend is unreachable during static build or offline, continue with static sitemap
  }

  return getSitemapConfig(siteUrl, dynamicItems);
}
