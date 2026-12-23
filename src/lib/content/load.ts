import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import {
  educationSchema,
  experienceSchema,
  projectSchema,
  siteSchema,
  skillsSchema,
  uiSchema,
} from "./schema";

const CONTENT = join(process.cwd(), "content");
const PROJECTS = join(CONTENT, "projects");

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

const caseStudyPath = (slug: string) => join(PROJECTS, slug, "case-study.mdx");

function loadProjects() {
  return readdirSync(PROJECTS, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: slug }) => ({
      ...readYaml(projectSchema, `projects/${slug}/project.yaml`),
      slug,
      hasCaseStudy: existsSync(caseStudyPath(slug)),
    }))
    .sort((a, b) => a.order - b.order);
}

export function loadContent() {
  return {
    site: readYaml(siteSchema, "site.yaml"),
    ui: readYaml(uiSchema, "ui.yaml"),
    experience: readYaml(experienceSchema, "experience.yaml"),
    education: readYaml(educationSchema, "education.yaml"),
    skills: readYaml(skillsSchema, "skills.yaml"),
    projects: loadProjects(),
  };
}

export function readCaseStudy(slug: string) {
  return readFileSync(caseStudyPath(slug), "utf8");
}
