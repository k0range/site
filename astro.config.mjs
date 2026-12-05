// @ts-check
import { locales } from '@/utils/i18n';
import { defineConfig, fontProviders } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';

import remarkLinkCard from "remark-link-card-plus";
import { remarkXEmbed } from './src/utils/mdPlugins/remarkXEmbed';
import remarkDirective from 'remark-directive'

import UnoCSS from 'unocss/astro'
import icon from "astro-icon";

import cloudflare from '@astrojs/cloudflare';
import node from '@astrojs/node';

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  integrations: [
    UnoCSS({
      injectReset: true
    }),
    icon(),
    mdx()
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkLinkCard,
        remarkDirective,
        remarkXEmbed,
      ],
    }),
  },

  vite: {
    ssr: {
      noExternal: ['react-tweet']
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    optimizeDeps: {
      // Pre-bundle deps that are otherwise discovered mid-request. A late
      // discovery makes Vite re-optimize `node_modules/.vite` while the
      // Cloudflare workerd runner still holds the old chunk URLs, which
      // surfaces as "The file does not exist at ... deps_ssr/...".
      include: [
        '@fortawesome/free-solid-svg-icons',
        '@fortawesome/free-brands-svg-icons',
        'astro/virtual-modules/i18n.js',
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
    }
  ],

  i18n: {
    locales: [...locales],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
    }//'manual'
  },
  

  compressHTML: true,
  //trailingSlash: 'always',

  adapter: cloudflare()
});