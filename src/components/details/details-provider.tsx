"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { useStrippedMarks } from "./use-stripped-marks";

/** The details a page loses when its mark is pulled out, in order. */
export const DETAILS = ["marks", "type", "space", "contrast", "measure", "shape"] as const;
export type Detail = (typeof DETAILS)[number];

const LOSS_INTERVAL_MS = 170;

type DetailsState = {
  isPulled: boolean;
  missing: ReadonlySet<Detail>;
  pull: () => void;
  repair: (detail: Detail) => void;
  restore: () => void;
};

const DetailsContext = createContext<DetailsState | null>(null);

export function useDetails() {
  const details = useContext(DetailsContext);
  if (!details) throw new Error("useDetails needs a DetailsProvider above it");
  return details;
}

type DetailsProviderProps = {
  children: ReactNode;
  /** Stays outside the broken area, so it is always readable. */
  repairBar: ReactNode;
};

export function DetailsProvider({ children, repairBar }: DetailsProviderProps) {
  const page = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [isPulled, setIsPulled] = useState(false);
  const [missing, setMissing] = useState<ReadonlySet<Detail>>(new Set());

  const stopTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => stopTimers, [stopTimers]);

  const pull = useCallback(() => {
    setIsPulled(true);
    const interval = prefersReducedMotion() ? 0 : LOSS_INTERVAL_MS;
    timers.current = DETAILS.map((detail, index) =>
      setTimeout(() => setMissing((current) => new Set(current).add(detail)), index * interval),
    );
  }, []);

  const restore = useCallback(() => {
    stopTimers();
    setMissing(new Set());
    setIsPulled(false);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [stopTimers]);

  const repair = useCallback(
    (detail: Detail) => {
      const remaining = new Set(missing);
      remaining.delete(detail);
      if (remaining.size === 0) restore();
      else setMissing(remaining);
    },
    [missing, restore],
  );

  useStrippedMarks(page, missing.has("marks"));

  const state = useMemo(
    () => ({ isPulled, missing, pull, repair, restore }),
    [isPulled, missing, pull, repair, restore],
  );

  return (
    <DetailsContext value={state}>
      <div ref={page} className={[...missing].map((detail) => `no-${detail}`).join(" ")}>
        {children}
      </div>
      {isPulled && repairBar}
    </DetailsContext>
  );
}
