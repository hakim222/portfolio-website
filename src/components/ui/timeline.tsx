import { cn } from "cn";
import { DateRange } from "@/components/layout/date-range";
import { Picture } from "./picture";

type TimelineItem = {
  title: string;
  subtitle: string;
  logo?: string;
  start: string;
  end?: string;
  summary?: string;
};

type TimelineProps = { items: TimelineItem[]; isWide?: boolean };

export function Timeline({ items, isWide = false }: TimelineProps) {
  return (
    <ol>
      {items.map(({ title, subtitle, logo, start, end, summary }) => (
        <li
          key={`${title}-${start}`}
          data-reveal
          className={cn(
            "relative grid gap-x-(--space-7) gap-y-(--space-3) border-line-quiet border-l-2 pb-(--space-7) pl-(--space-6) last:border-transparent last:pb-0",
            isWide && "lg:grid-cols-[4fr_7fr]",
          )}
        >
          <svg
            viewBox="0 0 23.5 36"
            aria-hidden="true"
            className="reveal-mark absolute top-0 -left-[11px] h-7 bg-surface-ground fill-accent-mark"
          >
            <path d="M2.5 0L23.5 0L11 36L0 36Z" />
          </svg>
          <div className="flex flex-col gap-(--space-3)">
            <div className="flex items-center gap-(--space-4)">
              {logo && (
                <Picture
                  folder="logos"
                  src={logo}
                  alt=""
                  sizes="64px"
                  className="size-16 shrink-0 rounded-control"
                />
              )}
              <div>
                <h3 className="text-h3">{title}</h3>
                <p className="mt-(--space-1) font-medium">{subtitle}</p>
              </div>
            </div>
            <p
              className={cn(
                "order-first flex h-7 w-fit items-center gap-[0.3em] font-semibold",
                end
                  ? "text-accent-mark"
                  : "rounded-control bg-accent-mark px-(--space-2) text-action-text",
              )}
            >
              <DateRange start={start} end={end} />
            </p>
          </div>
          {summary && <p className="max-w-(--size-measure)">{summary}</p>}
        </li>
      ))}
    </ol>
  );
}
