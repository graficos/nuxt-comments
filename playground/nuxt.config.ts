export default defineNuxtConfig({
  modules: [
    // The local module is loaded via the alias below; it declares
    // @nuxtjs/better-auth as a moduleDependencies entry, so Nuxt will
    // install it automatically.
    '../src/module',
    // Exposes Wrangler-defined bindings (D1) to the Nuxt dev server, so
    // `nuxt dev` uses the same local D1 as `wrangler dev`.
    'nitro-cloudflare-dev',
  ],

  // Nitro 3 renamed the Cloudflare preset to `cloudflare-module`. Set it for
  // production builds only: on Nuxt 4.7 the Nitro 3 workerd dev runner fails on
  // `node:worker_threads`, so dev runs on Node with `nitro-cloudflare-dev`.
  $production: {
    nitro: {
      preset: 'cloudflare-module',
    },
  },

  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
    },
  },

  compatibilityDate: '2025-01-01',

  comments: {
    database: {
      binding: 'DB',
    },
    // Opt-in: persist Better Auth users/sessions in the same D1 database.
    // Requires the auth migrations in ../migrations/auth to be applied.
    auth: {
      database: {
        binding: 'DB',
      },
    },
    reactions: {
      enabled: true,
      types: ['like', 'heart', 'laugh'],
    },
    // The in-memory limiter (30 mutations/min per IP) is off outside
    // production builds so local dev and the e2e suite are not throttled.
    // `import.meta.dev` is not defined in the jiti-loaded nuxt.config, so
    // use the NODE_ENV equivalent (`nuxt dev` => development).
    rateLimiter: process.env.CI || process.env.NODE_ENV !== 'production' ? 'none' : 'memory',
    // Dogfood the unprefixed component API: <Comments>.
    components: {
      prefix: '',
    },
  },
})
