// The picture shown when a page is shared: logo, title and the brand wave, 1200 × 630, drawn at build time.
// satori turns the text into shapes with our own font files, so it looks the same on any machine.
import { readFileSync } from "node:fs";
import satori from "satori";
import sharp from "sharp";

// one per page, keyed by its address without slashes; stories get theirs from their own title
export const ogPages: Record<string, [label: string, title: string]> = {
  home: ["Horizon Europe · 2026–2029", "Making EOSC AI-ready"],
  project: ["The project", "From FAIR to AI-ready"],
  "use-cases": ["Use cases", "Eight real tests"],
  consortium: ["Consortium", "28 partners, 12 countries"],
  news: ["News and events", "Where we have been"],
  resources: ["Resources", "Press and project kit"],
  contact: ["Contact", "Talk to us"],
};

const file = (path: string) => readFileSync(path);
const font = (name: string, id: string, weight: 300 | 400 | 700) =>
  ["latin", "latin-ext"].map((set) => ({ name, weight, data: file(`node_modules/@fontsource/${id}/files/${id}-${set}-${weight}-normal.woff`) }));
// the site's two typefaces, plus Arimo (drawn like Arial) for the EU funding line, as the Commission's rules ask
const fonts = [...font("Roboto", "roboto", 300), ...font("Roboto", "roboto", 400), ...font("Roboto Mono", "roboto-mono", 400), ...font("Arimo", "arimo", 700)];

const background = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0.55" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="0.4" stop-color="#c4e7fc"/><stop offset="0.75" stop-color="#eef8ff"/></linearGradient>
    <radialGradient id="light" cx="0.85" cy="0.3" r="0.55"><stop offset="0" stop-color="#fff" stop-opacity="0.9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e93c0"/><stop offset="0.7" stop-color="#0b3d63"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <rect width="1200" height="630" fill="url(#light)"/>
  <path fill="#9edcf9" opacity="0.75" d="M0 412C150 350 300 350 480 390S780 460 960 400S1120 355 1200 370V630H0Z"/>
  <path fill="#52bdec" opacity="0.7" d="M0 442C120 467 270 387 450 410S760 502 940 440S1120 417 1200 442V630H0Z"/>
  <path fill="url(#deep)" d="M0 425C160 385 300 425 450 468S750 523 930 473S1120 463 1200 483V630H0Z"/>
  <path fill="#0b2a4a" d="M0 478C180 448 320 525 500 520S820 480 1000 515S1140 528 1200 512V630H0Z"/>
  <path fill="none" stroke="#fff" opacity="0.8" d="M0 392C200 332 350 442 600 402S950 332 1200 402"/>
  <path fill="none" stroke="#e9557a" opacity="0.6" d="M0 432C250 482 400 362 650 427S1000 462 1200 392"/>
  <circle cx="652" cy="427" r="5" fill="#e9557a"/><circle cx="262" cy="373" r="4" fill="#fff"/><circle cx="978" cy="366" r="4" fill="#fff"/>
</svg>`;

type Node = { type: string; props: { style: Record<string, string | number>; children?: string | Node[] } };
const div = (style: Node["props"]["style"], children?: Node["props"]["children"]): Node => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

export async function ogImage(label: string, title: string) {
  const text = await satori(
    div({ width: 1200, height: 630, flexDirection: "column", fontFamily: "Roboto" }, [
      div({ position: "absolute", left: 80, top: 175, width: 1040, flexDirection: "column" }, [
        div({ fontFamily: "Roboto Mono", fontSize: 22, letterSpacing: 4, color: "#0b2a4a", textTransform: "uppercase" }, label),
        // long headlines step down in size so they stay clear of the water
        div({ marginTop: 18, fontSize: title.length > 60 ? 52 : title.length > 32 ? 64 : 84, fontWeight: 300, lineHeight: 1.12, letterSpacing: -1.5, color: "#0b2a4a" }, title),
      ]),
      // both sit on the same middle line as the flag (y = 552)
      div({ position: "absolute", left: 148, top: 528, height: 48, flexDirection: "column", justifyContent: "center", fontFamily: "Arimo", fontWeight: 700, fontSize: 15, lineHeight: 1.2, color: "#fff" }, [div({}, "Funded by"), div({}, "the European Union")]),
      div({ position: "absolute", right: 80, top: 528, height: 48, alignItems: "center", fontFamily: "Roboto Mono", fontSize: 21, color: "#fff" }, "fluid.ai4eosc.eu"),
    ]) as Parameters<typeof satori>[0],
    { width: 1200, height: 630, fonts },
  );
  const logo = await sharp(file("public/brand/logo.svg"), { density: 300 }).resize({ width: 400 }).png().toBuffer();
  const flag = await sharp(file("src/assets/eu-flag-white.png")).resize({ width: 56 }).png().toBuffer();
  return sharp(Buffer.from(background))
    .composite([{ input: logo, left: 80, top: 64 }, { input: flag, left: 80, top: 533 }, { input: Buffer.from(text), left: 0, top: 0 }])
    .png()
    .toBuffer();
}
