import Link from "next/link";
import type { Project, Ui } from "@/lib/content";
import { SOCIAL_ICONS } from "@/lib/icons";
import { Button } from "./button";
import { Icon } from "./icon";

type ProjectLinksProps = { project: Project; labels: Ui["work"]; showCaseStudy?: boolean };

export function ProjectLinks({ project, labels, showCaseStudy = false }: ProjectLinksProps) {
  const { slug, name, links, hasCaseStudy } = project;
  const context = <span className="sr-only">, {name}</span>;

  return (
    <div className="flex flex-wrap gap-(--space-3)">
      {links.demo && (
        <Button asChild>
          <a href={links.demo}>
            {labels.demo}
            {context}
          </a>
        </Button>
      )}
      {links.code && (
        <Button asChild variant="secondary">
          <a href={links.code}>
            <Icon icon={SOCIAL_ICONS.GitHub} className="size-5" />
            {labels.code}
            {context}
          </a>
        </Button>
      )}
      {showCaseStudy && hasCaseStudy && (
        <Button asChild variant="secondary">
          <Link href={`/work/${slug}`}>
            {labels.caseStudy}
            {context}
          </Link>
        </Button>
      )}
    </div>
  );
}
