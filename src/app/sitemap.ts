import type { MetadataRoute } from "next";
import { getCaseStudies, getContent } from "@/lib/content";
import { defaultLang, languages } from "@/lib/i18n";
import { languageAlternates, pagePath } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = getContent(defaultLang).site;
  const paths = ["", ...getCaseStudies(defaultLang).map(({ slug }) => `/work/${slug}`)];

  return paths.flatMap((path) => {
    const alternates = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, address]) => [lang, url + address]),
    );
    return languages.map((lang) => ({
      url: url + pagePath(lang, path),
      alternates: { languages: alternates },
    }));
  });
}
