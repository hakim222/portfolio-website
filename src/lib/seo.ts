import type { Metadata } from "next";
import { getContent } from "@/lib/content";

type PageSeo = { path?: string; title?: string; description?: string };

export function pageMetadata({ path = "/", title, description }: PageSeo = {}): Metadata {
  const { site } = getContent();
  const fullTitle = title ? `${title} | ${site.name}` : site.seo.title;
  const summary = description ?? site.seo.description;

  return {
    metadataBase: new URL(site.url),
    title: fullTitle,
    description: summary,
    alternates: { canonical: path },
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
      locale: "en_US",
      url: path,
      title: fullTitle,
      description: summary,
      images: [{ url: "/share-en.png", width: 1200, height: 630, alt: site.seo.shareImageAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}
