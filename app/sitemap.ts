import type { MetadataRoute } from "next";
import { getLogEntries, getVentures } from "@/lib/content";
import { siteUrl } from "@/lib/format";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = ["", "/log", "/work", "/now", "/skills", "/about", "/contact"].map((p) => ({ url: `${base}${p}` }));
  const log = getLogEntries()
    .filter((e) => !e.placeholder)
    .map((e) => ({ url: `${base}/log/${e.slug}`, lastModified: e.date }));
  const work = getVentures().map((v) => ({ url: `${base}/work/${v.slug}` }));
  return [...pages, ...log, ...work];
}
