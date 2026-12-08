import type { Metadata } from "next";
import Link from "next/link";
import { getLogEntries, getVenture, skills } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/skills" }, title: "Skills", description: "Every skill links to the work that proves it." };

const groups = ["Marketing", "Build", "Automation", "Business"] as const;

export default function SkillsPage() {
  const entries = getLogEntries();
  const title = (kind: "log" | "work", slug: string) =>
    kind === "log" ? entries.find((e) => e.slug === slug)?.title ?? slug : getVenture(slug)?.title ?? slug;

  return (
    <div className="flex flex-col gap-12 pt-6">
      <header className="rise flex flex-col gap-3">
        <h1 className="m-0 text-5xl font-bold tracking-tight">Skills</h1>
        <p className="m-0 max-w-2xl text-lg text-body">No self ratings. Every skill links to the work or the log entry that shows it.</p>
      </header>
      {groups.map((g) => {
        const list = skills.filter((s) => s.group === g);
        if (!list.length) return null;
        return (
          <section key={g} aria-labelledby={`g-${g}`} className="flex flex-col gap-4">
            <h2 id={`g-${g}`} className="m-0 font-mono text-sm font-semibold text-muted uppercase">{g}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {list.map((s) => {
                // Log entries that tag this skill count as evidence too.
                const tagged = entries.filter((e) => e.skills.includes(s.id) && !e.placeholder).map((e) => ({ kind: "log" as const, slug: e.slug }));
                const evidence = [...s.evidence, ...tagged.filter((t) => !s.evidence.some((x) => x.kind === t.kind && x.slug === t.slug))];
                return (
                  <article key={s.id} id={s.id} className="card flex scroll-mt-24 flex-col gap-3 p-5 target:shadow-[6px_6px_0_var(--hl)]">
                    <h3 className="m-0 text-lg font-semibold">{s.name}</h3>
                    <ul className="m-0 flex list-none flex-col gap-1.5 p-0 font-mono text-sm">
                      {evidence.map((ev) => (
                        <li key={`${ev.kind}/${ev.slug}`}>
                          <Link href={`/${ev.kind}/${ev.slug}`} className="text-link hover:underline">
                            {ev.kind === "log" ? "log" : "work"} → {title(ev.kind, ev.slug)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
