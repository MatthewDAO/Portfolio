import { writingPosts } from "@/lib/data";
import Reveal from "./Reveal";

export default function Writing() {
  return (
    <section id="writing" className="divider mx-auto max-w-6xl px-6 py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <span className="text-xs tracking-[0.18em] text-accent">WRITING</span>
        <p className="text-sm text-ink-muted">Notes on creative, testing, and funnels.</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-8 divide-y divide-border border-y border-border">
        <>
          {writingPosts.map((post) => (
            <a
              key={post.title}
              href="#"
              className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-accent"
            >
              <span className="font-display text-xl sm:text-2xl">{post.title}</span>
              <span className="shrink-0 text-xs text-ink-faint group-hover:text-accent">
                {post.tag} · {String(post.minutes).padStart(2, "0")} min
              </span>
            </a>
          ))}
        </>
      </Reveal>
    </section>
  );
}
