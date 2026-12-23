import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block w-fit rounded-control bg-surface-overlay px-(--space-3) py-(--space-1) font-medium text-small">
      {children}
    </span>
  );
}
