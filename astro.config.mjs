// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: "https://spice99.world",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  redirects: {
    '/events': '/club',
    '/events/previous': '/club/previous',
    '/events/[slug]': '/club/[slug]',
    '/artist': '/artists',
    '/artist/[slug]': '/artists/[slug]',
  },
});
