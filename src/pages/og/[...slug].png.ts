import type { APIRoute, GetStaticPaths } from "astro";
import { ogImage, ogPages } from "../../lib/og";
import { getNews } from "../../lib/news";
import { useCases } from "../../lib/content";

export const getStaticPaths: GetStaticPaths = async () => [
  ...Object.entries(ogPages).map(([slug, [label, title]]) => ({ params: { slug }, props: { label, title } })),
  ...useCases.map((c) => ({ params: { slug: `use-cases/${c.slug}` }, props: { label: "Use case", title: c.title } })),
  ...(await getNews())
    .filter((s) => !s.data.externalUrl)
    .map((s) => ({ params: { slug: `news/${s.id}` }, props: { label: s.data.type, title: s.data.title } })),
];

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props.label, props.title)), { headers: { "Content-Type": "image/png" } });
