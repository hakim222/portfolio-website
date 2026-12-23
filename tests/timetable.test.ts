import { describe, expect, test } from "bun:test";
import {
  countPlan,
  isMerged,
  planDay,
  removeTeacher,
  seededRandom,
  TEACHERS,
} from "@/components/demos/timetable-schedule";

describe("timetable demo", () => {
  test.each([4, 5, 6, 7, 8])("fills every slot fairly with %i teachers", (count) => {
    for (let run = 0; run < 50; run++) {
      const plan = planDay(TEACHERS.slice(0, count));
      expect(countPlan(plan)).toEqual({ empty: 0, merged: 2 * (8 - count) });
      for (const side of [0, 1] as const) {
        const taught = plan.flatMap((row) => (isMerged(row[side]) ? [row[side][0]] : row[side]));
        expect(new Set(taught).size).toBe(taught.length);
      }
    }
  });

  test("the first plan gives everyone a different class after recess", () => {
    for (const [before, after] of planDay(TEACHERS, seededRandom(7))) {
      expect(before.some((name) => after.includes(name))).toBe(false);
    }
  });

  test("leaves gaps when there are fewer teachers than classes", () => {
    expect(countPlan(planDay(TEACHERS.slice(0, 3))).empty).toBeGreaterThan(0);
  });

  test("removing a teacher empties only their slots", () => {
    const plan = removeTeacher(planDay(TEACHERS), "Mei");
    expect(plan.flat(2)).not.toContain("Mei");
    expect(countPlan(plan).empty).toBe(2);
  });
});
