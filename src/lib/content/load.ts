import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { type Lang, languages } from "@/lib/i18n";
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

/** Checks raw YAML and names the file in the error, so mistakes are easy to find. */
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

function caseStudyPath(slug: string, lang: Lang) {
  return join(PROJECTS, slug, `${lang}.mdx`);
}

function hasCaseStudy(slug: string) {
  const written = languages.filter((lang) => existsSync(caseStudyPath(slug, lang)));
  if (written.length === 1) {
    throw new Error(`content/projects/${slug} has only ${written[0]}.mdx. Add the other language.`);
  }
  return written.length === languages.length;
}

function loadProjects() {
  return readdirSync(PROJECTS, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: slug }) => ({
      ...readYaml(projectSchema, `projects/${slug}/project.yaml`),
      slug,
      hasCaseStudy: hasCaseStudy(slug),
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

export function readCaseStudy(slug: string, lang: Lang) {
  return readFileSync(caseStudyPath(slug, lang), "utf8");
}
