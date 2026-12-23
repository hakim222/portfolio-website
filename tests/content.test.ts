import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { getContent, readMdx } from "@/lib/content";
import { parseContent } from "@/lib/content/load";
import { experienceSchema } from "@/lib/content/schema";

describe("content files", () => {
  test("load, without drafts", () => {
    const { projects } = getContent();
    expect(projects.length).toBeGreaterThan(0);
    expect(projects.every(({ status }) => status === "published")).toBe(true);
  });

  test("the resume file exists", () => {
    expect(existsSync(`public${getContent().site.resume}`)).toBe(true);
  });

  test("every article has text", () => {
    for (const { slug } of getContent().articles) {
      expect(readMdx(`articles/${slug}`, "article.mdx").trim()).not.toBe("");
    }
  });

  test("every project leads somewhere", () => {
    for (const { links, hasCaseStudy } of getContent().projects) {
      expect(Boolean(links.demo || links.code || hasCaseStudy)).toBe(true);
    }
  });
});

describe("content errors", () => {
  const parse = (source: string) => parseContent(experienceSchema, source, "experience.yaml");

  test("a missing text names the file and field", () => {
    expect(() => parse("- { company: A, start: 2023-04 }")).toThrow(/experience\.yaml[\s\S]*role/);
  });

  test.each(["2023-13", "April 2023"])("rejects the date %s", (date) => {
    expect(() => parse(`- { company: A, role: B, start: ${date} }`)).toThrow(/YYYY-MM/);
  });

  test("rejects an end before the start", () => {
    expect(() => parse("- { company: A, role: B, start: 2023-04, end: 2022-01 }")).toThrow(
      /before the start/,
    );
  });
});
