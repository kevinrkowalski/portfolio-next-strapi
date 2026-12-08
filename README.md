# kevinkowalski.dev

Personal portfolio of Kevin Kowalski, front-end developer. Built with [Next.js](https://nextjs.org/) (pages router) and Tailwind CSS,
exported as static HTML and hosted on Cloudflare Pages.

**Live:** [kevinkowalski.dev](https://kevinkowalski.dev)

## Features

- Home page with skills and featured projects
- Project case studies (`/projects/[slug]`) with an image carousel
- Local-SEO "Areas I Serve" pages written in Markdown
- Per-page SEO tags and JSON-LD structured data (Person on the home page, per-location data on area pages)
- Fully static: `next build` exports plain HTML to `out/`, with no server or CMS at runtime

## Tech stack

- Next.js 16 (pages router, `output: 'export'`) and React 19
- Tailwind CSS 3
- `react-markdown` + `rehype-raw` for Markdown content
- `react-responsive-carousel` for project galleries
- ESLint (`eslint-config-next`)
- Cloudflare Pages

## Content

All content lives in this repo (it used to come from a Strapi API, which has been retired):

| File | What it holds |
| --- | --- |
| `content/menu.json` | Main navigation links |
| `content/projects.json` | Portfolio projects (title, description, images, SEO) |
| `content/skills.json` | Skill icons on the home page |
| `content/locations.json` | "Areas I Serve" pages (metadata, SEO, structured data) |
| `content/locations/*.md` | Body text for each location page (Markdown) |
| `public/img/uploads/` | Images used by the content above |

To add a project, add an entry to `content/projects.json` and put its images in `public/img/uploads/`.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in out/
```

## Deploy

Cloudflare Pages builds the repo on every push:

- Build command: `npm run build`
- Output directory: `out`
- Node.js: 20 or newer (`.nvmrc`)
