import type { MetadataRoute } from "next";
import { DEFAULT_SITE_URL, getRobotsConfig } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const siteUrl =
    process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
  const isProduction =
    process.env.NODE_ENV === "production" &&
    !process.env.VERCEL_ENV?.includes("preview");

  return getRobotsConfig(siteUrl, isProduction);
}
