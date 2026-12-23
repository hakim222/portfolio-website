"use client";

import { type CSSProperties, Fragment, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Ui } from "@/lib/content";
import { fill } from "@/lib/i18n";
import styles from "./timetable-demo.module.css";
import {
  CLASSES,
  countPlan,
  type Half,
  isMerged,
  planDay,
  type Row,
  removeTeacher,
  seededRandom,
  TEACHERS,
} from "./timetable-schedule";

const TIMES = [
  ["7.30", "8.15"],
  ["9.30", "11.00"],
];
const COLORS = ["picture-glow", "picture-snow", "picture-snow-shade", "accent-mark"];

const teacherColor = (name: string) =>
  ({
    "--teacher": `var(--color-${COLORS[TEACHERS.indexOf(name) % COLORS.length]})`,
  }) as CSSProperties;

// The first plan is part of the static page, so it is the same every time.
const FIRST_PLAN = planDay(TEACHERS, seededRandom(7));

function describePlan(plan: Row[], present: number, labels: Ui["timetableDemo"]) {
  const { empty, merged } = countPlan(plan);
  if (empty > 0) {
    const template = present < CLASSES.length ? labels.shortStaffed : labels.gaps;
    return fill(template, { count: empty });
  }
  return merged > 0 ? fill(labels.merged, { count: merged }) : labels.filled;
}

/** A small version of Jadual Blok's scheduler. */
export function TimetableDemo({ labels }: { labels: Ui["timetableDemo"] }) {
  const [present, setPresent] = useState<ReadonlySet<string>>(new Set(TEACHERS));
  const [plan, setPlan] = useState(FIRST_PLAN);
  // Remounts the table so its cells drop in again.
  const [fillCount, setFillCount] = useState(0);

  const toggleTeacher = (name: string) => {
    const next = new Set(present);
    if (next.delete(name)) setPlan(removeTeacher(plan, name));
    else next.add(name);
    setPresent(next);
  };

  const fillTimetable = () => {
    setPlan(planDay([...present]));
    setFillCount(fillCount + 1);
  };

  return (
    <div>
      {/* biome-ignore lint/a11y/useSemanticElements: these are independent toggles, not form fields */}
      <div
        role="group"
        aria-label={labels.teachers}
        className="mb-(--space-4) flex flex-wrap gap-(--space-2)"
      >
        {TEACHERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={present.has(name)}
            onClick={() => toggleTeacher(name)}
            className={styles.teacher}
            style={teacherColor(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <table
        key={fillCount}
        aria-label={labels.table}
        className={`${styles.table} ${fillCount > 0 ? styles.filling : ""}`}
      >
        <thead>
          <tr>
            <td className={styles.corner} />
            {TIMES.map((side, index) => (
              <Fragment key={side[0]}>
                {index > 0 && <td className={styles.recess} />}
                {side.map((time) => (
                  <th key={time} scope="col">
                    {time}
                  </th>
                ))}
              </Fragment>
            ))}
          </tr>
        </thead>
        <tbody>
          {plan.map(([before, after], row) => (
            <tr key={CLASSES[row]}>
              <th scope="row">{CLASSES[row]}</th>
              <HalfCells half={before} order={row * 4} emptyLabel={labels.empty} />
              <td className={styles.recess} />
              <HalfCells half={after} order={row * 4 + 2} emptyLabel={labels.empty} />
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-(--space-4) flex flex-wrap items-center gap-x-(--space-5) gap-y-(--space-3)">
        <Button onClick={fillTimetable}>{labels.fill}</Button>
        <p role="status" className="flex-[1_1_14rem]">
          {describePlan(plan, present.size, labels)}
        </p>
      </div>
      <p className="mt-(--space-3) text-text-secondary">{labels.hint}</p>
    </div>
  );
}

type HalfCellsProps = { half: Half; order: number; emptyLabel: string };

function HalfCells({ half, order, emptyLabel }: HalfCellsProps) {
  const cells = isMerged(half) ? [half[0]] : half;
  return cells.map((name, index) => (
    <td
      // biome-ignore lint/suspicious/noArrayIndexKey: slots are fixed positions
      key={index}
      colSpan={cells.length === 1 ? 2 : undefined}
      className={name ? styles.taught : styles.empty}
      style={{ ...(name && teacherColor(name)), "--order": order + index } as CSSProperties}
    >
      {name ?? emptyLabel}
    </td>
  ));
}
