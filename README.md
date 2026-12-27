# Tim Chege portfolio

A static website built with [Astro](https://astro.build). The build output is plain HTML, CSS, fonts and images, with no JavaScript, so any static host can serve it.

## Run it

You need Node 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

`npm run dev` opens an editing server at http://localhost:4321 that updates as you save.

## Build it

```bash
npm run build
```

```bash
npm run preview
```

The finished site is written to `dist/`. `npm run preview` serves that folder at http://localhost:4321.

## Publish it

The site is set up for GitHub Pages. Every push to the `main` branch builds and publishes it, using `.github/workflows/publish.yml`. The live address is filled in automatically.

Links start at the root of the address, so the repository must be named `<your-github-username>.github.io`, or have its own domain.

To build for another host, give the final address yourself so link previews on LinkedIn and Slack work:

```bash
SITE_URL=https://your-address.com npm run build
```

## Where things are

| What | Where |
| --- | --- |
| Page text | `src/pages/`, one file per page |
| Email, LinkedIn, résumé and PDF links, project order | `src/data/site.ts` |
| Colours, widths, corner sizes | `src/styles/tokens.css` |
| Header, footer, cards, buttons, case study parts | `src/components/` |
| Page titles, descriptions, social tags | top of each page file, and `src/layouts/Page.astro` |
| Facts about Tim for search engines (job title, skills, education) | `src/data/schema.ts` |
| Picture shown when a project's link is shared | `share` in `src/data/site.ts` |
| Sitemap and robots file | `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts` |
| Images | `src/assets/images/` |
| Résumé and full CV | Google Drive, linked from `src/data/site.ts`. The copies in `public/` only keep older links working |

The previous/next buttons and the footer list both follow the project order in `src/data/site.ts`.

## Spacing

Spacing, sizes and corner radii follow a 4px grid. Fluid values use CSS `round()` to stay on it, so keep new values to multiples of 4.

## Fonts

Poppins and Inter are both under the SIL Open Font License. The licences are in `public/fonts/`.
