import type { Metadata } from "next";
import { InlineSvg } from "@/components/artwork/inline-svg";
import { TextLink } from "@/components/ui/text-link";
import { getContent } from "@/lib/content";
import { defaultLang, languages } from "@/lib/i18n";
import { pagePath } from "@/lib/seo";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Page not found | Hakim 'Azizan",
  icons: { icon: "/favicon.svg" },
};

/** One page for every wrong address, so it speaks both languages. */
export default function NotFound() {
  return (
    <html lang={defaultLang}>
      <body>
        <main className="gutter grid min-h-svh content-center">
          <div className="content grid w-full justify-items-start gap-(--space-7)">
            <InlineSvg name="wordmark" className="h-6 w-auto" />
            {languages.map((lang) => {
              const { heading, link } = getContent(lang).ui.notFound;
              return (
                <div key={lang} lang={lang}>
                  <h1 className="text-h2">{heading}</h1>
                  <TextLink href={pagePath(lang)}>{link}</TextLink>
                </div>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
