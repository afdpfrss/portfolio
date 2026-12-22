import type { MetadataRoute } from "next";
import { site } from "@/lib/config";
import { getWorks } from "@/lib/works";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...getWorks().map((w) => ({ url: `${site.url}works/${w.repo}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
