import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MdxBody } from "@/components/mdx/mdx-body";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { getContent } from "@/lib/content";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

type ArticleProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getContent().articles.map(({ slug }) => ({ slug }));
}

async function findArticle(params: ArticleProps["params"]) {
  const { slug } = await params;
  const article = getContent().articles.find((candidate) => candidate.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug, title, summary } = await findArticle(params);
  return pageMetadata({ path: `/articles/${slug}`, title, description: summary });
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug, title, summary, date } = await findArticle(params);
  const { site, ui } = getContent();

  return (
    <>
      <SiteHeader labels={ui.nav} current="articles" />
      <div className="gutter">
        <div className="content">
          <main id="main" className="pt-(--space-7) pb-(--space-8)">
            <article>
              <Breadcrumb
                label={ui.nav.breadcrumb}
                parent={{ label: ui.articles.heading, href: "/#articles" }}
                current={title}
              />
              <h1 className="text-h1">{title}</h1>
              <p className="mt-(--space-4) max-w-(--size-measure) text-lead">{summary}</p>
              <time dateTime={date} className="mt-(--space-3) block text-text-secondary">
                {formatDate(date)}
              </time>
              <MdxBody folder={`articles/${slug}`} file="article.mdx" />
            </article>
            <Button asChild variant="secondary" className="mt-(--space-7)">
              <Link href="/#articles">{ui.articles.all}</Link>
            </Button>
          </main>
        </div>
      </div>
      <SiteFooter site={site} ui={ui} />
    </>
  );
}
