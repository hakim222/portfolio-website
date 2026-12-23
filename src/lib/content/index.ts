import { loadContent } from "./load";

export { readMdx } from "./load";

export type Content = ReturnType<typeof loadContent>;
export type Ui = Content["ui"];
export type Project = Content["projects"][number];
export type Article = Content["articles"][number];

export function getContent(): Content {
  const content = loadContent();
  const isVisible = ({ status }: { status: "published" | "draft" }) =>
    status === "published" || process.env.NODE_ENV === "development";
  return {
    ...content,
    projects: content.projects.filter(isVisible),
    articles: content.articles.filter(isVisible),
  };
}

export function getCaseStudies(): Project[] {
  return getContent().projects.filter((project) => project.hasCaseStudy);
}
