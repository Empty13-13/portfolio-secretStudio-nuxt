// https://nuxt.com/docs/api/configuration/nuxt-config
import {fileURLToPath} from "node:url";

export default defineNuxtConfig({
  compatibilityDate: "2026-11-27",
  devtools: {enabled: true},
  ssr: false,
  site: {
    url: "https://example.com",
    name: "Jazz code",
  },

  nitro: {
    preset: "static",

    prerender: {
      crawlLinks: true,
      failOnError: true,
    },
  },
  ogImage: {
    enabled: false,
  },

  modules: [
    "@nuxt/a11y",
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/hints",
    "@nuxt/image",
    "@pinia/nuxt",
    "@nuxtjs/seo",
    "@regle/nuxt",
    "@vueuse/nuxt",
    "nuxt-svgo",
  ],
  fonts: {
    provider: "google",
  },
  svgo: {
    autoImportPath: "./app/assets/svg/",
  },

  // prettier-ignore
  alias: {
    '@scss': fileURLToPath(new URL('./app/assets/scss', import.meta.url)),
  },
});
