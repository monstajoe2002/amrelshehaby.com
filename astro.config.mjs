// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import { imageService } from "@unpic/astro/service";

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://www.amrelshehaby.com/",

  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en-US",
          ar: "ar-EG",
        },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  image: {
    service: imageService(),
  },

  adapter: vercel(),
});