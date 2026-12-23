import { cn } from "cn";
import type { ReactNode } from "react";

type SectionProps = { id: string; heading: string; className?: string; children: ReactNode };

export function Section({ id, heading, className, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("gutter py-(--space-8) md:py-(--space-9)", className)}
    >
      <div className="content">
        <h2 id={headingId} data-reveal className="mb-(--space-7) text-h1">
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
}
