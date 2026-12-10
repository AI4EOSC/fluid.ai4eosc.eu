import sharp from "sharp";

// Gives every logo the same visual weight: the same area whatever its shape, then a correction for how
// much ink it carries (a solid block is drawn smaller, fine line work larger). The file must be trimmed
// to its artwork. Returns the size in --u units, as CSS custom properties.
export async function logoSize(file: string, ratio: number, area: number, nudge = 1) {
  const pixels = await sharp(file).flatten({ background: "#fff" }).greyscale().raw().toBuffer();
  const ink = 1 - pixels.reduce((sum, v) => sum + v, 0) / pixels.length / 255;
  const correction = Math.min(1.2, Math.max(0.82, (0.2 / ink) ** 0.3));
  const width = Math.sqrt(area * ratio) * correction * nudge;
  return `--w:${width.toFixed(2)};--h:${(width / ratio).toFixed(2)}`;
}

// by eye: marks with small lettering that the measure leaves too small, or tall ones it leaves too big
export const partnerNudge: Record<string, number> = {
  ingv: 1.3, kit: 1.28, lip: 1.25, maris: 1.2, rda: 1.15, uva: 1.12, cnrs: 1.1, iisas: 1.1, infn: 1.05, stu: 1.05,
  ogs: 0.93, predictia: 0.92, inria: 0.9, kth: 0.96,
};
