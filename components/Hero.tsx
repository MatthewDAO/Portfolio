"use client";

import { motion } from "framer-motion";
import { workVideos } from "@/lib/data";

const front = workVideos.find((v) => v.slug === "olaplex-no3")!;
const back = workVideos.find((v) => v.slug === "ag1")!;

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24">
      <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="text-xs tracking-[0.18em] text-ink-muted">
            AI FREELANCER · PAID SOCIAL CREATIVE
          </span>

          <h1 className="font-display mt-6 text-5xl leading-[1.05] sm:text-6xl lg:text-[4rem]">
            AI UGC video ads for brands that need sharper creative iteration.
          </h1>

          <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-ink-muted">
            I help e-commerce and app brands scale paid social with high-converting AI UGC
            video ads. Using tools like Arcads and CapCut, I produce authentic, native-feeling
            creatives built for Meta — fast, affordable, and without the logistics of
            traditional UGC creators.
          </p>

          <ul className="mt-7 space-y-2.5 text-sm">
            <li className="flex gap-3">
              <span className="text-accent">01</span>
              <span className="text-ink-muted">Systematic hook testing, not creative guessing.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent">02</span>
              <span className="text-ink-muted">Landing pages tuned from scroll-stop to checkout.</span>
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="mailto:matthewdao22@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:bg-accent transition-colors"
            >
              Email
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-ink hover:border-accent hover:text-accent transition-colors"
            >
              Selected work
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto h-[360px] w-full max-w-[300px] sm:h-[420px] sm:max-w-[340px] lg:mx-0"
        >
          <div className="absolute left-1/2 top-4 w-[62%] -translate-x-[78%] -rotate-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/50 sm:top-6">
            <video
              className="aspect-[9/16] w-full object-cover opacity-80"
              src={back.src}
              poster={back.poster}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="absolute left-1/2 top-0 w-[68%] -translate-x-[22%] rotate-3 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/60">
            <video
              className="aspect-[9/16] w-full object-cover"
              src={front.src}
              poster={front.poster}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-bg/90 px-3.5 py-1.5 text-[11px] tracking-wide text-ink-muted backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Recent AI UGC reels
          </div>
        </motion.div>
      </div>
    </section>
  );
}
