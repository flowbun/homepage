# flowbun.dev

The website for [Flowbun](https://github.com/aquarat/flowbun) — landing page plus docs. Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), served at https://flowbun.dev.

## Develop

```sh
bun install
bun run dev      # dev server on :4321
bun run build    # static build into dist/
bun run preview  # serve the built dist/
```

## Deploying (Cloudflare Pages)

Connect this repository to Cloudflare Pages with the GitHub integration:

- **Framework preset:** Astro
- **Build command:** `bun run build`
- **Build output directory:** `dist`
- **Custom domain:** `flowbun.dev`

No environment variables are required.

Note: `bun run build` on this repo's own dev machine (Asahi Linux, 16K page size) skips the Pagefind search index — Pagefind's prebuilt binary crashes with `jemalloc: Unsupported system page size` there. Cloudflare's x86-64 build runners are unaffected, so production builds get docs search; it's only absent from local previews.

## Structure

- `src/pages/index.astro` — the landing page (self-contained, scoped styles)
- `src/content/docs/docs/` — docs content (Markdown, rendered by Starlight under `/docs/`)
- `astro.config.mjs` — site config, docs sidebar
- `src/assets/`, `public/` — images from the main flowbun repo
