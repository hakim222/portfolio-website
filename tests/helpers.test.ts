import { expect, test } from "bun:test";
import { stripMarks } from "@/components/details/strip-marks";
import { contrastRatio } from "@/lib/contrast";
import { formatDate } from "@/lib/dates";
import { fill, localize } from "@/lib/i18n";

test("formats dates for each language", () => {
  expect(formatDate("2023-04", "en")).toBe("Apr 2023");
  expect(formatDate("2023-04", "ja")).toBe("2023年4月");
  expect(formatDate("2019", "ja")).toBe("2019年");
});

test("localizes nested text and leaves other values alone", () => {
  const value = { order: 1, items: [{ en: "Work", ja: "実績" }], name: "Jadual Blok" };
  expect(localize(value, "ja")).toEqual({ order: 1, items: ["実績"], name: "Jadual Blok" });
});

test("fills placeholders", () => {
  expect(fill("{count} left", { count: 3 })).toBe("3 left");
});

test("measures contrast", () => {
  expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21);
});

test("strips the marks that change meaning", () => {
  expect(stripMarks("Hakim 'Azizan.")).toBe("Hakim Azizan");
  expect(stripMarks("アジザン")).toBe("アシサン");
});
