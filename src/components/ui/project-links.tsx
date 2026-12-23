import Link from "next/link";
import type { Project, Ui } from "@/lib/content";
import { SOCIAL_ICONS } from "@/lib/icons";
import { Button } from "./button";
import { ExternalLink } from "./external-link";
import { Icon } from "./icon";

type ProjectLinksProps = { project: Project; ui: Ui; showCaseStudy?: boolean };

export function ProjectLinks({ project, ui, showCaseStudy = false }: ProjectLinksProps) {
  const { slug, name, links, hasCaseStudy } = project;
  const labels = ui.work;
  const context = <span className="sr-only">, {name}</span>;

  return (
    <div className="flex flex-wrap gap-(--space-3)">
      {links.demo && (
        <Button asChild>
          <ExternalLink href={links.demo} hint={ui.newTab.hint}>
            {labels.demo}
            {context}
          </ExternalLink>
        </Button>
      )}
      {links.code && (
        <Button asChild variant="secondary">
          <ExternalLink href={links.code} hint={ui.newTab.hint}>
            <Icon icon={SOCIAL_ICONS.GitHub} className="size-5" />
            {labels.code}
            {context}
          </ExternalLink>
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
