import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { readCaseStudy } from "@/lib/content";
import { Figure, type FigureProps } from "./figure";

const measure = "max-w-(--size-measure)";

export async function CaseStudyBody({ slug }: { slug: string }) {
  const { default: Body } = await evaluate(readCaseStudy(slug), runtime);

  return (
    <Body
      components={{
        h2: (props) => (
          <h2 className={`${measure} mt-(--space-8) mb-(--space-4) text-h2`} {...props} />
        ),
        h3: (props) => (
          <h3 className={`${measure} mt-(--space-6) mb-(--space-2) text-h3`} {...props} />
        ),
        p: (props) => <p className={`${measure} my-(--space-4)`} {...props} />,
        ul: (props) => (
          <ul className={`${measure} my-(--space-4) list-disc pl-(--space-5)`} {...props} />
        ),
        a: (props) => <a className="text-accent-link underline" {...props} />,
        Figure: (props: FigureProps) => <Figure project={slug} {...props} />,
      }}
    />
  );
}
