import Link from "next/link";
import type { LogEntry } from "@/lib/content";
import { PlaceholderBadge, TypeTag } from "./TypeTag";
import { formatDot } from "@/lib/format";

export function EntryCard({ entry, index = 0 }: { entry: LogEntry; index?: number }) {
  return (
    <article className="card lift rise relative grid sm:grid-cols-[180px_minmax(0,1fr)]" style={{ animationDelay: `${0.1 + index * 0.08}s` }}>
      <div className="flex gap-3 border-b-[1.5px] border-dashed border-dash px-6 py-4 font-mono text-sm leading-relaxed text-body sm:flex-col sm:gap-0 sm:border-r-[1.5px] sm:border-b-0 sm:py-5">
        <time dateTime={entry.date} className="font-semibold text-ink">
          {formatDot(entry.date)}
        </time>
        <TypeTag type={entry.type} />
        {entry.venture && <span>#{entry.venture}</span>}
      </div>
      <div className="flex flex-col gap-2.5 px-7 py-5">
        <h3 className="m-0 text-xl leading-snug font-semibold">
          <Link href={`/log/${entry.slug}`} className="after:absolute after:inset-0">
            {entry.title}
          </Link>
        </h3>
        <p className="m-0 text-[15px] leading-relaxed text-body">{entry.summary.happened}</p>
        {entry.placeholder && (
          <div>
            <PlaceholderBadge />
          </div>
        )}
      </div>
    </article>
  );
}
