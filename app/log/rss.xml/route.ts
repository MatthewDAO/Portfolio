import { getLogEntries, site } from "@/lib/content";
import { siteUrl } from "@/lib/format";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const base = siteUrl();
  const items = getLogEntries()
    .filter((e) => !e.placeholder)
    .map(
      (e) => `<item><title>${esc(e.title)}</title><link>${base}/log/${e.slug}</link><guid>${base}/log/${e.slug}</guid><pubDate>${new Date(e.date).toUTCString()}</pubDate><category>${e.type}</category><description>${esc(e.lesson)}</description></item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(site.name)}: log</title><link>${base}/log</link><description>${esc(site.description)}</description><language>en-au</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
