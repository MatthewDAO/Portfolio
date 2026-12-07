"use client";

import { useMemo, useState } from "react";
import type { LogEntry } from "@/lib/content";
import { entryTypes, type EntryType } from "@/lib/schema";
import { EntryCard } from "./EntryCard";
import { monthLabel } from "@/lib/format";

type Props = { entries: LogEntry[]; ventures: { slug: string; title: string }[] };

const label: Record<EntryType, string> = { win: "wins", lesson: "lessons", failure: "failures", launch: "launches" };

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`min-h-9 cursor-pointer rounded-full border border-ink px-3.5 font-mono text-[13px] transition-colors hover:border-link ${on ? "bg-ink text-inv" : "bg-transparent text-ink"}`}
    >
      {children}
    </button>
  );
}

export function LogFilters({ entries, ventures }: Props) {
  const [type, setType] = useState<EntryType | "all">("all");
  const [venture, setVenture] = useState<string>("all");

  const shown = useMemo(
    () => entries.filter((e) => (type === "all" || e.type === type) && (venture === "all" || e.venture === venture)),
    [entries, type, venture],
  );
  const groups = useMemo(() => Map.groupBy(shown, (e) => e.date.slice(0, 7)), [shown]);
  const count = (t: EntryType) => entries.filter((e) => e.type === t).length;

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
          <Chip on={type === "all"} onClick={() => setType("all")}>all {entries.length}</Chip>
          {entryTypes.map((t) => (
            <Chip key={t} on={type === t} onClick={() => setType(t)}>
              {label[t]} {count(t)}
            </Chip>
          ))}
        </div>
        <div role="group" aria-label="Filter by project" className="flex flex-wrap gap-2">
          <Chip on={venture === "all"} onClick={() => setVenture("all")}>every project</Chip>
          {ventures.map((v) => (
            <Chip key={v.slug} on={venture === v.slug} onClick={() => setVenture(v.slug)}>
              #{v.slug}
            </Chip>
          ))}
        </div>
        <p aria-live="polite" className="m-0 font-mono text-xs text-muted">
          showing {shown.length} of {entries.length}
        </p>
      </div>

      {/* Keyed on the filter so the cards rise again when it changes */}
      <div key={`${type}-${venture}`} className="flex flex-col gap-10">
        {shown.length === 0 && <p className="m-0 text-body">Nothing here yet for that filter.</p>}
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
    </div>
  );
}
