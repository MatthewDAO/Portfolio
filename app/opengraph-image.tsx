import { notebookImage, ogSize } from "@/lib/og";

export const alt = "Matthew Dao: notes from building an agency, a brand and the systems behind them";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return notebookImage({
    kicker: "Sydney · building since 2023",
    title: "Notes from building an agency, a brand and the systems behind them.",
    highlight: "an agency, a brand",
  });
}
