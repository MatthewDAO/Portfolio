import type { EntryType } from "@/lib/schema";

const color: Record<EntryType, string> = {
  win: "text-win",
  lesson: "text-lesson",
  failure: "text-failure",
  launch: "text-launch",
};

export function TypeTag({ type }: { type: EntryType }) {
  return <span className={`font-mono ${color[type]}`}>{type}</span>;
}

export function PlaceholderBadge() {
  return (
    <span className="inline-block rounded-sm border border-dashed border-dash px-1.5 font-mono text-xs text-muted">
      sample
    </span>
  );
}
