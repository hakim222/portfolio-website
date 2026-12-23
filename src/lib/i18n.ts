export const languages = ["en", "ja"] as const;
export type Lang = (typeof languages)[number];

export const defaultLang: Lang = "en";

export function isLang(value: string): value is Lang {
  return (languages as readonly string[]).includes(value);
}

export const otherLang = (lang: Lang): Lang => (lang === "en" ? "ja" : "en");

/** Names of the languages, each written in its own language. */
export const languageNames: Record<Lang, string> = { en: "English", ja: "日本語" };

export type Translated = Record<Lang, string>;

/** The same shape as T, with every translated text reduced to one string. */
export type Localized<T> = T extends Translated
  ? string
  : T extends (infer Item)[]
    ? Localized<Item>[]
    : T extends object
      ? { [Key in keyof T]: Localized<T[Key]> }
      : T;

function isTranslated(value: object): value is Translated {
  return "en" in value && "ja" in value;
}

export function localize<T>(value: T, lang: Lang): Localized<T> {
  function pick(node: unknown): unknown {
    if (Array.isArray(node)) return node.map(pick);
    if (node === null || typeof node !== "object") return node;
    if (isTranslated(node)) return node[lang];
    return Object.fromEntries(Object.entries(node).map(([key, item]) => [key, pick(item)]));
  }
  return pick(value) as Localized<T>;
}

/** Fills `{placeholders}` in a text from the content files. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
