# Website guidelines

These rules describe how fluid.ai4eosc.eu looks, moves, reads and is built. They are binding: a change that breaks one of them is not ready. If a rule has to change, change it here in the same pull request.

Every change starts from the current style: extend it, do not reinterpret it. A request to add or fix something is not permission to restyle what is around it.

**MUST** and **NEVER** mean exactly that. The brand source is the FLUID-AI4EOSC Style Guide v1.0; where this document and the code disagree, fix one of them, do not add a third way.

## 1. Direction

The site is editorial, calm and cinematic: large light type, generous space, hairlines and water. One story runs through it: data and models that flow.

- NEVER make it look like a SaaS landing page: no grids of boxed cards with shadows, no pill badges, no decorative gradients, no stock icons in coloured squares.
- Separate content with space and 1px hairlines, not with boxes. Filled blocks are reserved for things that must stand apart (upcoming events, the contact details panel).
- Every effect MUST have a reason connected to water or flow. If it is only decoration, leave it out.
- Prefer removing to adding.

## 2. Colour

Use the tokens in `src/styles/global.css`. NEVER invent a colour.

| Token | Value | Use |
|-------|-------|-----|
| `--navy` | `#0b2a4a` | headings, dark blocks, primary button |
| `--teal` | `#1e9aa0` | labels, rules, nodes, highlighted words |
| `--pink` | `#e9557a` | the single point of interest |
| `--ocean` | `#0e7fb0` | links in use, focus ring, water inside buttons |
| `--slate` | `#4c5b68` | secondary text |
| `--ink` | `#24313d` | body text |
| `--ice` | `#eaf5fb` | alternate light background |
| `--line` | `#bfdcea` | hairlines, secondary text on navy |

On navy, the accent is the light blue `#6fcbf2`. The other blues (`#bfe6fd`, `#1786b2` and their neighbours) belong to the waves and gradients of the brand artwork; do not use them for text or controls.

- Pink MUST appear sparingly: one node, one number, one mark per view. It is never a background for long text.
- Text on navy is white, with `--line` for secondary text.
- NEVER redraw, recolour or stretch the logo. Use `public/brand/logo.svg` on light and `logo-neg.svg` on navy.

## 3. Typography

Roboto for everything, Roboto Mono for labels and technical figures. Both are self-hosted; NEVER load fonts from a third party.

- Body and headings are weight 300. Large figures are 200. Weight 400-500 is only for emphasis and small text.
- Sizes come from `--display`, `--h2`, `--h3` and `--lead`. Do not add new heading sizes without a reason.
- Headings have tight line height and negative tracking, and use `text-wrap: balance`.
- `.label` is the small uppercase mono line that opens a section. Every section head is label, then heading, then `.lead`.
- Highlight a few words with teal, never with bold or italics.
- Long reading text (news stories and legal pages) is justified with `hyphens: auto`. Everything else is ragged right.

## 4. Layout and spacing

- Backgrounds run edge to edge. Content sits in a column of at most 75rem, framed by `--gutter`. NEVER set another page margin.
- A section is `.section`: it pads itself with `--space` and `--gutter`.
- Use `.split` for the asymmetric layout (heading on the left, body on the right), `.rows` for hairline lists and `.stories` for grids of news.
- Grids of news MUST close their lines: an incomplete row is still framed.
- Alternate white, `--ice` and navy to give rhythm. Two neighbouring sections do not share a background without a hairline or a transition between them.

### Breakpoints

| Width | What changes |
|-------|--------------|
| `62rem` | the main one: columns become one |
| `70rem` | the menu becomes the hamburger |
| `48rem` | footer and logo grids |
| `40rem` | phone type sizes |

Reuse these. Add a new one only when a specific element breaks, and keep it local to that component. Nothing may scroll sideways at 320px.

## 5. Page structure

- Inner pages open with `PageHero`: flat navy (no glows or gradients), label, title, lead, one line drawing, and a rising wave into white. Below it, an introduction with up to three key figures.
- The home page has its own light cover.
- Legal pages are the exception: light header, tabs and an index.
- Pages end with the footer, and its closing block points to the next page worth reading.
- Links to other sites open in a new tab. `Layout.astro` does it for every link, so do not add `target` by hand.
- The header is clear at the top and frosted glass once scrolled. It turns dark whenever it sits over navy: mark every navy block with `data-navy`.

## 6. Water and waves

