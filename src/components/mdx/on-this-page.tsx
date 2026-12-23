"use client";

import { cn } from "cn";
import { useEffect, useRef, useState } from "react";

export type Heading = { id: string; title: string };

const READING_LINE = 0.35;
const JUMP_DURATION = 1000;

export function OnThisPage({ label, headings }: { label: string; headings: Heading[] }) {
  const [current, setCurrent] = useState<string>();
  const jumpEnds = useRef(0);

  useEffect(() => {
    const update = () => {
      if (performance.now() < jumpEnds.current) return;
      const { scrollHeight } = document.documentElement;
      const distanceToEnd = scrollHeight - window.scrollY - window.innerHeight;
      const line = Math.max(window.innerHeight * READING_LINE, window.innerHeight - distanceToEnd);
      const passed = headings.filter(({ id }) => {
        const heading = document.getElementById(id);
        return heading && heading.getBoundingClientRect().top < line;
      });
      setCurrent(passed.at(-1)?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  const jumpTo = (id: string) => {
    jumpEnds.current = performance.now() + JUMP_DURATION;
    setCurrent(id);
  };

  return (
    <nav
      aria-labelledby="on-this-page"
      className="sticky top-[calc(var(--size-header)+var(--space-5))] mt-(--space-4) hidden w-full max-w-64 self-start justify-self-end lg:col-start-2 lg:row-start-1 lg:block"
    >
      <p id="on-this-page" className="mb-(--space-2) font-semibold text-small">
        {label}
      </p>
      <ul>
        {headings.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={() => jumpTo(id)}
              aria-current={current === id ? "location" : undefined}
              className={cn(
                "relative block py-(--space-2) pl-(--space-4) text-small transition-colors duration-(--duration-base) before:absolute before:top-[0.7rem] before:left-0.5 before:h-4 before:w-1.5 before:origin-bottom before:-skew-x-[19deg] before:bg-accent-mark before:transition-transform before:duration-(--duration-base) hover:text-text-primary",
                current === id
                  ? "text-text-primary before:scale-y-100"
                  : "text-text-secondary before:scale-y-0",
              )}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
