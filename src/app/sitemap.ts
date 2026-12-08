import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Phase 1: homepage only. Add inner pages here as they are built. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 }];
}
