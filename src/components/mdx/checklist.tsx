"use client";

import { useState } from "react";
import { fill } from "@/lib/text";

type ChecklistProps = { progress: string; items: { title: string; text: string }[] };

export function Checklist({ progress, items }: ChecklistProps) {
  const [done, setDone] = useState<string[]>([]);
  const toggle = (title: string) =>
    setDone((titles) =>
      titles.includes(title) ? titles.filter((other) => other !== title) : [...titles, title],
    );

  return (
    <div className="my-(--space-5)">
      <ul className="grid gap-(--space-1)">
        {items.map(({ title, text }) => (
          <li key={title}>
            <label className="-mx-(--space-3) flex cursor-pointer gap-(--space-4) rounded-control p-(--space-3) transition-colors duration-(--duration-quick) hover:bg-surface-raised">
              <input
                type="checkbox"
                checked={done.includes(title)}
                onChange={() => toggle(title)}
                className="mt-0.5 size-5 shrink-0 cursor-pointer accent-accent-mark"
              />
              <span>
                <strong className="block">{title}</strong>
                {text}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <output className="mt-(--space-3) block font-medium text-accent-mark">
        {fill(progress, { done: done.length, total: items.length })}
      </output>
    </div>
  );
}
