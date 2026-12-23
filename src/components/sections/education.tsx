import { Section } from "@/components/layout/section";
import { Picture } from "@/components/ui/picture";
import { Timeline } from "@/components/ui/timeline";
import type { Content } from "@/lib/content";

export function Education({ education, ui }: Pick<Content, "education" | "ui">) {
  const photo = education.find((entry) => entry.photo)?.photo;

  return (
    <Section id="education" heading={ui.education.heading} className="pt-0 md:pt-0">
      <div className="grid items-center gap-(--space-7) md:grid-cols-[4fr_7fr]">
        {photo && (
          <div data-reveal className="overflow-clip rounded-tr-media">
            <Picture
              folder="photos"
              {...photo}
              sizes="(width >= 47.5rem) 33vw, 90vw"
              className="reveal-image aspect-[4/5] w-full object-cover"
            />
          </div>
        )}
        <Timeline
          items={education.map(({ school, course, logo, start, end, summary }) => ({
            title: school,
            subtitle: course,
            logo,
            start,
            end,
            summary,
          }))}
        />
      </div>
    </Section>
  );
}
