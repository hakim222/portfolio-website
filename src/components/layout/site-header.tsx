import { cn } from "cn";
import Link from "next/link";
import { InlineSvg } from "@/components/artwork/inline-svg";
import type { Ui } from "@/lib/content";

const SECTIONS = ["work", "experience", "about", "contact"] as const;

type SiteHeaderProps = {
  labels: Ui["nav"];
  isHome?: boolean;
  current?: (typeof SECTIONS)[number];
};

export function SiteHeader({ labels, isHome = false, current }: SiteHeaderProps) {
  return (
    <header className="gutter sticky top-0 z-10 border-line-quiet border-b bg-surface-ground">
      <div className="content flex min-h-(--size-header) flex-wrap items-center justify-between gap-x-(--space-3)">
        <Link
          href="/"
          aria-label={labels.home}
          className="logo inline-flex min-h-(--size-target) shrink-0 items-center"
        >
          <InlineSvg name="monogram" className={cn("h-7 w-auto", !isHome && "md:hidden")} />
          {!isHome && <InlineSvg name="wordmark" className="hidden h-6 w-auto md:block" />}
        </Link>
        <nav
          aria-label={labels.main}
          className="flex flex-wrap gap-x-(--space-3) md:gap-x-(--space-5)"
        >
          {SECTIONS.map((section) => (
            <Link
              key={section}
              href={`/#${section}`}
              aria-current={current === section ? "page" : undefined}
              className="inline-flex min-h-(--size-target) items-center gap-(--space-1) font-medium text-small decoration-2 hover:underline md:gap-(--space-2) md:text-body"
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
      </div>
    </header>
  );
}