- The big layered wave (`Wave.astro`) is used ONLY as the way into or out of a navy block: page heroes, the home page transitions and the footer. NEVER as a divider between two light sections.
- Every wave into a navy block needs a wave out of it.
- No wave may leave a hairline or seam against the block it joins. Check it at several widths.
- The menu marks the current page with a small static wave; hovering draws one under another link.

### Filling

- **Buttons** (`.btn`) and outlined buttons or chips (`.fill`) fill with water on hover and keyboard focus. The level rises from the bottom with a moving, uneven surface, MUST end completely full, and drains when left.
- It is a single layer in a single colour (`--ocean`) that reaches the edge of the button. No splashes, no reaction to pointer movement, no second tone.
- The F A I R boxes fill with the same kind of uneven, asymmetric surface. Each box shows a different stretch of it and all move together.
- A new button MUST use `.btn` or `.fill`. Do not write another hover effect for buttons.

## 7. Drawings, icons and images

- Drawings are thin line art (about 1.2 to 1.5px), teal on light and light blue on navy, with one pink element.
- Icons are our own paths in `src/lib/icons.ts`. Do not add an icon library.
- Partner logos keep their own colours. Their optical size is balanced automatically; correct an exception with `scale` in the data, not with CSS.
- Images carry `alt` text, or `alt=""` when decorative.

## 8. Motion

- Easing is `var(--ease)`. Hovers take 0.3 to 0.6s, entrances about 1s.
- Entrances use `data-reveal`, staggered with `--delay`.
- Hover feedback is small: a lift of a few pixels, a nudge of an arrow, other logos fading back.
- Everything MUST work with `prefers-reduced-motion: reduce`: no movement, and all content visible.
- Content MUST be visible without JavaScript and without scroll-driven animation support.
- Animate `translate`, `scale`, `opacity` and `clip-path`; avoid animating layout.
- With `animation-timeline`, write the longhand properties: the minifier breaks the `animation` shorthand.
- `@keyframes` names are global even inside a component, so give each one a unique name.

## 9. Accessibility

- Every control works with the keyboard and shows the focus ring. NEVER remove an outline without replacing it.
- Anything that happens on hover also happens on focus.
- Text MUST stay readable at every moment of a transition, including while water fills a button.
- Use real elements (`button`, `a`, headings in order, lists). Decorative SVG is `aria-hidden="true"`.
- Status changes (form, search with no results) are announced with `role="status"`.

## 10. Writing

- British English.
- Short, concrete sentences. Say what the project does, not how exciting it is.
- Headings are statements, not slogans in title case: sentence case only.
- Do not publish invented facts. Mark anything provisional as provisional.

## 11. Content

- Text that an editor may change lives in `src/data/` (JSON) or `src/content/` (Markdown), not in components.
- Counts are never typed by hand: use `{partners}`, `{countries}`, `{useCases}` and `{grant}`.
- A new field MUST be added in three places in the same change: the data file, its schema in `src/lib/content.ts` (or `src/content.config.ts`) and its form in `.pages.yml`.
- Invalid content MUST stop the build with a message that names the file and field.

## 12. Code

- Astro, static output, no UI framework and no CSS framework.
- Pages arrange components; components own their styles (scoped). Only tokens and classes used in several places go in `global.css`.
- Reusable logic goes in `src/lib/`. Look there before writing a helper.
- Page scripts run on `astro:page-load`, or use delegated listeners on `document`, because pages change without reloading.
- Do not add a dependency for something a few lines of CSS or TypeScript can do.
- Comments explain why, not what.
- Before deleting a CSS custom property, search for every `var()` that uses it. A missing one fails silently and can blank a whole background.
- Commit messages, pull requests and code comments are in English.

## 13. Before merging

`npm test` checks part of these rules automatically (colours in the palette, no undefined CSS variable, self-hosted fonts) and runs again before every deploy, so a change that breaks them is not published. A new shade of the artwork has to be added to the list in `src/lib/style.test.ts` on purpose.

```sh
npm test
npm run build
npm run check:links
```

Then look at it:

- Every page you touched, at 390px and at desktop width, and at 320px if you changed layout.
- Navigate there by clicking from another page, not only by loading it directly.
- Hover and tab through the controls you changed.
- With reduced motion turned on, if you changed any animation.
- Any change to `global.css` affects every page: check the home page, one inner page and one news story at least.
