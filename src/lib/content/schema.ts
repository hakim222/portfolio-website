import { z } from "zod";

const text = z.string().trim().min(1);

const date = z.coerce
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Use YYYY-MM or YYYY, for example 2023-04");

const period = { start: date, end: date.optional() };

function endsAfterStart({ start, end }: { start: string; end?: string }) {
  return !end || end >= start;
}
const periodError = { path: ["end"], message: "The end is before the start" };

const textGroup = <Key extends string>(...keys: Key[]) =>
  z.strictObject(Object.fromEntries(keys.map((key) => [key, text])) as Record<Key, typeof text>);

export const siteSchema = z.strictObject({
  url: z.url().refine((url) => !url.endsWith("/"), "Leave out the slash at the end"),
  name: text,
  email: z.email(),
  links: z.array(z.strictObject({ label: text, url: z.url() })),
  seo: textGroup("title", "description", "shareImageAlt"),
  hero: textGroup("introduction", "hint"),
  about: z.strictObject({ paragraphs: z.array(text).min(1) }),
  contact: textGroup("text"),
});

export const experienceSchema = z.array(
  z
    .strictObject({
      company: text,
      role: text,
      ...period,
      summary: text.optional(),
      timeSaved: z.number().int().min(1).max(99).optional(),
    })
    .refine(endsAfterStart, periodError),
);

export const educationSchema = z.array(
  z
    .strictObject({ school: text, course: text, ...period, summary: text.optional() })
    .refine(endsAfterStart, periodError),
);

export const skillsSchema = z.array(z.strictObject({ title: text, items: text }));

export const projectSchema = z
  .strictObject({
    status: z.enum(["published", "draft"]),
    order: z.number(),
    name: text,
    headline: text.optional(),
    summary: text,
    change: z.strictObject({ before: text, after: text }).optional(),
    role: text,
    team: text.optional(),
    ...period,
    tools: z.array(text).min(1),
    links: z.strictObject({ demo: z.url().optional(), code: z.url().optional() }).default({}),
  })
  .refine(endsAfterStart, periodError);

export const uiSchema = z.strictObject({
  nav: textGroup("main", "skip", "home", "work", "experience", "about", "contact"),
  hero: textGroup("seeWork", "contact"),
  work: textGroup(
    "heading",
    "demo",
    "code",
    "caseStudy",
    "allWork",
    "role",
    "dates",
    "team",
    "tools",
    "links",
  ),
  experience: textGroup("heading", "education", "skills", "timeBefore", "timeAfter"),
  about: textGroup("heading", "keyboard"),
  contact: textGroup("heading"),
  notFound: textGroup("heading", "link"),
  details: z.strictObject({
    ...textGroup("pull", "region", "missingOne", "missing", "restore").shape,
    names: textGroup("marks", "type", "space", "contrast", "measure", "shape"),
  }),
});
