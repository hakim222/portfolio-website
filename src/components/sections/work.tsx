import { cn } from "cn";
import { Section } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { FilterGrid } from "@/components/ui/filter-grid";
import { Picture } from "@/components/ui/picture";
import { ProjectLinks } from "@/components/ui/project-links";
import { TechList } from "@/components/ui/tech-list";
import type { Content, Project, Ui } from "@/lib/content";

export function Work({ projects, ui }: Pick<Content, "projects" | "ui">) {
  return (
    <Section id="work" heading={ui.work.heading}>
      <FilterGrid
        label={ui.work.filter}
        options={ui.work.categories}
        items={projects.map((project) => ({
          id: project.slug,
          category: project.category,
          content: <ProjectEntry project={project} labels={ui.work} />,
        }))}
      />
    </Section>
  );
}

function ProjectEntry({ project, labels }: { project: Project; labels: Ui["work"] }) {
  const { slug, name, summary, image, role, tools, featured } = project;

  return (
    <article
      data-reveal
      className={cn(
        "flex min-w-0 flex-col overflow-clip rounded-tr-media bg-surface-raised",
        featured && "md:col-span-2 lg:grid lg:grid-cols-[7fr_5fr]",
      )}
    >
      <div className={cn("overflow-clip", featured && "lg:order-last")}>
        <Picture
          folder={`projects/${slug}`}
          {...image}
          sizes={featured ? "(width >= 62.5rem) 45rem, 90vw" : "(width >= 47.5rem) 45vw, 90vw"}
          className={cn(
            "reveal-image aspect-[15/8] w-full object-cover object-left-top",
            featured && "lg:aspect-auto lg:h-[30rem]",
          )}
        />
      </div>
      <div
        className={cn(
          "flex min-w-0 grow flex-col gap-(--space-4) p-(--space-5) md:p-(--space-6)",
          featured && "lg:justify-center",
        )}
      >
        <div className="grid gap-(--space-3)">
          {role && <Badge>{role}</Badge>}
          <h3 className={featured ? "text-h1" : "text-h2"}>{name}</h3>
        </div>
        <p className="max-w-(--size-measure)">{summary}</p>
        <TechList items={tools} />
        <div className={cn("pt-(--space-2)", !featured && "mt-auto")}>
          <ProjectLinks project={project} labels={labels} showCaseStudy />
        </div>
      </div>
    </article>
  );
}
