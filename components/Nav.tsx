"use client";

import { useState } from "react";
import { navLinks } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-xs tracking-[0.18em] text-ink-muted hover:text-ink transition-colors">
          MATTHEW DAO
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-ink-muted">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-ink transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="mailto:matthewdao22@gmail.com"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-ink hover:border-accent hover:text-accent transition-colors"
          >
            Email
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border bg-bg px-6 py-4 flex flex-col gap-4 text-sm text-ink-muted">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="mailto:matthewdao22@gmail.com" onClick={() => setOpen(false)} className="text-ink">
            Email
          </a>
        </nav>
      )}
    </header>
  );
}
