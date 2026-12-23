import { cn } from "cn";
import Link from "next/link";
import { InlineSvg } from "@/components/artwork/inline-svg";
import type { Ui } from "@/lib/content";
import { type Lang, languageNames, otherLang } from "@/lib/i18n";
import { pagePath } from "@/lib/seo";

const SECTIONS = ["work", "experience", "about", "contact"] as const;

const linkStyle =
  "inline-flex min-h-(--size-target) items-center gap-(--space-2) font-medium decoration-2 hover:underline";

type SiteHeaderProps = {
  lang: Lang;
  labels: Ui["nav"];
  /** This page's address without the language, so the language link leads to its twin. */
  path?: string;
  current?: (typeof SECTIONS)[number];
};

export function SiteHeader({ lang, labels, path = "", current }: SiteHeaderProps) {
  const isHome = path === "";
  const translation = otherLang(lang);

  return (
    <header className="flex flex-wrap items-center gap-x-(--space-5) py-(--space-4)">
      <Link
        href={pagePath(lang)}
        aria-label={labels.home}
        className="logo mr-auto inline-flex min-h-(--size-target) items-center"
      >
        {/* The home page already shows the full name in its hero. */}
        {isHome ? (
          <InlineSvg name="monogram" className="h-7 w-auto" />
        ) : (
          <InlineSvg name="wordmark" className="h-6 w-auto" />
        )}
      </Link>
      <nav
        aria-label={labels.main}
        className="order-last flex w-full justify-between gap-x-(--space-5) md:order-none md:w-auto"
      >
        {SECTIONS.map((section) => (
          <Link
            key={section}
            href={`${pagePath(lang)}#${section}`}
            aria-current={current === section ? "page" : undefined}
            className={linkStyle}
          >
            {current === section && (
              <svg viewBox="0 0 23.5 36" aria-hidden="true" className="h-3 fill-accent-mark">
                <path d="M2.5 0L23.5 0L11 36L0 36Z" />
              </svg>
            )}
            {labels[section]}
          </Link>
        ))}
      </nav>
      {/* A normal link: each language is its own document, with its own fonts. */}
      <a
        href={pagePath(translation, path)}
        lang={translation}
        hrefLang={translation}
        className={cn(linkStyle, "md:ml-(--space-5)")}
      >
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="size-[1.125em] fill-none stroke-current stroke-[1.5]"
        >
          <path d="M2 10a8 8 0 1 0 16 0a8 8 0 1 0-16 0M2 10h16M10 2c5 5 5 11 0 16M10 2c-5 5-5 11 0 16" />
        </svg>
        {languageNames[translation]}
      </a>
    </header>
  );
}
