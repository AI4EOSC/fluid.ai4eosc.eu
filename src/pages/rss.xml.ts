// The RSS feed, rebuilt from src/content/news/ on every deploy.
import type { APIContext } from "astro";
import { getNews } from "../lib/news";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET({ site }: APIContext) {
  const items = (await getNews()).map(({ id, data }) => {
    const link = esc(data.externalUrl ?? new URL(`/news/${id}/`, site).href);
    return `<item><title>${esc(data.title)}</title><link>${link}</link><guid>${link}</guid><category>${data.type}</category><pubDate>${data.date.toUTCString()}</pubDate><description>${esc(data.excerpt)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>FLUID-AI4EOSC news</title><link>${new URL("/news/", site)}</link><description>News, events and videos from the FLUID-AI4EOSC project.</description><language>en</language>${items.join("")}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
