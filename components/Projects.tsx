import { projects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="divider mx-auto max-w-6xl px-6 py-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs tracking-[0.18em] text-accent">SELECTED PROJECTS</span>
          <h2 className="font-display mt-3 max-w-xl text-4xl">
            Systems for faster creative learning.
          </h2>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal
            key={project.index}
            delay={i * 0.08}
            className="flex flex-col rounded-2xl border border-border bg-surface p-6"
          >
            <span className="text-sm text-accent">{project.index}</span>
            <h3 className="font-display mt-3 text-2xl leading-snug">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.description}</p>

            <ul className="mt-5 space-y-1.5">
              {project.stats.map((stat) => (
                <li key={stat} className="text-xs text-ink-faint">
                  · {stat}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-2 gap-y-1 text-xs text-ink-faint">
              {project.tags.map((tag, i) => (
                <span key={tag}>
                  {tag}
                  {i < project.tags.length - 1 && <span className="mx-2">·</span>}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
