import { loadContent } from "./load";

export { readCaseStudy } from "./load";

export type Content = ReturnType<typeof loadContent>;
export type Ui = Content["ui"];
export type Project = Content["projects"][number];

export function getContent(): Content {
  const content = loadContent();
  const showDrafts = process.env.NODE_ENV === "development";
  return {
    ...content,
    projects: content.projects.filter(({ status }) => showDrafts || status === "published"),
  };
}

export function getCaseStudies(): Project[] {
  return getContent().projects.filter((project) => project.hasCaseStudy);
}
