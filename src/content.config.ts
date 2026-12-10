import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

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
      eventStart: z.coerce.date().optional(),
      eventEnd: z.coerce.date().optional(),
      image: z.string().optional(),
      // with it, the story links out; without it, the Markdown below gets its own page
      externalUrl: z.url().optional(),
    }),
  }),
};
