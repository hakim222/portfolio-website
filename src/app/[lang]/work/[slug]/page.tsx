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
import { defaultLang, fill, type Lang } from "@/lib/i18n";
import { pageMetadata, pagePath } from "@/lib/seo";

type CaseStudyProps = { params: Promise<{ lang: Lang; slug: string }> };

export function generateStaticParams() {
  return getCaseStudies(defaultLang).map(({ slug }) => ({ slug }));
}

async function findProject(params: CaseStudyProps["params"]) {
  const { lang, slug } = await params;
  const project = getCaseStudies(lang).find((candidate) => candidate.slug === slug);
  if (!project) notFound();
  return { lang, project, path: `/work/${slug}` };
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { lang, project, path } = await findProject(params);
  return pageMetadata({ lang, path, title: project.name, description: project.summary });
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { lang, project, path } = await findProject(params);
  const { site, ui } = getContent(lang);

  return (
    <>
      <div className="gutter">
        <div className="content">
          <SiteHeader lang={lang} labels={ui.nav} path={path} current="work" />
          <main id="main" className="pt-(--space-7) pb-(--space-8)">
            <article>
              <p className="text-text-secondary">{project.name}</p>
              <h1 className="mb-(--space-6) text-h1">{project.headline}</h1>
              <Facts project={project} labels={ui.work} lang={lang} />
              <CaseStudyBody slug={project.slug} lang={lang} />
            </article>
            <TextLink asChild className="mt-(--space-7)">
              <Link href={`${pagePath(lang)}#work`}>{ui.work.allWork}</Link>
            </TextLink>
          </main>
        </div>
      </div>
      <SiteFooter site={site} heading={ui.contact.heading} />
    </>
  );
}

type FactsProps = { project: Project; labels: Ui["work"]; lang: Lang };

function Facts({ project, labels, lang }: FactsProps) {
  const { name, role, team, tools, links, start, end } = project;
  return (
    <dl className="mb-(--space-7) grid gap-(--space-5) bg-surface-raised p-(--space-5) md:grid-cols-2 lg:grid-cols-4">
      <Fact term={labels.role}>{role}</Fact>
      <Fact term={labels.dates}>
        <DateRange start={start} end={end} lang={lang} />
      </Fact>
      <Fact term={labels.team}>{team}</Fact>
      <Fact term={labels.tools}>{tools.join(", ")}</Fact>
      {(links.code || links.live) && (
        <Fact term={labels.links}>
          <span className="flex flex-wrap gap-x-(--space-5)">
            {links.code && <TextLink href={links.code}>{fill(labels.code, { name })}</TextLink>}
            {links.live && <TextLink href={links.live}>{fill(labels.live, { name })}</TextLink>}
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
