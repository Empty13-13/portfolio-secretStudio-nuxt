// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: {enabled: true},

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
  routeRules: {
    "/": {
      prerender: true,
    },
    "/portfolio/**": {
      prerender: true,
    },
  },
});
