import { type Lang, type Localized, localize } from "@/lib/i18n";
import { loadContent } from "./load";

export { readCaseStudy } from "./load";

type LoadedContent = ReturnType<typeof loadContent>;

export type Content = Localized<LoadedContent>;
export type Ui = Content["ui"];
export type Project = Content["projects"][number];

/** All content in one language. Drafts are included only while developing. */
export function getContent(lang: Lang): Content {
  const content = loadContent();
  const showDrafts = process.env.NODE_ENV === "development";
  return localize(
    {
      ...content,
      projects: content.projects.filter(({ status }) => showDrafts || status === "published"),
    },
    lang,
  );
}

export function getCaseStudies(lang: Lang): Project[] {
  return getContent(lang).projects.filter((project) => project.hasCaseStudy);
}
