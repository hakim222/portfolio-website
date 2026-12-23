import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { platformIcon } from "@/lib/icons";

const MARK_PATH = "M5 0L26 0L13.5 36L0 36Z";

type Entry = { title: string; text: string };

export function Platforms({ names }: { names: string[] }) {
  return (
    <ul className="my-(--space-5) flex flex-wrap gap-x-(--space-5) gap-y-(--space-3)">
      {names.map((name) => {
        const icon = platformIcon(name);
        return (
          <li key={name} className="inline-flex items-center gap-(--space-2) font-medium">
            {icon && <Icon icon={icon} className="size-6 text-accent-mark" />}
            {name}
          </li>
        );
      })}
    </ul>
  );
}

export function Highlight({ children }: { children: ReactNode }) {
  return (
    <div className="my-(--space-6) flex gap-(--space-4) text-balance font-semibold text-h2 leading-(--font-leading-heading)">
      <svg viewBox="0 0 26 36" aria-hidden="true" className="mt-1 h-8 shrink-0 fill-accent-mark">
        <path d={MARK_PATH} />
      </svg>
      <div>{children}</div>
    </div>
  );
}

export function Points({ items }: { items: Entry[] }) {
  return (
    <dl className="my-(--space-5) border-line-quiet border-t">
      {items.map(({ title, text }) => (
        <div
          key={title}
          className="grid gap-(--space-1) border-line-quiet border-b py-(--space-4) md:grid-cols-[11rem_1fr] md:gap-(--space-5)"
        >
          <dt className="font-semibold">{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Stages({ items }: { items: Entry[] }) {
  return (
    <ol className="my-(--space-6) grid gap-(--space-5) md:grid-cols-4 md:gap-(--space-4)">
      {items.map(({ title, text }, index) => (
        <li key={title} className="flex gap-(--space-4) md:block">
          <svg
            viewBox="0 0 26 36"
            aria-hidden="true"
            className="h-10 shrink-0 fill-accent-mark md:mb-(--space-3)"
            style={{ opacity: 1 - (index * 0.8) / items.length }}
          >
            <path d={MARK_PATH} />
          </svg>
          <div>
            <p className="font-semibold">{title}</p>
            <p className="text-small text-text-secondary">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

type RatioProps = { count: number; total: number; value: string; children: ReactNode };

export function Ratio({ count, total, value, children }: RatioProps) {
  const marks = Array.from({ length: total }, (_, index) => index);
  return (
    <div className="my-(--space-6) rounded-tr-media bg-surface-raised p-(--space-5)">
      <div className="flex flex-wrap items-center gap-x-(--space-5) gap-y-(--space-3)">
        <p className="font-semibold text-h1 leading-none">{value}</p>
        <div className="flex gap-(--space-2)">
          {marks.map((mark) => (
            <svg
              key={mark}
              viewBox="0 0 26 36"
              aria-hidden="true"
              className={mark < count ? "h-7 fill-accent-mark" : "h-7 fill-line-quiet"}
            >
              <path d={MARK_PATH} />
            </svg>
          ))}
        </div>
      </div>
      <div className="mt-(--space-3) [&>p]:my-0">{children}</div>
    </div>
  );
}
