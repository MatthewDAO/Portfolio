import type { Metadata } from "next";
import Link from "next/link";
import { LogFilters } from "@/components/LogFilters";
import { getLogEntries, getVentures } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/log" },
  title: "Log",
  description: "Dated wins, lessons, launches and failures, written as they happen.",
};

export default function LogPage() {
  const entries = getLogEntries();
  const used = new Set(entries.map((e) => e.venture));
  const ventures = getVentures().filter((v) => used.has(v.slug)).map(({ slug, title }) => ({ slug, title }));

  return (
    <div className="flex flex-col gap-10 pt-6">
      <header className="rise flex flex-col gap-4">
        <h1 className="m-0 text-5xl font-bold tracking-tight">Log</h1>
        <p className="m-0 max-w-2xl text-lg text-body">
          Dated wins, lessons, launches and failures, written as they happen. Follow along with{" "}
          <Link href="/log/rss.xml" className="text-link underline underline-offset-4">RSS</Link>.
        </p>
      </header>
      <LogFilters entries={entries} ventures={ventures} />
    </div>
  );
}
