import type { Metadata } from "next";
import Link from "next/link";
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
  if (!v) return {};
  return {
    title: v.title,
    description: v.tagline,
    alternates: { canonical: `/work/${v.slug}` },
    // Pages still holding sample copy stay out of search until filled in.
    robots: v.placeholder ? { index: false } : undefined,
  };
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
        {v.featured ? (
          // Founder polish: bigger display type and a clear call to action
          <>
            <h1 className="font-display m-0 text-5xl leading-[0.98] font-bold tracking-[-0.035em] sm:text-7xl">{v.title}</h1>
            <p className="m-0 max-w-2xl text-xl leading-relaxed text-body">{v.tagline}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact?topic=agency" className="rounded-full bg-link px-7 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5 dark:text-[#121315]">
                Work with {v.title}
              </Link>
              <Link href="/log" className="rounded-full border-[1.5px] border-ink px-7 py-3.5 font-semibold transition-transform hover:-translate-y-0.5">
                Read the log
              </Link>
            </div>
          </>
        ) : (
          <>
            <h1 className="m-0 text-5xl font-bold tracking-tight">{v.title}</h1>
            <p className="m-0 max-w-2xl text-lg text-body">{v.tagline}</p>
          </>
        )}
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
