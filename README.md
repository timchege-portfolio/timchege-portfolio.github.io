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
| Images | `src/assets/images/` |

The previous/next buttons and the footer list both follow the project order in `src/data/site.ts`.

## Add the Companions screenshots

Save the images as `people`, `files` and `calendar` (`.png`, `.jpg` or `.webp`) in `src/assets/images/companions/`. Each one replaces its placeholder on the next build. Then update the `alt` text at the top of `src/pages/microsoft-365-companions.astro`. The frames are 1200 by 1028; other shapes are fitted inside without cropping.

## Image rules

- `ag-store.png` and `co-taskbar.jpg` are used under Microsoft's screenshot policy: resize only, never crop, round or recolour. They are served as the original files.
- Keep the credit lines on the two Microsoft pages, including the CC BY 4.0 link and "Used with permission from Microsoft."
- Fonts are Poppins and Inter, both under the SIL Open Font License. The licences are in `public/fonts/`.
