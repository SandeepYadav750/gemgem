// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  telemetry: false,
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      title: "ExploreZap",
      link: [
        { rel: "icon", type: "image/x-icon", href: "../images/favicon.png" },
      ],
      meta: [
        { charset: "utf-8" },
        {
          name: "viewport",
          content:
            "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0",
        },
        {
          name: "description",
          content:
            "ExploreZap is your one-stop solution for getting all Country Visa.",
        },
      ],
      script: [
        {
          src: "https://www.googletagmanager.com/gtag/js?id=G-F6YJZTRPZY",
          defer: true,
        },
        {
          innerHTML: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-F6YJZTRPZY');
          `,
          type: "text/javascript",
        },
        {
          innerHTML: `
            (function(w,d,s,l,i){
              w[l] = w[l] || [];
              w[l].push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
              var f = d.getElementsByTagName(s)[0],
                  j = d.createElement(s),
                  dl = l != 'dataLayer' ? '&l=' + l : '';
              j.async = true;
              j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
              f.parentNode.insertBefore(j,f);
            })(window, document, 'script', 'dataLayer', 'GTM-TCWMX5JJ');
          `,
          type: "text/javascript",
          defer: true,
        },
      ],
      // __dangerouslyDisableSanitizers: ["script"], // Disable sanitization for script tags
    },
  },

  devtools: { enabled: true },

  modules: [
    "@nuxtjs/tailwindcss",
    "nuxt-primevue",
    "@nuxt/content",
    "@nuxt/image",
    ["@formkit/nuxt", { autoImports: ["defineStore", "acceptHMRUpdate"] }],
    ["@pinia/nuxt", { autoImports: ["defineStore", "acceptHMRUpdate"] }],
  ],

  imports: {
    dirs: ["stores"],
  },

  primevue: {
    cssLayerOrder: "tailwind-base, primevue, tailwind-utilities",
    components: {
      include: "*",
      exclude: ["Editor", "Chart"],
    },
  },

  css: [
    "primevue/resources/themes/lara-light-blue/theme.css",
    "primeicons/primeicons.css",
  ],

});
