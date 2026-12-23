import { cn } from "cn";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { TextLink } from "@/components/ui/text-link";
import type { Content, Project, Ui } from "@/lib/content";

export function Work({ projects, ui }: Pick<Content, "projects" | "ui">) {
  return (
    <Section id="work" heading={ui.work.heading}>
      <div className="grid gap-(--space-5)">
        {projects.map((project) => (
          <ProjectEntry key={project.slug} project={project} labels={ui.work} />
        ))}
      </div>
    </Section>
  );
}

function ProjectEntry({ project, labels }: { project: Project; labels: Ui["work"] }) {
  const { slug, name, summary, change, role, tools, links, hasCaseStudy } = project;
  const destinations = [
    { label: labels.demo, href: links.demo },
    { label: labels.code, href: links.code },
    { label: labels.caseStudy, href: hasCaseStudy ? `/work/${slug}` : undefined },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <article
      data-columns
      className="grid grid-cols-1 gap-x-(--space-8) gap-y-(--space-5) rounded-tr-media bg-surface-raised px-(--space-4) py-(--space-5) md:p-(--space-6) lg:grid-cols-[7fr_5fr]"
    >
      <div className="grid min-w-0 content-start gap-(--space-3)">
        <h3 className="text-h2">{name}</h3>
        <p className="max-w-(--size-measure)">{summary}</p>
        <div className="flex flex-wrap gap-x-(--space-5)">
          {destinations.map(({ label, href }) => (
            <TextLink key={href} asChild>
              <Link href={href}>
                {label}
                <span className="sr-only">, {name}</span>
              </Link>
            </TextLink>
          ))}
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-(--space-4)">
        {change && <ChangeBars {...change} />}
        <p className="text-text-secondary">
          {role}
          <br />
          {tools.join(", ")}
        </p>
      </div>
    </article>
  );
}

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
