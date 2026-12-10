import { getCollection } from "astro:content";

export const getLegal = async () => (await getCollection("legal")).sort((a, b) => a.data.order - b.data.order);
