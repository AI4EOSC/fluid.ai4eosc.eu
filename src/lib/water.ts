// Buttons that fill with water on hover: the level rises with a moving, uneven surface until the button is
// full, and drains when the pointer leaves. The shape is handed to CSS as --water (see .pouring in
// global.css); without this script, or with reduced motion, CSS alone fills the button.
const GAP = 4; // px between points of the surface
const WAVE = 4; // px, height of the swell
const still = matchMedia("(prefers-reduced-motion: reduce)");

// `full` goes from 0 (empty) to 1 (full)
type Water = { on: boolean; full: number; last: number };
const pools = new WeakMap<HTMLElement, Water>();

function draw(el: HTMLElement, full: number, now: number) {
  const width = el.clientWidth;
  const height = el.clientHeight;
  const eased = full * full * (3 - 2 * full);
  // from just under the floor to just over the top, crests included
  const level = height + WAVE * 2 - eased * (height + WAVE * 4);
  const t = now / 1000;
  let d = "";
  for (let x = 0; x < width + GAP; x += GAP) {
    const y = level + WAVE * (Math.sin(x * 0.052 + t * 4) + 0.6 * Math.sin(x * 0.113 - t * 3 + 1));
    d += `${d ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  el.style.setProperty("--water", `path("${d}L${width + GAP} ${height + 20}L0 ${height + 20}Z")`);
  el.classList.add("pouring");
}

function pour(el: HTMLElement, on: boolean) {
  if (still.matches) return;
  const running = pools.get(el);
  if (running) {
    running.on = on;
    return;
  }
  // nothing moving: the button is either empty or already full
  const w = { on, full: on ? 0 : 1, last: performance.now() };
  pools.set(el, w);
  draw(el, w.full, w.last);
  const frame = (now: number) => {
    w.full = Math.max(0, Math.min(1, w.full + (now - w.last) / (w.on ? 1200 : -800)));
    w.last = now;
    // finished: CSS holds it full or empty from here
    if (!el.isConnected || w.full === (w.on ? 1 : 0)) {
      el.classList.remove("pouring");
      pools.delete(el);
      return;
    }
    draw(el, w.full, now);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

// pointer or keyboard, entering or leaving a button (moving between its own children does not count)
for (const [type, on] of [["pointerover", true], ["pointerout", false], ["focusin", true], ["focusout", false]] as const) {
  document.addEventListener(type, (e) => {
    const el = (e.target as Element).closest?.<HTMLElement>(".btn, .fill");
    if (!el || el.contains((e as FocusEvent).relatedTarget as Node | null)) return;
    if (type === "focusin" && !el.matches(":focus-visible")) return;
    pour(el, on);
  });
}
