import { Section } from "@/components/layout/section";
import { ResumeButton } from "@/components/ui/resume-button";
import { Timeline } from "@/components/ui/timeline";
import type { Content } from "@/lib/content";

export function Experience({ site, experience, ui }: Pick<Content, "site" | "experience" | "ui">) {
  return (
    <Section id="experience" heading={ui.experience.heading}>
      <Timeline
        isWide
        items={experience.map(({ company, role, ...job }) => ({
          title: company,
          subtitle: role,
          ...job,
        }))}
      />
      <ResumeButton
        href={site.resume}
        label={ui.resume.download}
        className="mt-(--space-7) ml-(--space-6)"
      />
    </Section>
  );
}
