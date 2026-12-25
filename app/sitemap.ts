import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";
import { properties } from "@/content/properties";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.launched) return [];
  return [...nav.map((n) => (n.href === "/" ? "" : n.href)), "/contact", ...properties.filter((p) => !p.sample).map((p) => `/properties/${p.slug}`)].map((p) => ({ url: `${site.url}${p}` }));
}
