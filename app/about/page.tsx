import type { Metadata } from "next";
import Link from "next/link";
import { timeline } from "@/lib/content";
import { PlaceholderBadge } from "@/components/TypeTag";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "About", description: "Where I started, what I'm building and where I'm heading." };

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-14 pt-6">
      <header className="rise flex max-w-3xl flex-col gap-4">
        <h1 className="m-0 text-5xl font-bold tracking-tight">About</h1>
        <p className="m-0 text-lg leading-relaxed text-body">
          I&apos;m Matthew, based in Sydney. I studied Information Systems at UNSW, worked in retail and sales, did a consulting internship and built Shopify and Next.js sites as a freelancer. Now I run{" "}
          <Link href="/work/nexus-media" className="text-link underline underline-offset-4">Nexus Media</Link>, I&apos;m building{" "}
          <Link href="/work/breeva" className="text-link underline underline-offset-4">Breeva</Link>, and I keep this notebook so the lessons don&apos;t get lost.
        </p>
      </header>

      <section aria-labelledby="timeline" className="flex flex-col gap-6">
        <h2 id="timeline" className="m-0 text-3xl font-bold tracking-tight">Timeline</h2>
        <ol className="relative m-0 flex list-none flex-col gap-8 border-l-[1.5px] border-ink p-0 pl-8">
          {timeline.map((t, i) => (
            <li key={`${t.when}-${t.title}`} className="rise relative" style={{ animationDelay: `${0.05 + i * 0.06}s` }}>
              <span aria-hidden="true" className="absolute top-1.5 -left-[39px] size-3 rounded-full border-[1.5px] border-ink bg-hl" />
              <p className="m-0 font-mono text-sm text-muted">{t.when}</p>
              <p className="m-0 text-lg font-semibold">{t.title} {t.placeholder && <PlaceholderBadge />}</p>
              {t.detail && <p className="m-0 text-body">{t.detail}</p>}
            </li>
          ))}
          <li className="relative">
            <span aria-hidden="true" className="absolute top-1.5 -left-[39px] size-3 rounded-full border-[1.5px] border-dashed border-ink bg-bg" />
            <p className="m-0 font-mono text-sm text-muted">next</p>
            <p className="m-0 text-lg font-semibold">
              Follow along in the <Link href="/log" className="text-link underline underline-offset-4">log</Link>.
            </p>
          </li>
        </ol>
      </section>
    </div>
  );
}
