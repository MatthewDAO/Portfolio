import { caseStudies, calendarUrl } from "@/lib/data";
import Reveal from "./Reveal";

export default function Results() {
  return (
    <section id="results" className="divider mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <span className="text-xs tracking-[0.18em] text-accent">RESULTS</span>
        <h2 className="font-display mt-3 max-w-xl text-4xl">
          Client results, verified — not projected.
        </h2>
      </Reveal>

      {caseStudies.length === 0 ? (
        <Reveal
          delay={0.1}
          className="mt-10 rounded-2xl border border-dashed border-border bg-surface/40 px-8 py-14 text-center"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="mx-auto text-accent"
          >
            <path d="M4 19V5a2 2 0 0 1 2-2h8l6 6v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
            <path d="M14 3v6h6" />
          </svg>
          <p className="font-display mt-4 text-xl text-ink">
            No case study published yet — deliberately.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
            I&rsquo;d rather show nothing than a number I can&rsquo;t stand behind. The next
            client engagement gets documented in full — hooks tested, variants shipped,
            outcome, with real numbers — and published here.
          </p>
          <a
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:bg-accent transition-colors"
          >
            Be the first case study →
          </a>
        </Reveal>
      ) : (
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <div key={cs.client} className="rounded-2xl border border-border bg-surface p-6">
              <div className="font-display text-lg text-ink">{cs.client}</div>
              <div className="mt-2 text-2xl text-accent">{cs.result}</div>
              <p className="mt-3 text-sm text-ink-muted">{cs.detail}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
