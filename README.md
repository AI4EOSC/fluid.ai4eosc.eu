# fluid.ai4eosc.eu

Website of [FLUID-AI4EOSC](https://fluid.ai4eosc.eu), built with [Astro](https://astro.build) and deployed to GitHub Pages. Fully static.

```sh
npm install
npm run dev          # http://localhost:4321
npm run build && npm run check:links
```

## Editing content

| What | Where |
|------|-------|
| News, events, videos | one Markdown file per item in `src/content/news/` (copy `_template.md`). With `externalUrl` it links out; without it, it gets its own page. Events dated today or later are listed first. The RSS feed (`/rss.xml`) and each story's sharing picture are generated from these files |
| Partners, pillars, outcomes, contact, menu | `src/data/site.ts` |
| Contact form | set `web3formsKey` in `src/data/site.ts` (create it at [web3forms.com](https://web3forms.com)); while empty the form opens the visitor's email app |
| Pages | `src/pages/` |
| Colours, type, spacing | `src/styles/global.css` (follows the project style guide) |

## Deployment

`.github/workflows/deploy.yml` builds on every pull request and deploys on push to `main`. In the repository settings, set Pages source to "GitHub Actions" and the custom domain to `fluid.ai4eosc.eu` (`public/CNAME`).
