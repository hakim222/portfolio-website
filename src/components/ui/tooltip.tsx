"use client";

import { Tooltip as TooltipParts } from "radix-ui";
import type { ReactNode } from "react";

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <TooltipParts.Provider delayDuration={150}>
      <TooltipParts.Root>
        <TooltipParts.Trigger asChild>{children}</TooltipParts.Trigger>
        <TooltipParts.Portal>
          <TooltipParts.Content
            side="bottom"
            sideOffset={4}
            className="z-20 rounded-control bg-action-background px-(--space-3) py-(--space-1) font-medium text-action-text text-small"
          >
            {label}
            <TooltipParts.Arrow className="fill-action-background" />
          </TooltipParts.Content>
        </TooltipParts.Portal>
      </TooltipParts.Root>
    </TooltipParts.Provider>
  );
}
