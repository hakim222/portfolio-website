import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { defaultLang } from "@/lib/i18n";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${getContent(defaultLang).site.url}/sitemap.xml`,
  };
}
