import { Section } from "@/components/layout/section";
import { TechList } from "@/components/ui/tech-list";
import type { Content } from "@/lib/content";

export function Skills({ skills, ui }: Pick<Content, "skills" | "ui">) {
  return (
    <Section id="skills" heading={ui.skills.heading} className="bg-surface-raised">
      <div className="grid gap-x-(--space-8) gap-y-(--space-7) md:grid-cols-2">
        {skills.map(({ title, items }) => (
          <div key={title}>
            <h3 className="mb-(--space-4) text-h3">{title}</h3>
            <TechList items={items} variant="chips" />
          </div>
        ))}
      </div>
    </Section>
  );
}
