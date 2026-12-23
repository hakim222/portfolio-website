import { cn } from "cn";
import type { CSSProperties } from "react";
import type { Content } from "@/lib/content";
import { techIcon } from "@/lib/icons";
import { Icon } from "./icon";

type Item = Content["skills"][number]["items"][number];
type TechListProps = { items: Item[]; variant?: "plain" | "chips" };

export function TechList({ items, variant = "plain" }: TechListProps) {
  const isChips = variant === "chips";
  return (
    <ul
      data-reveal={isChips ? "" : undefined}
      className={cn(
        "flex flex-wrap",
        isChips ? "stagger gap-(--space-2)" : "gap-x-(--space-4) gap-y-(--space-1)",
      )}
    >
      {items.map((item, index) => {
        const { name, flag } = typeof item === "string" ? { name: item, flag: undefined } : item;
        const icon = techIcon(name);
        return (
          <li
            key={name}
            style={{ "--index": index } as CSSProperties}
            className={cn(
              "inline-flex items-center gap-(--space-2)",
              isChips
                ? "min-h-(--size-target) rounded-control bg-surface-overlay px-(--space-3) font-medium"
                : "text-text-secondary",
            )}
          >
            {flag && <img src={`/flags/${flag}.svg`} alt="" width={24} height={18} />}
            {icon && (
              <Icon icon={icon} className={cn("text-accent-mark", isChips ? "size-5" : "size-4")} />
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
