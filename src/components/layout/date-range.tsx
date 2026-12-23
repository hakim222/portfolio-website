import { formatDate, presentLabel, rangeSeparator } from "@/lib/dates";
import type { Lang } from "@/lib/i18n";

type DateRangeProps = { start: string; end?: string; lang: Lang };

export function DateRange({ start, end, lang }: DateRangeProps) {
  return (
    <>
      <time dateTime={start}>{formatDate(start, lang)}</time>
      {rangeSeparator[lang]}
      {end ? <time dateTime={end}>{formatDate(end, lang)}</time> : presentLabel[lang]}
    </>
  );
}
