import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD");
const isoMonth = z.string().regex(/^\d{4}-\d{2}$/, "Use YYYY-MM");

export const entryTypes = ["win", "lesson", "failure", "launch"] as const;
export type EntryType = (typeof entryTypes)[number];

/** Frontmatter for content/log/*.mdx */
export const logSchema = z.object({
  title: z.string().min(1),
  date: isoDate,
  type: z.enum(entryTypes),
  venture: z.string().optional(), // slug of a file in content/work
  summary: z.object({
    tried: z.string(),
    happened: z.string(),
    nextTime: z.string(),
  }),
  lesson: z.string(),
  skills: z.array(z.string()).default([]), // ids from content/skills.json
  placeholder: z.boolean().default(false), // sample content, swap for a real entry
  draft: z.boolean().default(false), // hidden in production
});
export type LogMeta = z.infer<typeof logSchema>;

/** Frontmatter for content/work/*.mdx */
export const ventureSchema = z.object({
  title: z.string().min(1),
  tagline: z.string(),
  status: z.enum(["active", "paused", "done"]),
  role: z.string(),
  started: isoMonth,
  tools: z.array(z.string()).default([]),
  order: z.number().default(99),
  featured: z.boolean().default(false), // gets the Founder polish treatment
  placeholder: z.boolean().default(false),
});
export type VentureMeta = z.infer<typeof ventureSchema>;

export const nowSchema = z.object({
  updated: isoDate,
  placeholder: z.boolean().default(false),
  focus: z.array(z.object({ title: z.string(), detail: z.string().optional(), venture: z.string().optional() })),
  learning: z.array(z.string()).default([]),
  notDoing: z.array(z.string()).default([]),
});

export const skillsSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    group: z.enum(["Marketing", "Build", "Automation", "Business"]),
    // Every skill must point at proof: a log entry or a venture page.
    evidence: z.array(z.object({ kind: z.enum(["log", "work"]), slug: z.string() })).default([]),
  }),
);

export const timelineSchema = z.array(
  z.object({
    when: z.string(), // free text such as "2023" or "Mar 2025"
    title: z.string(),
    detail: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
);

export const siteSchema = z.object({
  name: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string().url(),
  location: z.string(),
  socials: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
});
