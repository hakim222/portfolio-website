import type { Lang } from "@/lib/i18n";

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

/** Formats `2023-04` or `2023`. */
export function formatDate(date: string, lang: Lang) {
  const [year, month] = date.split("-");
  if (lang === "ja") return month ? `${year}年${Number(month)}月` : `${year}年`;
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

export const presentLabel: Record<Lang, string> = { en: "present", ja: "現在" };
export const rangeSeparator: Record<Lang, string> = { en: " to ", ja: "〜" };
