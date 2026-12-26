// Everything an editor can change lives in src/data as JSON (and in src/content as Markdown). This is the
// only place that reads the JSON: it checks its shape, so a mistake made in the CMS stops the build with
// the name of the field, and it fills in the counts, so they never have to be updated by hand.
//
// In any text: {partners} {countries} {useCases} {grant}
import { z } from "astro/zod";
import { flowIcons, outcomeIcons, useCaseIcons } from "./icons";

import settingsData from "../data/settings.json";
import partnersData from "../data/partners.json";
import collaborationsData from "../data/collaborations.json";
import pillarsData from "../data/pillars.json";
import flowData from "../data/flow.json";
import outcomesData from "../data/outcomes.json";
import homeData from "../data/pages/home.json";
import projectData from "../data/pages/project.json";
import useCasesPageData from "../data/pages/use-cases.json";
import consortiumData from "../data/pages/consortium.json";
import newsData from "../data/pages/news.json";
import ecosystemData from "../data/pages/ecosystem.json";
import resourcesData from "../data/pages/resources.json";
import kitData from "../data/pages/resources-kit.json";
import platformData from "../data/pages/resources-platform.json";
import deliverablesData from "../data/pages/resources-deliverables.json";
import resultsData from "../data/pages/resources-results.json";
import contactData from "../data/pages/contact.json";
import notFoundData from "../data/pages/not-found.json";

const text = z.string().trim().min(1);
// the CMS may save an empty box as "" or null
const optional = <T extends z.ZodType>(schema: T) => z.preprocess((v) => (v === "" || v === null ? undefined : v), schema.optional());
const icon = <T extends object>(set: T) => z.enum(Object.keys(set) as [keyof T & string, ...(keyof T & string)[]]);

const link = z.object({ label: text, href: text });
const fact = z.object({ value: text, text });
const labelled = z.object({ title: text, text });
// the small heading and title that open a section
const head = z.object({ label: text, title: text });
const closing = z.object({ label: text, title: text, text, button: link, more: optional(link), extra: optional(link) });
const header = z.object({ label: text, title: text, lead: optional(text), intro: optional(text), facts: z.array(fact).default([]) });
const page = z.object({ title: text, description: text, header, closing: optional(closing) });
const partner = z.object({ name: text, country: text, url: z.url(), logo: text, scale: optional(z.coerce.number().positive()), coordinator: optional(z.boolean()) });

function load<T extends z.ZodType>(file: string, schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`src/data/${file}.json: ${result.error.issues.map((i) => `${i.path.join(".")} (${i.message})`).join(", ")}`);
  return result.data;
}

export const site = load("settings", z.object({
  name: text, fullName: text, tagline: text, grant: text, email: z.email(), coordinator: text, institution: text, city: text,
  cordis: z.url(), linkedin: z.url(), github: z.url(), youtube: z.url(),
  web3formsKey: z.string().default(""),
}), settingsData);
export const partners = load("partners", z.array(partner).min(1), partnersData);
const useCase = z.object({
  name: text, order: z.coerce.number(), icon: icon(useCaseIcons), text,
  // the case's own page
  title: text, intro: text, facts: z.array(fact).max(3).default([]), infrastructure: text, websites: z.array(z.url()).default([]), domain: text, lead: text, partners: optional(text), data: text, models: text,
  challenge: text, goals: z.array(text).min(1), outcomes: z.array(text).min(1),
});
// one file per case, added and removed from the CMS; the file name is the address of its page
export const useCases = Object.entries(import.meta.glob("../data/use-cases/*.json", { eager: true, import: "default" }))
  .map(([path, data]) => {
    const slug = path.split("/").pop()!.replace(".json", "");
    return { slug, ...load(`use-cases/${slug}`, useCase, data) };
  })
  .sort((a, b) => a.order - b.order);

const counts: Record<string, string> = {
  partners: String(partners.length),
  countries: String(new Set(partners.map((p) => p.country)).size),
  useCases: String(useCases.length),
  grant: site.grant,
};
const fill = (value: unknown): unknown =>
  typeof value === "string" ? value.replace(/\{(\w+)\}/g, (all, key) => counts[key] ?? all)
  : Array.isArray(value) ? value.map(fill)
  : value && typeof value === "object" ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)]))
  : value;
const filled = <T extends z.ZodType>(file: string, schema: T, data: unknown) => load(file, schema, fill(data));

export const collaborations = filled("collaborations", z.array(z.object({ name: text, url: z.url(), text, logo: text, scale: optional(z.coerce.number().positive()) })), collaborationsData);
// the layouts and drawings are made for three
export const pillars = filled("pillars", z.array(z.object({ gap: text, problem: text, title: text, text })).length(3), pillarsData);
export const flow = filled("flow", z.array(labelled.extend({ icon: icon(flowIcons) })), flowData);
export const outcomes = filled("outcomes", z.array(labelled.extend({ icon: icon(outcomeIcons) })), outcomesData);

export const home = filled("pages/home", z.object({
  description: text,
  header: z.object({ label: text, title: text, button: text }),
  challenge: z.object({ label: text, statement: text, text }),
  liquidity: z.array(z.object({ label: text, title: text, text })).length(4),
  why: text,
  approach: head,
  vision: z.object({ label: text, statement: text }),
  consortium: head.extend({ text, link: text }),
  collaborations: head,
  closing: optional(closing),
}), homeData);
export const project = filled("pages/project", page.extend({
  ambition: head.extend({ paragraphs: z.array(text) }),
  pillarsHead: head,
  flowHead: head.extend({ text }),
  outcomesHead: head,
  figures: head.extend({ text, items: z.array(z.object({ label: text, value: text, text, href: optional(text) })) }),
  factSheet: head.extend({ button: text }),
  keyFacts: z.array(fact),
  facts: z.array(z.object({ label: text, value: text })),
}), projectData);
export const useCasesPage = filled("pages/use-cases", page.extend({
  questions: z.array(z.object({ pillar: text, title: text, text })).length(3),
  questionsHead: head,
  validation: head.extend({ text, note: z.string() }),
  soon: z.object({ label: text, button: link, more: link }),
}), useCasesPageData);
export const consortium = filled("pages/consortium", page, consortiumData);
export const news = filled("pages/news", page, newsData);
export const ecosystem = filled("pages/ecosystem", page, ecosystemData);
export const resources = filled("pages/resources", page.extend({ cards: z.array(z.object({ href: text, label: text, title: text, text })).min(1) }), resourcesData);
export const kit = filled("pages/resources-kit", page.extend({ textsHead: head, texts: z.array(labelled), logoHead: head }), kitData);
export const platform = filled("pages/resources-platform", page.extend({ platform: z.object({ label: text, title: text, text, href: z.url(), button: text, docs: z.url(), docsButton: text }) }), platformData);
export const deliverables = filled("pages/resources-deliverables", page.extend({ note: text, cordisButton: text }), deliverablesData);
export const results = filled("pages/resources-results", page.extend({ note: text, cordisButton: text }), resultsData);
export const contact = filled("pages/contact", page.extend({ topics: z.array(text).min(1), form: z.object({ title: text, button: text, note: text }) }), contactData);
export const notFound = filled("pages/not-found", z.object({ title: text, header }), notFoundData);

// by address, for what is shared between pages: the footer's closing block and the sharing pictures
export const pagesByPath = { project, "use-cases": useCasesPage, consortium, news, ecosystem, resources, "resources/kit": kit, "resources/platform": platform, "resources/deliverables": deliverables, "resources/results": results, contact };
