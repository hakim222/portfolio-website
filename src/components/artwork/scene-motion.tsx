"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useDetails } from "@/components/details/details-provider";
import { prefersReducedMotion } from "@/lib/motion";

const RIDE_MS = 2600;

function ride(scene: HTMLElement) {
  const track = scene.querySelector<SVGPathElement>("#track");
  const rider = scene.querySelector<SVGGElement>("#rider");
  if (!track || !rider) return;

  const length = track.getTotalLength();
  const startTime = performance.now();
  let frame = 0;
  track.style.strokeDasharray = String(length);

  const step = (now: number) => {
    const progress = Math.min(1, Math.max(0, now - startTime) / RIDE_MS);
    const eased = 1 - (1 - progress) ** 2.4;
    const { x, y } = track.getPointAtLength(length * eased);
    rider.setAttribute("transform", `translate(${x} ${y}) scale(${0.4 + 0.6 * eased})`);
    track.style.strokeDashoffset = String(length * (1 - eased));
    if (progress < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}

/** Sends the rider down once, and again after a repair. Hills follow the scroll slightly. */
export function SceneMotion({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const { isPulled } = useDetails();

  useEffect(() => {
    if (!scene.current || isPulled || prefersReducedMotion()) return;
    return ride(scene.current);
  }, [isPulled]);

  useEffect(() => {
    const layers = scene.current?.querySelectorAll<SVGGElement>("[data-depth]") ?? [];
    const onScroll = () => {
      if (window.scrollY > window.innerHeight || prefersReducedMotion()) return;
      for (const layer of layers) {
        const shift = window.scrollY * Number(layer.dataset.depth);
        layer.setAttribute("transform", `translate(0 ${shift})`);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={scene} className="contents">
      {children}
    </div>
  );
}
