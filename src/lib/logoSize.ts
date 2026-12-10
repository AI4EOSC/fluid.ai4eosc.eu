import sharp from "sharp";

// Gives every logo the same visual weight: the same area whatever its shape, then a correction for how
// much ink it carries (a solid block is drawn smaller, fine line work larger). The file must be trimmed
// to its artwork. `nudge` is a correction by eye (`scale` in the data). Returns the size in --u units.
export async function logoSize(file: string, ratio: number, area: number, nudge = 1) {
  const pixels = await sharp(file).flatten({ background: "#fff" }).greyscale().raw().toBuffer();
  const ink = 1 - pixels.reduce((sum, v) => sum + v, 0) / pixels.length / 255;
  const correction = Math.min(1.2, Math.max(0.82, (0.2 / ink) ** 0.3));
  const width = Math.sqrt(area * ratio) * correction * nudge;
  return `--w:${width.toFixed(2)};--h:${(width / ratio).toFixed(2)}`;
}
