import { cn } from "cn";
import type { Icon as IconShape } from "@/lib/icons";

export function Icon({ icon, className }: { icon: IconShape; className?: string }) {
  return (
    <svg
      viewBox={icon.viewBox ?? "0 0 24 24"}
      aria-hidden="true"
      className={cn("shrink-0 fill-current", className)}
    >
      <path d={icon.path} fillRule={icon.hasCutouts ? "evenodd" : undefined} />
    </svg>
  );
}
