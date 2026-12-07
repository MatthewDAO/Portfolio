import type { MetadataRoute } from "next";
import { getLogEntries, getVentures, now } from "@/lib/content";
import { siteUrl } from "@/lib/format";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = ["", "/log", "/work", ...(now.placeholder ? [] : ["/now"]), "/skills", "/about", "/contact"].map((p) => ({ url: `${base}${p}` }));
  const log = getLogEntries()
    .filter((e) => !e.placeholder)
    .map((e) => ({ url: `${base}/log/${e.slug}`, lastModified: e.date }));
  const work = getVentures()
    .filter((v) => !v.placeholder)
    .map((v) => ({ url: `${base}/work/${v.slug}` }));
  return [...pages, ...log, ...work];
}
