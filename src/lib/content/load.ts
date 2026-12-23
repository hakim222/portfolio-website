import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import {
  articleSchema,
  educationSchema,
  experienceSchema,
  projectSchema,
  siteSchema,
  skillsSchema,
  uiSchema,
} from "./schema";

const CONTENT = join(process.cwd(), "content");

export function parseContent<Schema extends z.ZodType>(
  schema: Schema,
  source: string,
  file: string,
): z.output<Schema> {
  const result = schema.safeParse(parse(source));
  if (!result.success) {
    throw new Error(`content/${file} needs fixing:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

function readYaml<Schema extends z.ZodType>(schema: Schema, file: string) {
  return parseContent(schema, readFileSync(join(CONTENT, file), "utf8"), file);
}

const subfolders = (folder: string) =>
  readdirSync(join(CONTENT, folder), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => name);

function loadProjects() {
  return subfolders("projects")
    .map((slug) => ({
      ...readYaml(projectSchema, `projects/${slug}/project.yaml`),
      slug,
      hasCaseStudy: existsSync(join(CONTENT, "projects", slug, "case-study.mdx")),
    }))
    .sort((a, b) => a.order - b.order);
}

function loadArticles() {
  return subfolders("articles")
    .map((slug) => ({ ...readYaml(articleSchema, `articles/${slug}/article.yaml`), slug }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function loadContent() {
  return {
    site: readYaml(siteSchema, "site.yaml"),
    ui: readYaml(uiSchema, "ui.yaml"),
    experience: readYaml(experienceSchema, "experience.yaml"),
    education: readYaml(educationSchema, "education.yaml"),
    skills: readYaml(skillsSchema, "skills.yaml"),
    projects: loadProjects(),
    articles: loadArticles(),
  };
}

export function readMdx(folder: string, file: string) {
  return readFileSync(join(CONTENT, folder, file), "utf8");
}
