import { z } from "zod";

const text = z.string().trim().min(1);

/** Text written in both languages. Leaving one out is an error. */
const translated = z.strictObject({ en: text, ja: text });

const date = z.coerce
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Use YYYY-MM or YYYY, for example 2023-04");

const period = { start: date, end: date.optional() };

function endsAfterStart({ start, end }: { start: string; end?: string }) {
  return !end || end >= start;
}
const periodError = { path: ["end"], message: "The end is before the start" };

const translatedGroup = <Key extends string>(...keys: Key[]) =>
  z.strictObject(
    Object.fromEntries(keys.map((key) => [key, translated])) as Record<Key, typeof translated>,
  );

export const siteSchema = z.strictObject({
  url: z.url().refine((url) => !url.endsWith("/"), "Leave out the slash at the end"),
  name: text,
  email: z.email(),
  links: z.array(z.strictObject({ label: text, url: z.url() })),
  seo: translatedGroup("title", "description", "shareImageAlt"),
  hero: translatedGroup("introduction", "hint"),
  about: z.strictObject({ paragraphs: z.array(translated).min(1) }),
  contact: translatedGroup("text"),
});

export const experienceSchema = z.array(
  z
    .strictObject({
      company: text,
      role: translated,
      ...period,
      summary: translated.optional(),
      timeSaved: z.number().int().min(1).max(99).optional(),
    })
    .refine(endsAfterStart, periodError),
);

export const educationSchema = z.array(
  z
    .strictObject({
      school: translated,
      course: translated,
      ...period,
      summary: translated.optional(),
    })
    .refine(endsAfterStart, periodError),
);

export const skillsSchema = z.array(z.strictObject({ title: translated, items: translated }));

export const projectSchema = z
  .strictObject({
    status: z.enum(["published", "draft"]),
    order: z.number(),
    name: z.union([text, translated]),
    /** The name inside a sentence, when it differs from the heading. */
    nameInText: translated.optional(),
    headline: translated,
    summary: translated,
    change: z.strictObject({ before: translated, after: translated }).optional(),
    role: translated,
    team: translated,
    ...period,
    tools: z.array(text).min(1),
    demo: z.enum(["timetable", "contrast"]).optional(),
    links: z.strictObject({ code: z.url().optional(), live: z.url().optional() }).default({}),
  })
  .refine(endsAfterStart, periodError);

export const uiSchema = z.strictObject({
  nav: translatedGroup("main", "skip", "home", "work", "experience", "about", "contact"),
  hero: translatedGroup("seeWork", "contact"),
  work: translatedGroup(
    "heading",
    "readMore",
    "allWork",
    "code",
    "live",
    "role",
    "dates",
    "team",
    "tools",
    "links",
  ),
  experience: translatedGroup("heading", "education", "skills", "timeBefore", "timeAfter"),
  about: translatedGroup("heading", "keyboard"),
  contact: translatedGroup("heading"),
  notFound: translatedGroup("heading", "link"),
  details: z.strictObject({
    ...translatedGroup("pull", "region", "missingOne", "missing", "restore").shape,
    names: translatedGroup("marks", "type", "space", "contrast", "measure", "shape"),
  }),
  timetableDemo: translatedGroup(
    "teachers",
    "table",
    "fill",
    "empty",
    "hint",
    "shortStaffed",
    "gaps",
    "merged",
    "filled",
  ),
  contrastDemo: z.strictObject({
    ...translatedGroup("sample", "text", "surface", "passes", "fails", "hint").shape,
    colors: translatedGroup(
      "text-primary",
      "text-secondary",
      "accent-link",
      "line-control",
      "surface-ground",
      "surface-overlay",
      "surface-field",
    ),
  }),
});
