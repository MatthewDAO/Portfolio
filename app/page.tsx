import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = { alternates: { canonical: "/" } };
import { EntryCard } from "@/components/EntryCard";
import { getLogEntries, getVentures, now, site } from "@/lib/content";
import { monthLabel, siteUrl } from "@/lib/format";

export default function Home() {
  const entries = getLogEntries().slice(0, 3);
  const ventures = getVentures();
  const counts = (slug: string) => getLogEntries().filter((e) => e.venture === slug).length;

  return (
    <div className="flex flex-col gap-18 pt-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          url: siteUrl(),
          description: site.description,
          address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "AU" },
          alumniOf: { "@type": "CollegeOrUniversity", name: "UNSW Sydney" },
          sameAs: site.socials.map((s) => s.href),
        }}
      />
      <section className="grid items-end gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="rise flex flex-col gap-5">
          <p className="m-0 font-mono text-sm text-muted">Sydney · building since 2023</p>
          <h1 className="m-0 text-4xl leading-[1.04] font-bold tracking-[-0.025em] sm:text-6xl">
            Notes from building <span className="hl">an agency, a brand</span> and the systems behind them.
          </h1>
          <p className="m-0 max-w-[580px] text-lg leading-relaxed text-body">
            I&apos;m Matthew. Every week I write down what worked, what broke and what I would do differently. This site is that notebook, kept in public.
          </p>
          <div className="flex flex-wrap gap-3 font-mono text-[15px]">
            <Link href="/log" className="rounded bg-ink px-5 py-3.5 text-inv transition-transform hover:-translate-y-0.5">
              Read the log
            </Link>
            <Link href="/work/nexus-media" className="rounded border-[1.5px] border-ink px-5 py-3 text-ink transition-transform hover:-translate-y-0.5">
              Hire Nexus Media
            </Link>
          </div>
        </div>
        <aside aria-labelledby="now-title" className="card card-shadow lift rise flex flex-col gap-3.5 p-6" style={{ animationDelay: ".15s" }}>
          <h2 id="now-title" className="m-0 font-mono text-sm font-semibold">
            <Link href="/now">/now · {monthLabel(now.updated)}</Link>
          </h2>
          <ul className="m-0 flex list-disc flex-col gap-2.5 pl-5 leading-snug">
            {now.focus.map((f) => (
              <li key={f.title}>{f.title}</li>
            ))}
          </ul>
          <p className="m-0 font-mono text-xs text-muted">last updated {now.updated}</p>
        </aside>
      </section>

      <section aria-labelledby="log-title" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="log-title" className="m-0 text-3xl font-bold tracking-tight">
            Learning log
          </h2>
          <Link href="/log" className="font-mono text-sm text-link">
            all entries →
          </Link>
        </div>
        {entries.map((e, i) => (
          <EntryCard key={e.slug} entry={e} index={i} />
        ))}
      </section>

      <section aria-labelledby="work-title" className="flex flex-col gap-5">
        <h2 id="work-title" className="m-0 text-3xl font-bold tracking-tight">
          Projects in progress
        </h2>
        <div className="flex flex-col border-t-[1.5px] border-ink">
          {ventures.map((v) => (
            <Link
              key={v.slug}
              href={`/work/${v.slug}`}
              className="group grid gap-2 border-b-[1.5px] border-ink px-3 py-5 text-ink transition-colors hover:bg-card sm:grid-cols-[220px_minmax(0,1fr)_140px] sm:items-baseline sm:gap-6"
            >
              <span className="text-xl font-bold">{v.title}</span>
              <span className="leading-normal text-body">{v.tagline}</span>
              <span className="font-mono text-xs text-link">
                {counts(v.slug)} {counts(v.slug) === 1 ? "entry" : "entries"}{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1.5" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
