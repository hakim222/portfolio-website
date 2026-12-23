import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Picture } from "@/components/ui/picture";
import type { Content } from "@/lib/content";
import { formatDate } from "@/lib/dates";

export function Articles({ articles, ui }: Pick<Content, "articles" | "ui">) {
  if (articles.length === 0) return null;

  return (
    <Section
      id="articles"
      heading={ui.articles.heading}
      className="scroll-mt-(--space-7) pt-0 md:pt-0"
    >
      <ul className="grid gap-(--space-7)">
        {articles.map(({ slug, title, summary, date, image }) => (
          <li
            key={slug}
            data-reveal
            className="grid items-center gap-(--space-5) md:grid-cols-2 md:gap-(--space-7)"
          >
            <div className="overflow-clip rounded-tr-media">
              <Picture
                folder={`articles/${slug}`}
                {...image}
                sizes="(width >= 47.5rem) 45vw, 90vw"
                className="reveal-image h-auto w-full"
              />
            </div>
            <div className="grid justify-items-start gap-(--space-3)">
              <h3 className="text-h2">{title}</h3>
              <time dateTime={date} className="order-first font-semibold text-accent-mark">
                {formatDate(date)}
              </time>
              <p className="max-w-(--size-measure)">{summary}</p>
              <Button asChild variant="secondary" className="mt-(--space-2)">
                <Link href={`/articles/${slug}`}>
                  {ui.articles.read}
                  <span className="sr-only">: {title}</span>
                </Link>
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
