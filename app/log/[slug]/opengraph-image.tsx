import { getLogEntries, getLogEntry } from "@/lib/content";
import { formatDot } from "@/lib/format";
import { notebookImage, ogSize } from "@/lib/og";

export const alt = "Log entry";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getLogEntries().map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const found = getLogEntry((await params).slug);
  const e = found?.entry;
  return notebookImage({
    kicker: e ? `log · ${formatDot(e.date)} · ${e.type}${e.venture ? ` · #${e.venture}` : ""}` : "log",
    title: e?.title ?? "Log",
  });
}
