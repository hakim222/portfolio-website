import { DateRange } from "@/components/layout/date-range";
import { Section } from "@/components/layout/section";
import { Picture } from "@/components/ui/picture";
import type { Content } from "@/lib/content";

export function Experience({
  experience,
  education,
  ui,
}: Pick<Content, "experience" | "education" | "ui">) {
  return (
    <Section id="experience" heading={ui.experience.heading}>
      <div className="grid gap-(--space-8) lg:grid-cols-[7fr_4fr]">
        <ol>
          {experience.map(({ company, role, summary, ...dates }) => (
            <li
              key={`${company}-${dates.start}`}
              data-reveal="rail"
              className="relative border-line-quiet border-l-2 pb-(--space-7) pl-(--space-6) last:border-transparent last:pb-0"
            >
              <svg
                viewBox="0 0 23.5 36"
                aria-hidden="true"
                className="reveal-mark absolute top-0 -left-[11px] h-7 bg-surface-ground fill-accent-mark"
              >
                <path d="M2.5 0L23.5 0L11 36L0 36Z" />
              </svg>
              <h3 className="text-h3">{company}</h3>
              <p className="mt-(--space-1) font-medium">{role}</p>
              <p className="text-text-secondary">
                <DateRange {...dates} />
              </p>
              {summary && <p className="mt-(--space-3) max-w-(--size-measure)">{summary}</p>}
            </li>
          ))}
        </ol>
        <div>
          <h3 className="mb-(--space-5) text-h2">{ui.experience.education}</h3>
          <ol className="grid gap-(--space-6) md:grid-cols-2 lg:grid-cols-1">
            {education.map(({ school, course, summary, photo, ...dates }) => (
              <li key={school} data-reveal>
                {photo && (
                  <div className="mb-(--space-4) overflow-clip rounded-tr-media">
                    <Picture
                      folder="photos"
                      {...photo}
                      sizes="(width >= 47.5rem) 30vw, 90vw"
                      className="reveal-image aspect-[4/5] w-full object-cover"
                    />
                  </div>
                )}
                <h4 className="font-semibold text-h3 leading-(--font-leading-heading)">{school}</h4>
                <p className="mt-(--space-1)">{course}</p>
                <p className="text-text-secondary">
                  <DateRange {...dates} />
                </p>
                {summary && <p className="mt-(--space-2)">{summary}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
