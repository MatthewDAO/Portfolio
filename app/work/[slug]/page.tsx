import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryCard } from "@/components/EntryCard";
import { entriesForVenture, getVenture, getVentures } from "@/lib/content";
import { PlaceholderBadge } from "@/components/TypeTag";

export const dynamicParams = false;

export function generateStaticParams() {
  return getVentures().map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const v = getVenture((await params).slug);
  return v ? { title: v.title, description: v.tagline } : {};
}

export default async function VenturePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const v = getVenture(slug);
  if (!v) notFound();
  const { default: Body } = await import(`@/content/work/${slug}.mdx`);
  const entries = entriesForVenture(slug);

  return (
    <article className="flex flex-col gap-10 pt-6">
      <header className="rise flex flex-col gap-4">
        <p className="m-0 flex flex-wrap gap-3 font-mono text-sm text-muted">
          <span>{v.role}</span><span>since {v.started}</span><span>{v.status}</span>
          {v.placeholder && <PlaceholderBadge />}
        </p>
        <h1 className="m-0 text-5xl font-bold tracking-tight">{v.title}</h1>
        <p className="m-0 max-w-2xl text-lg text-body">{v.tagline}</p>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {v.tools.map((t) => (
            <li key={t} className="rounded-full border border-ink px-3 py-1 font-mono text-xs">{t}</li>
          ))}
        </ul>
      </header>
      <div className="max-w-[68ch]"><Body /></div>
      {entries.length > 0 && (
        <section aria-labelledby="related" className="flex flex-col gap-5">
          <h2 id="related" className="m-0 text-2xl font-bold">From the log</h2>
          {entries.map((e, i) => <EntryCard key={e.slug} entry={e} index={i} />)}
        </section>
      )}
    </article>
  );
}
