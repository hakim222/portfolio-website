import type { MetadataRoute } from "next";
import { getCaseStudies, getContent } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { site, articles } = getContent();
  const paths = [
    "/",
    ...getCaseStudies().map(({ slug }) => `/work/${slug}`),
    ...articles.map(({ slug }) => `/articles/${slug}`),
  ];
  return paths.map((path) => ({ url: site.url + path }));
}
