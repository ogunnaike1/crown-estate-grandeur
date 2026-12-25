import type { MetadataRoute } from "next";
import { site } from "@/content/site";
/* Crawling stays allowed before launch on purpose: a search engine has to open a page to see its noindex. */
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(site.launched ? { sitemap: `${site.url}/sitemap.xml` } : {}) }; }
