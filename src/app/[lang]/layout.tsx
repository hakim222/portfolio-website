import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { isLang, languages } from "@/lib/i18n";
import "@/styles/globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export const viewport = { themeColor: "#172544", colorScheme: "dark" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang}>
      {lang === "ja" && (
        <head>
          <link rel="stylesheet" href="/generated/fonts/ibm-plex-sans-jp.css" />
        </head>
      )}
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-surface-overlay focus:p-(--space-4)"
        >
          {getContent(lang).ui.nav.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
