import type { MetadataRoute } from "next";
import { resume } from "@/data/resume";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: resume.siteUrl, changeFrequency: "monthly", priority: 1 }];
}
