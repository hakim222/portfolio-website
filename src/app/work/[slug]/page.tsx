import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DateRange } from "@/components/layout/date-range";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CaseStudyBody } from "@/components/mdx/case-study-body";
import { TextLink } from "@/components/ui/text-link";
import { getCaseStudies, getContent, type Project, type Ui } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type CaseStudyProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

async function findProject(params: CaseStudyProps["params"]) {
  const { slug } = await params;
  const project = getCaseStudies().find((candidate) => candidate.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const project = await findProject(params);
  return pageMetadata({
    path: `/work/${project.slug}`,
    title: project.name,
    description: project.summary,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const project = await findProject(params);
  const { site, ui } = getContent();

  return (
    <>
      <SiteHeader labels={ui.nav} current="work" />
      <div className="gutter">
        <div className="content">
          <main id="main" className="pt-(--space-7) pb-(--space-8)">
            <article>
              <p className="text-text-secondary">{project.name}</p>
              <h1 className="mb-(--space-6) text-h1">{project.headline ?? project.name}</h1>
              <Facts project={project} labels={ui.work} />
              <CaseStudyBody slug={project.slug} />
            </article>
            <TextLink asChild className="mt-(--space-7)">
              <Link href="/#work">{ui.work.allWork}</Link>
            </TextLink>
          </main>
        </div>
      </div>
      <SiteFooter site={site} heading={ui.contact.heading} />
    </>
  );
}

type FactsProps = { project: Project; labels: Ui["work"] };

function Facts({ project, labels }: FactsProps) {
  const { role, team, tools, links, start, end } = project;
  return (
    <dl className="mb-(--space-7) grid gap-(--space-5) bg-surface-raised p-(--space-5) md:grid-cols-2 lg:grid-cols-4">
      <Fact term={labels.role}>{role}</Fact>
      <Fact term={labels.dates}>
        <DateRange start={start} end={end} />
      </Fact>
      {team && <Fact term={labels.team}>{team}</Fact>}
      <Fact term={labels.tools}>{tools.join(", ")}</Fact>
      {(links.demo || links.code) && (
        <Fact term={labels.links}>
          <span className="flex flex-wrap gap-x-(--space-5)">
            {links.demo && <TextLink href={links.demo}>{labels.demo}</TextLink>}
            {links.code && <TextLink href={links.code}>{labels.code}</TextLink>}
          </span>
        </Fact>
      )}
    </dl>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-small text-text-secondary">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
