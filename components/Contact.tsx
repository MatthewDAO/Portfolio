import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="divider mx-auto max-w-6xl px-6 py-24">
      <Reveal className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div>
          <span className="text-xs tracking-[0.18em] text-accent">CONTACT</span>
          <h2 className="font-display mt-3 max-w-lg text-4xl leading-tight">
            If your creative pipeline needs more signal, let&rsquo;s make the next test cleaner.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted">
            Available for AI UGC ad production, Meta creative testing systems, and Shopify
            landing page optimisation.
          </p>
        </div>

        <div className="space-y-3">
          <a
            href="mailto:matthewdao22@gmail.com"
            className="flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
          >
            matthewdao22@gmail.com
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/matthew-dao-/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
          >
            LinkedIn
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M8 11v5M8 8v.01M12 16v-5M12 11c0-1.1.9-2 2-2s2 .9 2 2v5" />
            </svg>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
