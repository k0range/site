// @ts-check
import { locales } from "@/utils/i18n";
import { defineConfig, fontProviders } from "astro/config";
import { fileURLToPath } from "node:url";
import { unified } from "@astrojs/markdown-remark";

import remarkLinkCard from "remark-link-card-plus";
import { remarkXEmbed } from "./src/utils/mdPlugins/remarkXEmbed";
import remarkDirective from "remark-directive";
import { remarkCallout } from "./src/utils/mdPlugins/remarkCallout";

import UnoCSS from "unocss/astro";
import icon from "astro-icon";

import cloudflare from "@astrojs/cloudflare";
import arraybuffer from "vite-plugin-arraybuffer";

import mdx from "@astrojs/mdx";

import react from "@astrojs/react";

import { intlayer } from "astro-intlayer";

import sitemap from "@astrojs/sitemap";
import { remarkSmall } from "@/utils/mdPlugins/remarkSmall";

// https://astro.build/config
export default defineConfig({
  integrations: [UnoCSS({
    injectReset: true,
  }), icon(), mdx(), react(), intlayer(), sitemap()],

  prefetch: false,

  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkLinkCard,
        remarkDirective,
        remarkXEmbed,
        remarkCallout,
        remarkSmall,
      ],
    }),
  },

  vite: {
    ssr: {
      noExternal: ["react-tweet", "sharp"],
    },
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    plugins: [arraybuffer()],
    optimizeDeps: {
      // Pre-bundle deps that are otherwise discovered mid-request. A late
      // discovery makes Vite re-optimize `node_modules/.vite` while the
      // Cloudflare workerd runner still holds the old chunk URLs, which
      // surfaces as "The file does not exist at ... deps_ssr/...".
      include: [
        "@fortawesome/free-solid-svg-icons",
        "@fortawesome/free-brands-svg-icons",
        "astro/virtual-modules/i18n.js",
      ],
      exclude: [
        "sharp",
        "intlayer",
        "astro-intlayer",
        "react-intlayer",
        "@intlayer/dictionaries-entry",
        "@intlayer/unmerged-dictionaries-entry",
        "@intlayer/dynamic-dictionaries-entry",
      ],
    },
  },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      weights: ["400", "500", "600", "700"],
      cssVariable: "--font-inter",
    },
    {
      provider: fontProviders.fontsource(),
      name: "Noto Sans JP",
      weights: ["400", "500", "600"],
      cssVariable: "--font-noto-sans-jp",
    },
  ],

  i18n: {
    locales: [...locales],
    defaultLocale: "en",
    routing: 'manual'
  },

  redirects: {
    '/admin': '/admin/comments'
  },

  compressHTML: true,
  trailingSlash: 'never',
  
  adapter: cloudflare({
    imageService: "compile",
  }),

  site: 'https://korange.me',
});
