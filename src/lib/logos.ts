// Finds each logo named in the data among the files in src/assets and works out the size to draw it at.
import type { ImageMetadata } from "astro";
import { logoSize } from "./logoSize";

const files = import.meta.glob<{ default: ImageMetadata }>("/src/assets/{partners,collab}/*.{png,jpg,jpeg,webp}", { eager: true });

export const withLogos = <T extends { logo: string; scale?: number }>(items: T[], area: number) =>
  Promise.all(items.map(async (item) => {
    const img = files[item.logo]?.default;
    if (!img) throw new Error(`Logo not found: ${item.logo} (it must be a PNG, JPG or WebP in src/assets/partners or src/assets/collab)`);
    return { ...item, img, size: await logoSize(`.${item.logo}`, img.width / img.height, area, item.scale) };
  }));
