import type { MetadataRoute } from "next";
import { LOOPER_URL } from "@/lib/site";

/** The looper is one page. Change the date when what the page says changes, not on every build. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: LOOPER_URL, lastModified: new Date("2026-12-04T00:00:00Z"), changeFrequency: "monthly", priority: 1.0 }];
}
