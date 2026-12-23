import { Icon } from "@/components/ui/icon";
import { platformIcon } from "@/lib/icons";

type Bar = { name: string; note: string; value: number; label: string };

export type BarChartProps = { title: string; total: number; bars: Bar[] };

export function BarChart({ title, total, bars }: BarChartProps) {
  return (
    <figure className="my-(--space-6) rounded-tr-media bg-surface-raised p-(--space-5)">
      <figcaption className="mb-(--space-5) font-semibold">{title}</figcaption>
      <dl className="grid gap-(--space-5)">
        {bars.map(({ name, note, value, label }) => {
          const icon = platformIcon(name);
          return (
            <div key={name}>
              <dt className="flex flex-wrap items-center gap-x-(--space-2)">
                {icon && <Icon icon={icon} className="size-5 text-accent-mark" />}
                <span className="font-medium">{name}</span>
                <span className="text-small text-text-secondary">{note}</span>
              </dt>
              <dd className="mt-(--space-2)">
                <div className="h-4 bg-surface-overlay">
                  <div
                    className="h-full rounded-r-sm bg-accent-mark"
                    style={{ width: `${(value / total) * 100}%` }}
                  />
                </div>
                <span className="mt-(--space-1) block text-small">{label}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </figure>
  );
}
