import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  logSchema,
  nowSchema,
  siteSchema,
  skillsSchema,
  timelineSchema,
  ventureSchema,
  type LogMeta,
  type VentureMeta,
} from "./schema";
import siteJson from "@/content/site.json";
import nowJson from "@/content/now.json";
import skillsJson from "@/content/skills.json";
import timelineJson from "@/content/timeline.json";

const CONTENT = path.join(process.cwd(), "content");
const showDrafts = process.env.NODE_ENV !== "production";

function readDir<T>(dir: string, parse: (data: unknown, file: string) => T) {
  const full = path.join(CONTENT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const { data } = matter(fs.readFileSync(path.join(full, file), "utf8"));
      return { slug, ...parse(data, `${dir}/${file}`) };
    });
}

function parseOrThrow<T>(schema: { safeParse: (d: unknown) => { success: true; data: T } | { success: false; error: { message: string } } }, data: unknown, where: string): T {
  const r = schema.safeParse(data);
  if (!r.success) throw new Error(`Invalid frontmatter in content/${where}: ${r.error.message}`);
  return r.data;
}

export type LogEntry = LogMeta & { slug: string };
export type Venture = VentureMeta & { slug: string };

export function getLogEntries(): LogEntry[] {
  return readDir("log", (d, f) => parseOrThrow(logSchema, d, f))
    .filter((e) => showDrafts || !e.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function getLogEntry(slug: string) {
  const all = getLogEntries();
  const i = all.findIndex((e) => e.slug === slug);
  if (i === -1) return null;
  // List is newest first: "newer" is the previous index.
  return { entry: all[i], newer: all[i - 1] ?? null, older: all[i + 1] ?? null };
}

export function getVentures(): Venture[] {
  return readDir("work", (d, f) => parseOrThrow(ventureSchema, d, f)).sort((a, b) => a.order - b.order);
}

export function getVenture(slug: string) {
  return getVentures().find((v) => v.slug === slug) ?? null;
}

export function entriesForVenture(slug: string) {
  return getLogEntries().filter((e) => e.venture === slug);
}

export const site = siteSchema.parse(siteJson);
export const now = nowSchema.parse(nowJson);
export const skills = skillsSchema.parse(skillsJson);
export const timeline = timelineSchema.parse(timelineJson);

export function skillById(id: string) {
  return skills.find((s) => s.id === id) ?? null;
}

/** Fails the build if content points at things that don't exist. */
export function validateLinks() {
  const logSlugs = new Set(getLogEntries().map((e) => e.slug));
  const workSlugs = new Set(getVentures().map((v) => v.slug));
  const skillIds = new Set(skills.map((s) => s.id));
  const problems: string[] = [];
  for (const e of getLogEntries()) {
    if (e.venture && !workSlugs.has(e.venture)) problems.push(`log/${e.slug}: unknown venture "${e.venture}"`);
    for (const s of e.skills) if (!skillIds.has(s)) problems.push(`log/${e.slug}: unknown skill "${s}"`);
  }
  for (const s of skills)
    for (const ev of s.evidence)
      if (!(ev.kind === "log" ? logSlugs : workSlugs).has(ev.slug))
        problems.push(`skills.json ${s.id}: evidence ${ev.kind}/${ev.slug} not found`);
  if (problems.length) throw new Error("Content link check failed:\n" + problems.join("\n"));
}
