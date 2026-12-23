"use client";

import { type ReactNode, useEffect, useState } from "react";

const MIN_MS = 500;
const MAX_MS = 5000;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function imageReady(image: HTMLImageElement) {
  if (image.complete) return Promise.resolve();
  return new Promise((resolve) => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", resolve, { once: true });
  });
}

export function Loader({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const isDone = progress === 1;

  useEffect(() => {
    let isActive = true;
    const images = [...document.images].filter(({ loading }) => loading === "eager");
    const steps = [wait(MIN_MS), document.fonts.ready, ...images.map(imageReady)];
    let finished = 0;

    const report = (value: number) => {
      if (isActive) setProgress((current) => Math.max(current, value));
    };
    for (const step of steps) {
      step.then(() => {
        finished += 1;
        report(finished / steps.length);
      });
    }
    wait(MAX_MS).then(() => report(1));
    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="loader" data-done={isDone || undefined} aria-hidden="true">
      <div className="grid justify-items-center gap-(--space-6)">
        {children}
        <div className="h-1 w-48 overflow-clip bg-surface-overlay">
          <div
            className="loader-bar h-full origin-left bg-accent-mark"
            style={{ scale: `${Math.max(progress, 0.08)} 1` }}
          />
        </div>
      </div>
    </div>
  );
}
