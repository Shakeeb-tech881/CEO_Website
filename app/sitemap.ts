import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href)].map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" as const, priority: path ? 0.8 : 1 }));
}
