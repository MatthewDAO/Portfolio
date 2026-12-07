"use client";

import { ThemeProvider as NextThemes } from "next-themes";
import { useEffect } from "react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Turn on the theme fade only after first paint, so the initial load never animates.
  useEffect(() => {
    const id = requestAnimationFrame(() => document.documentElement.classList.add("theme-fade"));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
      {children}
    </NextThemes>
  );
}
