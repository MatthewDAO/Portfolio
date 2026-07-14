import Reveal from "./Reveal";

const bullets = [
  { text: "Generate and edit native-feeling AI UGC variants." },
  { text: "Test hooks systematically, then iterate from signal." },
  { text: "Optimise the page the ad is sending people to." },
  { text: "Every AI UGC piece is disclosed as such and checked against platform ad policy before it ships." },
];

export default function Bio() {
  return (
    <section id="bio" className="divider mx-auto max-w-6xl px-6 py-24">
      <Reveal className="grid gap-10 lg:grid-cols-[0.8fr_1fr_0.8fr]">
        <div>
          <span className="text-xs tracking-[0.18em] text-accent">BIO</span>
          <p className="font-display mt-3 text-2xl leading-snug">
            Creative systems with development judgment.
          </p>
        </div>

        <div>
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            I build ad creative and landing pages as one conversion system.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-muted">
            My work sits between performance creative, AI production, and web execution. I
            help brands move from single creative bets to a testing cadence: hooks, angles,
            edits, pages, and learnings that compound over time.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
            Running Arcads yourself gets you raw output. What you&rsquo;re paying an agency
            for is the discipline around it — the hook variants that actually get compared
            head-to-head, the judgment on which angle fits your brand, and the landing page
            the traffic lands on. Same tools, different rigor.
          </p>
        </div>

        <div className="space-y-4">
          {bullets.map((b) => (
            <div key={b.text} className="rounded-xl border border-border bg-surface p-4 text-sm text-ink-muted">
              {b.text}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
