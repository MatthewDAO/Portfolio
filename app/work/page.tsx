import type { Metadata } from "next";
import Link from "next/link";
import { getVentures } from "@/lib/content";
import { PlaceholderBadge } from "@/components/TypeTag";

export const metadata: Metadata = { alternates: { canonical: "/work" }, title: "Work", description: "What I'm building and what each project has taught me." };

export default function WorkPage() {
  return (
    <div className="flex flex-col gap-10 pt-6">
      <h1 className="rise m-0 text-5xl font-bold tracking-tight">Work</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {getVentures().map((v, i) => (
          <Link key={v.slug} href={`/work/${v.slug}`} className="card lift rise flex flex-col gap-2 p-6" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
            <span className="font-mono text-xs text-muted">{v.role} · {v.status}</span>
            <span className="text-2xl font-bold">{v.title}</span>
            <span className="text-body">{v.tagline}</span>
            {v.placeholder && <span><PlaceholderBadge /></span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
