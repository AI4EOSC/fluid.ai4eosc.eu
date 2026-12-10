import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// the CMS may save an empty box as "" or null: both mean "not set"
const optional = <T extends z.ZodType>(schema: T) => z.preprocess((v) => (v === "" || v === null ? undefined : v), schema.optional());

export const collections = {
  news: defineCollection({
    // files starting with _ are skipped (the template)
    loader: glob({ pattern: "[!_]*.md", base: "./src/content/news" }),
    schema: z.object({
      title: z.string(),
      type: z.enum(["News", "Event", "Video"]),
      date: z.coerce.date(),
      excerpt: z.string(),
      // events with a time of day, in UTC; `date` alone means the whole day
      eventStart: optional(z.coerce.date()),
      eventEnd: optional(z.coerce.date()),
      image: optional(z.string()),
      // with it, the story links out; without it, the Markdown below gets its own page
      externalUrl: optional(z.url()),
    }),
  }),
  legal: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/legal" }),
    schema: z.object({ title: z.string(), description: z.string(), updated: z.coerce.date(), order: z.number() }),
  }),
};
