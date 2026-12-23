import { expect, test } from "bun:test";
import { formatDate } from "@/lib/dates";
import { fill } from "@/lib/text";

test("formats dates", () => {
  expect(formatDate("2023-04")).toBe("Apr 2023");
  expect(formatDate("2019")).toBe("2019");
});

test("fills placeholders", () => {
  expect(fill("{count} left", { count: 3 })).toBe("3 left");
});
