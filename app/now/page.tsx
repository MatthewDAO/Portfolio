import type { Metadata } from "next";
import Link from "next/link";
import { getVenture, now } from "@/lib/content";
import { monthLabel } from "@/lib/format";
import { PlaceholderBadge } from "@/components/TypeTag";

export const metadata: Metadata = {
  title: "Now",
  description: "What I'm focused on this month.",
  alternates: { canonical: "/now" },
  robots: now.placeholder ? { index: false } : undefined,
};

export default function NowPage() {
  return (
    <div className="flex max-w-3xl flex-col gap-10 pt-6">
      <header className="rise flex flex-col gap-3">
        <p className="m-0 flex gap-3 font-mono text-sm text-muted">
          <span>/now · {monthLabel(now.updated)}</span>
          {now.placeholder && <PlaceholderBadge />}
        </p>
        <h1 className="m-0 text-5xl font-bold tracking-tight">What I&apos;m focused on</h1>
        <p className="m-0 text-lg text-body">
          A snapshot of this month, updated as things change. Inspired by the <a href="https://nownownow.com/about" className="text-link underline underline-offset-4" target="_blank" rel="noopener noreferrer">now page</a> idea.
        </p>
      </header>

      <ol className="m-0 flex list-none flex-col gap-4 p-0">
        {now.focus.map((f, i) => {
          const v = f.venture ? getVenture(f.venture) : null;
          return (
            <li key={f.title} className="card card-shadow rise flex gap-5 p-6" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <span className="font-mono text-sm font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-1.5">
                <span className="text-xl font-semibold">{f.title}</span>
                {f.detail && <span className="text-body">{f.detail}</span>}
                {v && <Link href={`/work/${v.slug}`} className="font-mono text-xs text-link">#{v.slug}</Link>}
              </div>
            </li>
          );
        })}
      </ol>

      {now.learning.length > 0 && (
        <section aria-labelledby="learning" className="flex flex-col gap-3">
          <h2 id="learning" className="m-0 text-2xl font-bold">Learning</h2>
          <ul className="m-0 list-disc space-y-2 pl-6 text-body">{now.learning.map((l) => <li key={l}>{l}</li>)}</ul>
        </section>
      )}
      {now.notDoing.length > 0 && (
        <section aria-labelledby="not-doing" className="flex flex-col gap-3">
          <h2 id="not-doing" className="m-0 text-2xl font-bold">Not doing right now</h2>
          <ul className="m-0 list-disc space-y-2 pl-6 text-body">{now.notDoing.map((l) => <li key={l}>{l}</li>)}</ul>
        </section>
      )}
      <p className="m-0 font-mono text-xs text-muted">last updated {now.updated}</p>
    </div>
  );
}
