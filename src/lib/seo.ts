import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { defaultLang, type Lang, languages } from "@/lib/i18n";

/** Builds a page address. `path` starts with a slash, or is empty for the home page. */
export const pagePath = (lang: Lang, path = "") => `/${lang}${path}`;

export function languageAlternates(path = "") {
  return Object.fromEntries([
    ...languages.map((lang) => [lang, pagePath(lang, path)]),
    ["x-default", pagePath(defaultLang, path)],
  ]);
}

type PageSeo = { lang: Lang; path?: string; title?: string; description?: string };

export function pageMetadata({ lang, path = "", title, description }: PageSeo): Metadata {
  const { site } = getContent(lang);
  const fullTitle = title ? `${title} | ${site.name}` : site.seo.title;
  const summary = description ?? site.seo.description;

  return {
    metadataBase: new URL(site.url),
    title: fullTitle,
    description: summary,
    alternates: { canonical: pagePath(lang, path), languages: languageAlternates(path) },
    icons: {
      icon: [
        { url: "/favicon-32.png", sizes: "32x32" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "ja" ? "ja_JP" : "en_US",
      url: pagePath(lang, path),
      title: fullTitle,
      description: summary,
      images: [
        { url: `/share-${lang}.png`, width: 1200, height: 630, alt: site.seo.shareImageAlt },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
