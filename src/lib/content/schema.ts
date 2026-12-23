import { z } from "zod";
import { SOCIALS } from "../icons";

const text = z.string().trim().min(1);

const date = z.coerce
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Use YYYY-MM or YYYY, for example 2023-04");

const period = { start: date, end: date.optional() };

function endsAfterStart({ start, end }: { start?: string; end?: string }) {
  return !end || !start || end >= start;
}
const periodError = { path: ["end"], message: "The end is before the start" };

const image = z.strictObject({ src: text, alt: text });

const textGroup = <Key extends string>(...keys: Key[]) =>
  z.strictObject(Object.fromEntries(keys.map((key) => [key, text])) as Record<Key, typeof text>);

export const siteSchema = z.strictObject({
  url: z.url().refine((url) => !url.endsWith("/"), "Leave out the slash at the end"),
  name: text,
  email: z.email(),
  links: z.array(z.strictObject({ label: z.enum(SOCIALS), url: z.url() })),
  seo: textGroup("title", "description", "shareImageAlt"),
  resume: z.string().regex(/^\/[\w-]+\.pdf$/, "Use a PDF in public/, for example /resume.pdf"),
  hero: z.strictObject({ introduction: text, portrait: image }),
  about: z.strictObject({
    paragraphs: z.array(text).min(1),
    photos: z.array(image.extend({ caption: text })),
  }),
});

export const experienceSchema = z.array(
  z
    .strictObject({
      company: text,
      logo: text.optional(),
      role: text,
      ...period,
      summary: text.optional(),
    })
    .refine(endsAfterStart, periodError),
);

export const educationSchema = z.array(
  z
    .strictObject({
      school: text,
      logo: text.optional(),
      course: text,
      ...period,
      summary: text.optional(),
      photo: image.optional(),
    })
    .refine(endsAfterStart, periodError),
);

const skill = z.union([text, z.strictObject({ name: text, flag: z.enum(["my", "gb", "jp"]) })]);

export const skillsSchema = z.array(z.strictObject({ title: text, items: z.array(skill).min(1) }));

const CATEGORIES = ["web", "hardware", "game"] as const;

export const projectSchema = z
  .strictObject({
    status: z.enum(["published", "draft"]),
    order: z.number(),
    category: z.enum(CATEGORIES),
    featured: z.boolean().default(false),
    name: text,
    headline: text.optional(),
    summary: text,
    image,
    role: text.optional(),
    team: text.optional(),
    start: date.optional(),
    end: date.optional(),
    tools: z.array(text).min(1),
    links: z.strictObject({ demo: z.url().optional(), code: z.url().optional() }).default({}),
  })
  .refine(endsAfterStart, periodError);

export const articleSchema = z.strictObject({
  status: z.enum(["published", "draft"]),
  title: text,
  summary: text,
  date,
  image,
});

export const uiSchema = z.strictObject({
  nav: textGroup(
    "main",
    "breadcrumb",
    "onThisPage",
    "skip",
    "home",
    "work",
    "experience",
    "articles",
    "about",
  ),
  newTab: textGroup("hint"),
  resume: textGroup("download"),
  hero: textGroup("seeWork", "contact"),
  work: z.strictObject({
    ...textGroup(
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
      "filter",
    ).shape,
    categories: textGroup("all", ...CATEGORIES),
  }),
  experience: textGroup("heading"),
  education: textGroup("heading"),
  skills: textGroup("heading"),
  articles: textGroup("heading", "read", "all"),
  about: textGroup("heading", "openPhoto", "closePhoto", "previousPhoto", "nextPhoto"),
  footer: textGroup("email", "copyright"),
  notFound: textGroup("heading", "link"),
});
