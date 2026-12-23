"use client";

import { type ReactNode, useEffect, useRef } from "react";

const TAP_MS = 160;

/** Presses the drawn keys when the visitor types or taps. */
export function KeyboardMotion({ children }: { children: ReactNode }) {
  const keyboard = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = keyboard.current;
    if (!root) return;

    const events = new AbortController();
    const { signal } = events;
    const press = (key: Element | null, isDown: boolean) => key?.classList.toggle("hit", isDown);
    const byCode = (code: string) => root.querySelector(`[data-code="${CSS.escape(code)}"]`);

    window.addEventListener("keydown", (event) => press(byCode(event.code), true), { signal });
    window.addEventListener("keyup", (event) => press(byCode(event.code), false), { signal });
    window.addEventListener(
      "blur",
      () => {
        for (const key of root.querySelectorAll(".hit")) press(key, false);
      },
      { signal },
    );
    root.addEventListener(
      "pointerdown",
      (event) => {
        const key = (event.target as Element).closest(".key");
        press(key, true);
        setTimeout(() => press(key, false), TAP_MS);
      },
      { signal },
    );
    return () => events.abort();
  }, []);

  return (
    <div
      ref={keyboard}
      className="[&_.key>path:last-child]:transition-transform [&_.key>path:last-child]:duration-(--duration-quick) [&_.key]:cursor-pointer [&_.hit>path:last-child]:translate-y-[7px] [&_.hit>path:last-child]:fill-action-background-hover"
    >
      {children}
    </div>
  );
}
