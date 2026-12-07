import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLogEntries, getLogEntry, getVenture, site, skillById } from "@/lib/content";
import { PlaceholderBadge, TypeTag } from "@/components/TypeTag";
import { formatDot, siteUrl } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLogEntries().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/log/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = getLogEntry(slug);
  if (!found) return {};
  const { entry } = found;
  return {
    title: entry.title,
    description: entry.lesson,
    alternates: { canonical: `/log/${slug}` },
    openGraph: { type: "article", publishedTime: entry.date, url: `/log/${slug}` },
    robots: entry.placeholder ? { index: false } : undefined,
  };
}

export default async function EntryPage({ params }: PageProps<"/log/[slug]">) {
  const { slug } = await params;
  const found = getLogEntry(slug);
  if (!found) notFound();
  const { entry, newer, older } = found;
  const { default: Body } = await import(`@/content/log/${slug}.mdx`);
  const venture = entry.venture ? getVenture(entry.venture) : null;

  return (
    <article className="flex flex-col gap-10 pt-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: entry.title,
          description: entry.lesson,
          datePublished: entry.date,
          url: `${siteUrl()}/log/${entry.slug}`,
          image: `${siteUrl()}/log/${entry.slug}/opengraph-image`,
          author: { "@type": "Person", name: site.name, url: siteUrl() },
          keywords: [entry.type, ...entry.skills],
        }}
      />
      <header className="rise flex flex-col gap-4">
        <p className="m-0 flex flex-wrap gap-3 font-mono text-sm text-muted">
          <time dateTime={entry.date}>{formatDot(entry.date)}</time>
          <TypeTag type={entry.type} />
          {venture && <Link href={`/work/${venture.slug}`} className="text-link">#{venture.slug}</Link>}
          {entry.placeholder && <PlaceholderBadge />}
        </p>
        <h1 className="m-0 max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl">{entry.title}</h1>
      </header>

      <dl className="card card-shadow rise grid gap-0 sm:grid-cols-3" style={{ animationDelay: ".1s" }}>
        {[
          ["Tried", entry.summary.tried],
          ["Happened", entry.summary.happened],
          ["Next time", entry.summary.nextTime],
        ].map(([k, v], i) => (
          <div key={k} className={`flex flex-col gap-1.5 p-5 ${i > 0 ? "border-t-[1.5px] border-dashed border-dash sm:border-t-0 sm:border-l-[1.5px]" : ""}`}>
            <dt className="font-mono text-xs font-semibold text-muted uppercase">{k}</dt>
            <dd className="m-0 leading-snug">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_260px]">
        <div className="max-w-[68ch]">
          <p className="my-0 text-xl leading-snug font-semibold">
            <span className="hl">{entry.lesson}</span>
          </p>
          <Body />
        </div>
        <aside className="flex flex-col gap-6">
          {entry.skills.length > 0 && (
            <section aria-labelledby="skills-title" className="flex flex-col gap-3">
              <h2 id="skills-title" className="m-0 font-mono text-xs font-semibold text-muted uppercase">Skills used</h2>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {entry.skills.map((id) => (
                  <li key={id}>
                    <Link href={`/skills#${id}`} className="inline-block rounded-full border border-ink px-3 py-1 font-mono text-xs hover:border-link">
                      {skillById(id)?.name ?? id}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {venture && (
            <Link href={`/work/${venture.slug}`} className="card lift block p-5">
              <span className="font-mono text-xs text-muted">Part of</span>
              <span className="block text-lg font-bold">{venture.title}</span>
              <span className="block text-sm text-body">{venture.tagline}</span>
            </Link>
          )}
        </aside>
      </div>

      <nav aria-label="More entries" className="flex flex-wrap justify-between gap-4 border-t-[1.5px] border-ink pt-6 font-mono text-sm">
        {older ? <Link href={`/log/${older.slug}`} className="text-link">← {older.title}</Link> : <span />}
        {newer ? <Link href={`/log/${newer.slug}`} className="text-link">{newer.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
