"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { categories, workVideos, portfolioDisclaimer, type Category } from "@/lib/data";
import LazyVideo from "./LazyVideo";
import Reveal from "./Reveal";

export default function WorkGallery() {
  const [active, setActive] = useState<Category | "All">("All");

  const filtered =
    active === "All" ? workVideos : workVideos.filter((v) => v.category === active);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs tracking-[0.18em] text-accent">SELECTED WORK</span>
          <h2 className="font-display mt-3 max-w-xl text-4xl">
            AI UGC reels across categories.
          </h2>
        </div>
        <p className="max-w-xs text-sm text-ink-muted">
          A running library of hook-tested, native-feeling ad creative — generated, edited,
          and captioned end to end.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full border px-4 py-1.5 text-xs tracking-wide transition-colors ${
              active === cat
                ? "border-accent text-accent"
                : "border-border text-ink-muted hover:text-ink hover:border-ink-muted"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-surface/60 px-4 py-3 text-xs leading-relaxed text-ink-muted">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="mt-0.5 shrink-0 text-accent"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v.01M12 11v5" strokeLinecap="round" />
        </svg>
        <span>{portfolioDisclaimer}</span>
      </div>

      <motion.div layout className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((video) => (
          <motion.div
            layout
            key={video.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="group overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <LazyVideo src={video.src} poster={video.poster} className="aspect-[9/16]" />
            <div className="flex items-center justify-between gap-2 px-3.5 py-3">
              <span className="truncate text-sm text-ink">{video.brand}</span>
              <span className="shrink-0 text-[11px] tracking-wide text-ink-faint">
                {video.category}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
