import { evaluate } from "@mdx-js/mdx";
import rehypeShiki from "@shikijs/rehype";
import type { Element, Nodes, Root } from "hast";
import Link from "next/link";
import type { ComponentProps } from "react";
import * as runtime from "react/jsx-runtime";
import { createCssVariablesTheme } from "shiki";
import { ExternalLink } from "@/components/ui/external-link";
import { getContent, readMdx } from "@/lib/content";
import { BarChart } from "./bar-chart";
import { Highlight, Platforms, Points, Ratio, Stages } from "./blocks";
import { Checklist } from "./checklist";
import { Compare, Version } from "./compare";
import { Figure, type FigureProps } from "./figure";
import { MarkedFigure, type MarkedFigureProps } from "./marked-figure";
import { NameCheck } from "./name-check";
import { type Heading, OnThisPage } from "./on-this-page";

const highlighting = { theme: createCssVariablesTheme(), langs: ["js", "sql"] };

function textOf(node: Nodes): string {
  if (node.type === "text") return node.value;
  return "children" in node ? node.children.map(textOf).join("") : "";
}

function toId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

function linkHeadings(headings: Heading[]) {
  return (tree: Root) => {
    const isHeading = (node: Nodes): node is Element =>
      node.type === "element" && node.tagName === "h2";
    for (const node of tree.children.filter(isHeading)) {
      const title = textOf(node);
      const id = toId(title);
      node.properties.id = id;
      headings.push({ id, title });
    }
  };
}

function ArticleLink({ href = "", ...props }: ComponentProps<"a">) {
  const className = "text-accent-link underline";
  if (href.startsWith("/")) return <Link href={href} className={className} {...props} />;
  const { hint } = getContent().ui.newTab;
  return <ExternalLink href={href} hint={hint} className={className} {...props} />;
}

export async function MdxBody({ folder, file }: { folder: string; file: string }) {
  const headings: Heading[] = [];
  const { default: Body } = await evaluate(readMdx(folder, file), {
    ...runtime,
    rehypePlugins: [
      [linkHeadings, headings],
      [rehypeShiki, highlighting],
    ],
  });

  return (
    <div className="lg:grid lg:grid-cols-[var(--size-measure)_1fr] lg:gap-(--space-7)">
      <OnThisPage label={getContent().ui.nav.onThisPage} headings={headings} />
      <div className="min-w-0 max-w-(--size-measure)">
        <Body
          components={{
            h2: (props) => (
              <h2
                className="scroll-mt-(--space-5) mt-(--space-8) mb-(--space-4) text-h2"
                {...props}
              />
            ),
            h3: (props) => <h3 className="mt-(--space-6) mb-(--space-2) text-h3" {...props} />,
            p: (props) => <p className="my-(--space-4)" {...props} />,
            ul: (props) => <ul className="my-(--space-4) list-disc pl-(--space-5)" {...props} />,
            ol: (props) => (
              <ol
                className="my-(--space-4) grid list-decimal gap-(--space-3) pl-(--space-5)"
                {...props}
              />
            ),
            pre: ({ className, ...props }) => (
              <pre
                className={`${className} my-(--space-5) whitespace-pre-wrap rounded-control p-(--space-5) text-small [&>code]:bg-transparent [&>code]:p-0`}
                {...props}
              />
            ),
            code: (props) => (
              <code
                className="break-words rounded-control bg-surface-overlay px-(--space-1) font-mono text-[0.9em]"
                {...props}
              />
            ),
            a: ArticleLink,
            Arabic: (props) => (
              <p
                lang="ar"
                dir="rtl"
                className="my-(--space-5) w-fit whitespace-nowrap text-accent-mark text-h1"
                {...props}
              />
            ),
            Figure: (props: FigureProps) => <Figure folder={folder} {...props} />,
            MarkedFigure: (props: MarkedFigureProps) => <MarkedFigure folder={folder} {...props} />,
            BarChart,
            Checklist,
            Compare,
            Highlight,
            NameCheck,
            Platforms,
            Points,
            Ratio,
            Stages,
            Version,
          }}
        />
      </div>
    </div>
  );
}
