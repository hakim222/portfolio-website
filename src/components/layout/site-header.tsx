import { cn } from "cn";
import Link from "next/link";
import { InlineSvg } from "@/components/artwork/inline-svg";
import type { Ui } from "@/lib/content";
import { SiteNav } from "./site-nav";

type SiteHeaderProps = {
  labels: Ui["nav"];
  isHome?: boolean;
  current?: "work" | "articles";
};

export function SiteHeader({ labels, isHome = false, current }: SiteHeaderProps) {
  return (
    <header className="gutter sticky top-0 z-10 border-line-quiet border-b bg-surface-ground">
      <div className="content flex min-h-(--size-header) flex-wrap items-center justify-between gap-x-(--space-3)">
        <Link
          href="/"
          aria-label={labels.home}
          className="inline-flex min-h-(--size-target) shrink-0 items-center"
        >
          <InlineSvg name="monogram" className={cn("h-7 w-auto", !isHome && "md:hidden")} />
          {!isHome && <InlineSvg name="wordmark" className="hidden h-6 w-auto md:block" />}
        </Link>
        <SiteNav labels={labels} current={current} />
      </div>
    </header>
  );
}
