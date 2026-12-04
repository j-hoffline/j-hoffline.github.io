import type { MetadataRoute } from "next";
import { getCaseStudies, getSite, withSlash } from "@/lib/content";

// Built to /sitemap.xml. Lists every live page at its current URL (old, redirecting URLs are left out).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSite().url;
  const pages = ["/", "/about/", ...getCaseStudies().filter((c) => c.page).map((c) => withSlash(c.path))];
  return pages.map((p) => ({ url: base + p }));
}
