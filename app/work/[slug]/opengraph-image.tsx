import { getVenture, getVentures } from "@/lib/content";
import { notebookImage, ogSize } from "@/lib/og";

export const alt = "Project page";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getVentures().map((v) => ({ slug: v.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const v = getVenture((await params).slug);
  return notebookImage({
    kicker: v ? `work · ${v.title} · ${v.role.toLowerCase()}` : "work",
    title: v?.tagline ?? "Work",
  });
}
