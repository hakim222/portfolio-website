import { cn } from "cn";
import Link from "next/link";
import { ProjectDemo } from "@/components/demos/project-demo";
import { Section } from "@/components/layout/section";
import { TextLink } from "@/components/ui/text-link";
import type { Content, Project, Ui } from "@/lib/content";
import { fill, type Lang } from "@/lib/i18n";
import { pagePath } from "@/lib/seo";

type WorkProps = Pick<Content, "projects" | "ui"> & { lang: Lang };

export function Work({ projects, ui, lang }: WorkProps) {
  return (
    <Section id="work" heading={ui.work.heading}>
      <div className="grid gap-(--space-7)">
        {projects.map((project, index) => (
          <ProjectEntry
            key={project.slug}
            project={project}
            ui={ui}
            lang={lang}
            isFlipped={index % 2 === 1}
          />
        ))}
      </div>
    </Section>
  );
}

type ProjectEntryProps = { project: Project; ui: Ui; lang: Lang; isFlipped: boolean };

function ProjectEntry({ project, ui, lang, isFlipped }: ProjectEntryProps) {
  const { slug, name, summary, change, role, tools, demo, links } = project;
  const padding = "px-(--space-4) py-(--space-5) md:p-(--space-7)";

  return (
    <article
      data-columns
      className={cn(
        "grid grid-cols-1 overflow-clip rounded-tr-media bg-surface-raised",
        demo && (isFlipped ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"),
      )}
    >
      <div
        className={cn("grid min-w-0 content-start justify-items-start gap-(--space-4)", padding)}
      >
        <h3 className="text-h2">{name}</h3>
        <p>{summary}</p>
        {change && <ChangeBars {...change} />}
        <p className="text-text-secondary">
          {role}
          <br />
          {tools.join(", ")}
        </p>
        {project.hasCaseStudy ? (
          <TextLink asChild>
            <Link href={pagePath(lang, `/work/${slug}`)}>
              {fill(ui.work.readMore, { name: project.nameInText ?? name })}
            </Link>
          </TextLink>
        ) : (
          links.code && <TextLink href={links.code}>{fill(ui.work.code, { name })}</TextLink>
        )}
      </div>
      {demo && (
        <div
          className={cn(
            "grid min-w-0 content-center bg-surface-overlay",
            padding,
            isFlipped && "lg:-order-1",
          )}
        >
          <ProjectDemo demo={demo} ui={ui} />
        </div>
      )}
    </article>
  );
}

/** An hour and five minutes, drawn to scale. */
function ChangeBars({ before, after }: NonNullable<Project["change"]>) {
  const bar = "flex min-h-10 items-center px-(--space-3) whitespace-nowrap";
  return (
    <div className="grid w-full gap-(--space-1) font-medium">
      <span className={cn(bar, "bg-surface-field text-text-on-field")}>{before}</span>
      <span className="flex">
        <span className="w-1/12 bg-accent-mark" />
        <span className={bar}>{after}</span>
      </span>
    </div>
  );
}
