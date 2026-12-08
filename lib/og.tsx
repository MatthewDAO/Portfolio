import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

type Props = {
  kicker: string; // mono line at the top, e.g. "log · 2026.12.03 · win"
  title: string;
  highlight?: string; // words inside title to mark with the highlighter
  footer?: string;
};

/** Shared share image in the Lab notebook style: grid paper, Plex type, yellow highlighter. */
export async function notebookImage({ kicker, title, highlight, footer = "matthew / notebook" }: Props) {
  const [sans400, sans700, mono400, mono600] = await Promise.all([
    font("ibm-plex-sans-latin-400-normal.woff"),
    font("ibm-plex-sans-latin-700-normal.woff"),
    font("ibm-plex-mono-latin-400-normal.woff"),
    font("ibm-plex-mono-latin-600-normal.woff"),
  ]);

  // Satori can't wrap mixed inline spans, so lay out word by word.
  // The highlighted phrase stays one unbroken token.
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : [title];
  const words = (s: string) => s.split(/\s+/).filter(Boolean).map((text) => ({ text, hl: false }));
  const tokens =
    parts.length === 2
      ? [...words(parts[0]), { text: highlight!, hl: true }, ...words(parts[1])]
      : words(title);
  const size = title.length > 70 ? 56 : title.length > 40 ? 68 : 84;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#F7F6F1",
          backgroundImage:
            "linear-gradient(#E6E4DA 1px, transparent 1px), linear-gradient(90deg, #E6E4DA 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          color: "#1B1B1F",
          fontFamily: "Plex Sans",
        }}
      >
        <div style={{ display: "flex", fontFamily: "Plex Mono", fontSize: 26, color: "#55555E" }}>{kicker}</div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: size,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            maxWidth: 1000,
          }}
        >
          {tokens.map((t, i) => (
            <span
              key={i}
              style={t.hl ? { backgroundColor: "#FFE45C", padding: "0 10px", marginRight: "0.25em" } : { marginRight: "0.25em" }}
            >
              {t.text}
            </span>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #1B1B1F",
            paddingTop: 24,
            fontFamily: "Plex Mono",
            fontSize: 26,
          }}
        >
          <span style={{ fontWeight: 600 }}>{footer}</span>
          <span style={{ color: "#55555E" }}>Sydney</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Plex Sans", data: sans400, weight: 400, style: "normal" },
        { name: "Plex Sans", data: sans700, weight: 700, style: "normal" },
        { name: "Plex Mono", data: mono400, weight: 400, style: "normal" },
        { name: "Plex Mono", data: mono600, weight: 600, style: "normal" },
      ],
    },
  );
}
