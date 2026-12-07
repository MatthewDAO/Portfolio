import type { MDXComponents } from "mdx/types";
import Link from "next/link";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 mb-4 text-2xl font-bold tracking-tight" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-3 text-xl font-semibold" {...props} />,
  p: (props) => <p className="my-4 leading-relaxed text-body" {...props} />,
  ul: (props) => <ul className="my-4 list-disc space-y-2 pl-6 text-body" {...props} />,
  ol: (props) => <ol className="my-4 list-decimal space-y-2 pl-6 text-body" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-8 rounded-md border-[1.5px] border-ink bg-card p-6 text-lg font-semibold shadow-[6px_6px_0_var(--ink)]"
      {...props}
    />
  ),
  code: (props) => <code className="rounded bg-card px-1.5 py-0.5 font-mono text-[0.9em]" {...props} />,
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} className="text-link underline underline-offset-4" {...props} />
    ) : (
      <a href={href} className="text-link underline underline-offset-4" rel="noopener noreferrer" target="_blank" {...props} />
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
