"use client";

import { Tabs } from "radix-ui";
import type { ReactNode } from "react";

type CompareTabsProps = { label: string; versions: { name: string; content: ReactNode }[] };

export function CompareTabs({ label, versions }: CompareTabsProps) {
  return (
    <Tabs.Root defaultValue={versions[0]?.name} className="my-(--space-5)">
      <Tabs.List aria-label={label} className="flex flex-wrap gap-(--space-1)">
        {versions.map(({ name }) => (
          <Tabs.Trigger
            key={name}
            value={name}
            className="min-h-(--size-target) rounded-t-control px-(--space-4) font-medium text-text-secondary transition-colors duration-(--duration-quick) hover:text-text-primary data-[state=active]:bg-surface-raised data-[state=active]:text-text-primary"
          >
            {name}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {versions.map(({ name, content }) => (
        <Tabs.Content
          key={name}
          value={name}
          forceMount
          className="data-[state=inactive]:hidden [&>pre]:mt-0 [&>pre]:rounded-tl-none"
        >
          {content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
