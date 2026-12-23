import { describe, expect, test } from "bun:test";
import { getContent } from "@/lib/content";
import { loadContent, parseContent } from "@/lib/content/load";
import { experienceSchema } from "@/lib/content/schema";
import { languages } from "@/lib/i18n";

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe("content files", () => {
  test.each([...languages])("loads everything in %s", (lang) => {
    const content = getContent(lang);
    expect(content.projects.length).toBeGreaterThan(0);
    expect(content.projects.every(({ status }) => status === "published")).toBe(true);
  });

  test("translations use the same placeholders", () => {
    const check = (node: unknown) => {
      if (!node || typeof node !== "object") return;
      if ("en" in node && "ja" in node) {
        expect(placeholders(String(node.ja))).toEqual(placeholders(String(node.en)));
      } else Object.values(node).forEach(check);
    };
    check(loadContent().ui);
  });
});

describe("content errors", () => {
  const parse = (source: string) => parseContent(experienceSchema, source, "experience.yaml");

  test("a missing translation names the file and field", () => {
    expect(() => parse("- { company: A, role: { en: Engineer }, start: 2023-04 }")).toThrow(
      /experience\.yaml[\s\S]*role\.ja/,
    );
  });

  test.each(["2023-13", "April 2023"])("rejects the date %s", (date) => {
    expect(() => parse(`- { company: A, role: { en: B, ja: C }, start: ${date} }`)).toThrow(
      /YYYY-MM/,
    );
  });

  test("rejects an end before the start", () => {
    expect(() =>
      parse("- { company: A, role: { en: B, ja: C }, start: 2023-04, end: 2022-01 }"),
    ).toThrow(/before the start/);
  });
});
