# fluid.ai4eosc.eu

Website of [FLUID-AI4EOSC](https://fluid.ai4eosc.eu), built with [Astro](https://astro.build) and deployed to GitHub Pages. Fully static.

```sh
npm install
npm run dev          # http://localhost:4321
npm run build && npm run check:links
```

Design, writing and code conventions are in [GUIDELINES.md](GUIDELINES.md). Read it before changing anything visible.

## Editing content

### With Pages CMS (no code)

Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub, install the app on this repository and open it. The forms are defined in `.pages.yml`.

Each change gets its own branch and pull request, so it can be reviewed before it is published:

1. With `main` selected, create a branch named `content/<short-description>`, for example `content/january-webinar`.
2. Edit and save. A pull request to `main` called `content: <short-description>` is opened automatically; later saves are added to it.
3. Wait for the build check, then merge the pull request to publish. The branch is deleted automatically.

To discard a change, close the pull request and delete the branch. Saving directly on `main` publishes immediately.

If a change would break a page, the build fails and the published site stays as it was; the error in the Actions tab names the file and the field.

### By hand

| What | Where |
|------|-------|
| News, events, videos | one Markdown file per item in `src/content/news/` (copy `_template.md`). With `externalUrl` it links out; without it, it gets its own page. Events dated today or later are listed first. The RSS feed, the search and each story's sharing picture are generated from these files |
| Texts of each page | `src/data/pages/` |
| Partners, collaborations, use cases, pillars, flow, outcomes | one JSON file each in `src/data/` |
| Contact details, social links, form key | `src/data/settings.json` |
| Privacy policy, legal notice, accessibility | Markdown in `src/content/legal/` |

In any text of `src/data/` you can write `{partners}`, `{countries}`, `{useCases}` or `{grant}` and the current value is filled in. In one-line texts, `*words*` are highlighted and `[text](/address/)` makes a link.

The contact form needs `web3formsKey` in the settings (create it at [web3forms.com](https://web3forms.com)); while empty it opens the visitor's email app.

## How the code is laid out

| Folder | What is in it |
|--------|---------------|
| `src/pages/` | one file per address; they only arrange components and content |
| `src/components/` | the building blocks; `home/` holds the sections of the home page |
| `src/layouts/` | the frame around every page |
| `src/lib/content.ts` | reads and checks everything in `src/data/` |
| `src/lib/` | helpers: news, logos, icons, sharing pictures, the map |
| `src/styles/global.css` | colours, type, spacing and shared classes (follows the project style guide) |

To add a field: add it to the JSON file, to its schema in `src/lib/content.ts` and to its form in `.pages.yml`. To add an icon: draw it in `src/lib/icons.ts` and add its name to the list in `.pages.yml`. The menu is in `src/data/nav.ts`.

`npm test` checks the text helpers and the style rules a machine can verify.

## Deployment

`.github/workflows/deploy.yml` builds on every pull request and `content/**` branch, and deploys on push to `main`. `.github/workflows/content-pr.yml` opens the pull request for each `content/**` branch.

In the repository settings:

- Set Pages source to "GitHub Actions" and the custom domain to `fluid.ai4eosc.eu` (`public/CNAME`).
- Under Actions > General > Workflow permissions, enable "Allow GitHub Actions to create and approve pull requests". Without it the pull requests are not opened.
- Under General, enable "Automatically delete head branches".
