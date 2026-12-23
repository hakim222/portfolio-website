import type { MetadataRoute } from "next";
import { getCaseStudies, getContent } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getContent().site;
  const paths = ["/", ...getCaseStudies().map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: url + path }));
}
