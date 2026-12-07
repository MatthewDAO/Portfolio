import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export const nav = [
  { href: "/log", label: "log" },
  { href: "/work", label: "work" },
  { href: "/now", label: "now" },
  { href: "/skills", label: "skills" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
];

export function SiteHeader() {
  return (
    <header className="py-6">
      <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-4 font-mono text-sm">
        <Link href="/" className="font-semibold text-ink no-underline">
          matthew / notebook
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="inline-block py-2 text-link hover:underline">
              {n.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
