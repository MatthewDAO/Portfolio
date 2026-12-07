import type { Metadata } from "next";
import { EntryCard } from "@/components/EntryCard";
import { getLogEntries } from "@/lib/content";
import { monthLabel } from "@/lib/format";

export const metadata: Metadata = {
  title: "Log",
  description: "Dated wins, lessons, launches and failures, written as they happen.",
};

// Phase 1: grouped list. Phase 2 adds animated type and project filters.
export default function LogPage() {
  const entries = getLogEntries();
  const groups = Map.groupBy(entries, (e) => e.date.slice(0, 7));
  const tally = (t: string) => entries.filter((e) => e.type === t).length;

  return (
    <div className="flex flex-col gap-12 pt-6">
      <header className="rise flex flex-col gap-4">
        <h1 className="m-0 text-5xl font-bold tracking-tight">Log</h1>
        <p className="m-0 max-w-2xl text-lg text-body">Dated wins, lessons, launches and failures, written as they happen.</p>
        <p className="m-0 font-mono text-sm text-muted">
          {tally("win")} wins · {tally("lesson")} lessons · {tally("failure")} failures · {tally("launch")} launches
        </p>
      </header>
      {[...groups].map(([month, items]) => (
        <section key={month} aria-labelledby={`m-${month}`} className="flex flex-col gap-5">
          <h2 id={`m-${month}`} className="m-0 font-mono text-sm font-semibold text-muted uppercase">
            {monthLabel(`${month}-01`)}
          </h2>
          {items.map((e, i) => (
            <EntryCard key={e.slug} entry={e} index={i} />
          ))}
        </section>
      ))}
    </div>
  );
}
