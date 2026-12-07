import Link from "next/link";
import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-24 flex flex-col gap-10 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-ink p-8 text-inv">
        <p className="m-0 max-w-xl text-2xl font-semibold">Want to compare notes, collaborate or hire the agency?</p>
        <Link
          href="/contact"
          className="rounded bg-hl px-5 py-3.5 font-mono font-semibold text-hl-ink transition-transform hover:-translate-y-0.5"
        >
          Send a message
        </Link>
      </div>
      <p className="font-mono text-xs text-muted">
        © {new Date().getFullYear()} {site.name} · {site.location} · <Link href="/log/rss.xml" className="text-link">rss</Link>
      </p>
    </footer>
  );
}
