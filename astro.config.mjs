// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

// Static output (Astro's default) — Cloudflare Pages just serves `dist/`.
// The GitHub-linked Pages build auto-detects Astro; build command
// `bun run build`, output directory `dist`.
export default defineConfig({
  site: "https://flowbun.dev",

  integrations: [
    starlight({
      title: "Flowbun",
      description:
        "A flow-based home automation runtime: typed TypeScript blocks, diffable JSON wiring, Bun processes per flow.",
      logo: {
        src: "./src/assets/flowbun-logo.png",
        alt: "Flowbun",
      },
      favicon: "/favicon.png",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/aquarat/flowbun",
        },
      ],
      sidebar: [
        { label: "What is Flowbun?", slug: "docs" },
        { label: "Getting started", slug: "docs/getting-started" },
        {
          label: "Concepts",
          items: [
            { label: "Blocks", slug: "docs/concepts/blocks" },
            { label: "Wiring", slug: "docs/concepts/wiring" },
            { label: "Type-checked wires", slug: "docs/concepts/typecheck" },
            { label: "Architecture", slug: "docs/concepts/architecture" },
          ],
        },
        { label: "Deploying with Docker", slug: "docs/deployment" },
      ],
      customCss: ["./src/styles/starlight.css"],
    }),
  ],

  adapter: cloudflare(),
});