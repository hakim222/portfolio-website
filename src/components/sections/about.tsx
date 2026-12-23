import { InlineSvg } from "@/components/artwork/inline-svg";
import { KeyboardMotion } from "@/components/artwork/keyboard-motion";
import { Section } from "@/components/layout/section";
import type { Content } from "@/lib/content";

export function About({ site, ui }: Pick<Content, "site" | "ui">) {
  return (
    <Section id="about" heading={ui.about.heading} className="bg-surface-raised">
      <div data-columns className="grid items-center gap-(--space-8) md:grid-cols-2">
        <div className="grid gap-(--space-4)">
          {site.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div>
          <KeyboardMotion>
            <InlineSvg name="keyboard" className="mb-(--space-4) h-auto w-full" />
          </KeyboardMotion>
          <p className="text-text-secondary">{ui.about.keyboard}</p>
        </div>
      </div>
    </Section>
  );
}
