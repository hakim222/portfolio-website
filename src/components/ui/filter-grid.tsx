"use client";

import { cn } from "cn";
import { type ReactNode, useState } from "react";

const ALL = "all";

type FilterGridProps = {
  label: string;
  options: Record<string, string>;
  items: { id: string; category: string; content: ReactNode }[];
};

export function FilterGrid({ label, options, items }: FilterGridProps) {
  const [selected, setSelected] = useState(ALL);
  const matches = (option: string, category: string) => option === ALL || option === category;

  return (
    <>
      <fieldset className="mb-(--space-6) flex w-fit flex-wrap gap-(--space-1) rounded-control bg-surface-raised p-(--space-1)">
        <legend className="sr-only">{label}</legend>
        {Object.entries(options).map(([option, name]) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === selected}
            onClick={() => setSelected(option)}
            className={cn(
              "inline-flex min-h-(--size-target) items-center gap-(--space-2) rounded-control px-(--space-3) font-medium transition-colors duration-(--duration-quick) md:px-(--space-4)",
              option === selected
                ? "bg-action-background text-action-text"
                : "hover:bg-surface-overlay",
            )}
          >
            {name}
            <span className="text-small">
              {items.filter(({ category }) => matches(option, category)).length}
            </span>
          </button>
        ))}
      </fieldset>
      <div className="grid gap-(--space-6) md:grid-cols-2">
        {items.map(({ id, category, content }) => (
          <div key={id} hidden={!matches(selected, category)} className="contents">
            {content}
          </div>
        ))}
      </div>
    </>
  );
}
