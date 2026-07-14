"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { workVideos } from "@/lib/data";

// Deterministic scattered layout — fixed positions/rotations so there's no
// SSR/client hydration mismatch (no Math.random at render time).
const backTiles = [
  { slug: "ag1", top: "4%", left: "6%", w: 120, rot: -6 },
  { slug: "cerave", top: "10%", left: "78%", w: 130, rot: 5 },
  { slug: "newbalance-990", top: "38%", left: "2%", w: 110, rot: 4 },
  { slug: "airbnb", top: "46%", left: "84%", w: 120, rot: -4 },
  { slug: "olipop", top: "72%", left: "10%", w: 110, rot: -5 },
  { slug: "hexclad", top: "78%", left: "76%", w: 125, rot: 6 },
];

const frontTiles = [
  { slug: "olaplex-no3", top: "20%", left: "24%", w: 100, rot: -8 },
  { slug: "ysl-jason", top: "16%", left: "60%", w: 95, rot: 7 },
  { slug: "hatch-restore", top: "58%", left: "30%", w: 100, rot: 5 },
  { slug: "doordash", top: "62%", left: "58%", w: 95, rot: -6 },
];

function Tile({
  slug,
  top,
  left,
  w,
  rot,
}: {
  slug: string;
  top: string;
  left: string;
  w: number;
  rot: number;
}) {
  const video = workVideos.find((v) => v.slug === slug);
  if (!video) return null;
  return (
    <div
      className="absolute overflow-hidden rounded-xl border border-border shadow-md shadow-black/40"
      style={{
        top,
        left,
        width: w,
        aspectRatio: "9 / 16",
        transform: `rotate(${rot}deg)`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={video.poster} alt="" className="h-full w-full object-cover" loading="lazy" />
    </div>
  );
}

export default function PinnedIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const backY = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], ["8%", "-14%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.12, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div className="pointer-events-none absolute inset-0 will-change-transform" style={{ y: backY }}>
          {backTiles.map((t) => (
            <Tile key={t.slug} {...t} />
          ))}
        </motion.div>

        <motion.div
          style={{ opacity: textOpacity }}
          className="relative z-10 px-6 text-center"
        >
          <span className="text-xs tracking-[0.18em] text-accent">THE PIPELINE</span>
          <h2 className="font-display mt-4 text-5xl leading-[0.95] sm:text-7xl lg:text-[6rem]">
            Systematic
            <br />
            creative,
            <br />
            <span className="italic text-accent">at scale.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-sm text-sm text-ink-muted">
            16 reels. 8 categories. One repeatable production pipeline.
          </p>
        </motion.div>

        <motion.div className="pointer-events-none absolute inset-0 z-20 will-change-transform" style={{ y: frontY }}>
          {frontTiles.map((t) => (
            <Tile key={t.slug} {...t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
