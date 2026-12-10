import { getCollection, type CollectionEntry } from "astro:content";
import { words } from "./words";

export type Story = CollectionEntry<"news">;
export const getNews = async () => (await getCollection("news")).sort((a, b) => +b.data.date - +a.data.date);
export const longDate = (d: Date) => new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(d);

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
export function calendarUrl({ data, id }: Story) {
  const day = (d: Date) => stamp(d).slice(0, 8);
  const dates = data.eventStart
    ? `${stamp(data.eventStart)}/${stamp(data.eventEnd ?? data.eventStart)}`
    : `${day(data.date)}/${day(new Date(+data.date + 864e5))}`; // all day: the end is the next day
  const details = data.externalUrl ?? `https://fluid.ai4eosc.eu/news/${id}/`;
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: data.title, dates, details })}`;
}
export const eventTime = ({ eventStart, eventEnd }: Story["data"]) =>
  eventStart && [eventStart, eventEnd].filter((d) => !!d).map((d) => d.toISOString().slice(11, 16)).join(" - ") + " UTC";

// everything a story can be found by: its words and its date, written out (14 October 2026) or in numbers
export const searchText = ({ data, body }: Story) =>
  " " + [...new Set(words(`${data.title} ${data.excerpt} ${data.type} ${longDate(data.date)} ${data.date.toISOString().slice(0, 10)} ${body ?? ""}`))].join(" ");
