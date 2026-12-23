"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import type { Ui } from "@/lib/content";
import { fill } from "@/lib/i18n";
import { DETAILS, type Detail, useDetails } from "./details-provider";

export function RepairBar({ labels }: { labels: Ui["details"] }) {
  const { missing, repair, restore } = useDetails();
  const restoreButton = useRef<HTMLButtonElement>(null);
  const chips = useRef<Partial<Record<Detail, HTMLButtonElement | null>>>({});

  useEffect(() => {
    restoreButton.current?.focus({ preventScroll: true });
    // Leaves room under the page, so the bar never covers its end.
    document.body.classList.add("is-repairing");
    return () => document.body.classList.remove("is-repairing");
  }, []);

  const repairAndMoveOn = (detail: Detail) => {
    const next = DETAILS.find((other) => other !== detail && missing.has(other));
    if (next) chips.current[next]?.focus();
    repair(detail);
  };

  return (
    <section aria-label={labels.region} className="repair-bar gutter">
      <div className="content flex flex-wrap items-center justify-between gap-x-(--space-5) gap-y-(--space-3)">
        <p role="status">
          {missing.size === 1 ? labels.missingOne : fill(labels.missing, { count: missing.size })}
        </p>
        <div className="flex flex-wrap gap-(--space-2)">
          {DETAILS.map((detail) => (
            <Button
              key={detail}
              ref={(element) => {
                chips.current[detail] = element;
              }}
              variant="toggle"
              className="font-normal disabled:border-transparent disabled:text-feedback-success"
              disabled={!missing.has(detail)}
              onClick={() => repairAndMoveOn(detail)}
            >
              {labels.names[detail]}
            </Button>
          ))}
        </div>
        <Button ref={restoreButton} onClick={restore}>
          {labels.restore}
        </Button>
      </div>
    </section>
  );
}
