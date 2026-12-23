import { formatDate } from "@/lib/dates";

type DateRangeProps = { start: string; end?: string };

export function DateRange({ start, end }: DateRangeProps) {
  if (start === end) return <time dateTime={start}>{formatDate(start)}</time>;
  return (
    <>
      <time dateTime={start}>{formatDate(start)}</time> to{" "}
      {end ? <time dateTime={end}>{formatDate(end)}</time> : "present"}
    </>
  );
}
