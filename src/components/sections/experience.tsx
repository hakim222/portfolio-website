import type { ReactNode } from "react";
import { DateRange } from "@/components/layout/date-range";
import { Section } from "@/components/layout/section";
import type { Content, Ui } from "@/lib/content";
import { fill, type Lang } from "@/lib/i18n";

type ExperienceProps = Pick<Content, "experience" | "education" | "skills" | "ui"> & {
  lang: Lang;
};

export function Experience({ experience, education, skills, ui, lang }: ExperienceProps) {
  return (
    <Section id="experience" heading={ui.experience.heading} className="pt-0 md:pt-0">
      <ol className="grid gap-(--space-7)">
        {experience.map(({ company, role, summary, timeSaved, ...dates }) => (
          <HistoryItem
            key={`${company}-${dates.start}`}
            dates={<DateRange {...dates} lang={lang} />}
            title={lang === "ja" ? `${role}、${company}` : `${role}, ${company}`}
            summary={summary}
          >
            {timeSaved && <TimeSaved percent={timeSaved} labels={ui.experience} />}
          </HistoryItem>
        ))}
      </ol>

      <h3 className="mt-(--space-9) mb-(--space-6) text-h2">{ui.experience.education}</h3>
      <ol className="grid gap-(--space-7)">
        {education.map(({ school, course, summary, ...dates }) => (
          <HistoryItem
            key={school}
            dates={<DateRange {...dates} lang={lang} />}
            title={school}
            subtitle={course}
            summary={summary}
          />
        ))}
      </ol>

      <h3 className="mt-(--space-9) mb-(--space-6) text-h2">{ui.experience.skills}</h3>
      <dl data-columns className="grid grid-cols-2 gap-(--space-6) lg:grid-cols-4">
        {skills.map(({ title, items }) => (
          <div key={title}>
            <dt className="mb-(--space-2) font-semibold text-h3 leading-(--font-leading-heading)">
              {title}
            </dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

type HistoryItemProps = {
  dates: ReactNode;
  title: string;
  subtitle?: string;
  summary?: string;
  children?: ReactNode;
};

function HistoryItem({ dates, title, subtitle, summary, children }: HistoryItemProps) {
  return (
    <li
      data-columns
      className="grid gap-x-(--space-6) gap-y-(--space-2) md:grid-cols-[3fr_6fr_3fr]"
    >
      <p className="text-text-secondary">{dates}</p>
      <div className="grid content-start gap-(--space-2)">
        <h4 className="font-semibold text-h3 leading-(--font-leading-heading)">{title}</h4>
        {subtitle && <p>{subtitle}</p>}
        {summary && <p className="max-w-(--size-measure)">{summary}</p>}
      </div>
      {children}
    </li>
  );
}

/** Before and after, drawn to scale. The summary says the same in words. */
function TimeSaved({ percent, labels }: { percent: number; labels: Ui["experience"] }) {
  return (
    <div
      aria-hidden="true"
      className="grid content-start gap-(--space-1) text-small text-text-secondary"
    >
      <span>{labels.timeBefore}</span>
      <span className="h-3 bg-picture-dusk" />
      <span>{fill(labels.timeAfter, { percent })}</span>
      <span className="h-3 bg-picture-glow" style={{ width: `${100 - percent}%` }} />
    </div>
  );
}
