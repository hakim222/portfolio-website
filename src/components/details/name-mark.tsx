"use client";

import { type PointerEvent, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { useDetails } from "./details-provider";

const DRAG_THRESHOLD = 5;
const PULL_DISTANCE = 40;

/** The apostrophe in the name. Drag it out, or press it. */
export function NameMark({ label }: { label: string }) {
  const { isPulled, pull } = useDetails();
  const mark = useRef<HTMLButtonElement>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const hasMoved = useRef(false);
  const isFalling = useRef(false);
  const wasPulled = useRef(false);

  useEffect(() => {
    if (!isPulled && wasPulled.current) mark.current?.focus({ preventScroll: true });
    if (!isPulled) isFalling.current = false;
    wasPulled.current = isPulled;
  }, [isPulled]);

  if (isPulled) return null;

  const moveTo = (translate: string) => {
    if (mark.current) mark.current.style.translate = translate;
  };

  const fall = (x = 0, y = 0) => {
    if (isFalling.current || !mark.current) return;
    isFalling.current = true;
    if (prefersReducedMotion()) return pull();
    mark.current.animate(
      [
        { translate: `${x}px ${y}px`, rotate: "0deg" },
        { translate: `${x + 30}px ${y + window.innerHeight}px`, rotate: "50deg" },
      ],
      { duration: 620, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" },
    ).onfinish = pull;
  };

  const dragOffset = (event: PointerEvent) => ({
    x: event.clientX - (dragStart.current?.x ?? event.clientX),
    y: event.clientY - (dragStart.current?.y ?? event.clientY),
  });

  return (
    <button
      ref={mark}
      type="button"
      aria-label={label}
      className="name-mark"
      onClick={() => {
        if (!hasMoved.current) fall();
        hasMoved.current = false;
      }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        dragStart.current = { x: event.clientX, y: event.clientY };
        hasMoved.current = false;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragStart.current) return;
        const { x, y } = dragOffset(event);
        if (Math.hypot(x, y) > DRAG_THRESHOLD) hasMoved.current = true;
        moveTo(`${x}px ${y}px`);
      }}
      onPointerUp={(event) => {
        if (!dragStart.current) return;
        const { x, y } = dragOffset(event);
        dragStart.current = null;
        if (hasMoved.current && Math.hypot(x, y) > PULL_DISTANCE) fall(x, y);
        else moveTo("");
      }}
      onPointerCancel={() => {
        dragStart.current = null;
        moveTo("");
      }}
    >
      <svg viewBox="0 0 23.5 36" aria-hidden="true">
        <path d="M2.5 0L23.5 0L11 36L0 36Z" />
      </svg>
    </button>
  );
}
