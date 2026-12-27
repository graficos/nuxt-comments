export default defineNuxtConfig({
  extends: ['docus'],
  modules: ['@nuxt/fonts'],
  compatibilityDate: '2026-08-14',
  devtools: {
    enabled: false,
  },
  site: {
    url: 'https://nuxt-comments.graficos.net',
    name: 'nuxt-comments',
    description:
      'Documentation for @graficos/nuxt-comments — an embeddable, unstyled threaded comments system for Nuxt 4, backed by Cloudflare D1 and Better Auth.',
  },
  llms: {
    domain: 'https://nuxt-comments.graficos.net',
    title: 'nuxt-comments',
    description:
      'Documentation for @graficos/nuxt-comments — an embeddable, unstyled threaded comments system for Nuxt 4, backed by Cloudflare D1 and Better Auth.',
    full: {
      title: 'nuxt-comments',
      description:
        'Documentation for @graficos/nuxt-comments — an embeddable, unstyled threaded comments system for Nuxt 4, backed by Cloudflare D1 and Better Auth.',
    },
  },
  fonts: {
    families: [
      { name: 'IBM Plex Sans', provider: 'google', weights: [400, 500, 600, 700], subsets: ['latin'], global: true },
      { name: 'IBM Plex Mono', provider: 'google', weights: [400, 500, 600, 700], subsets: ['latin'], global: true },
      { name: 'Montserrat', provider: 'google', weights: [900], styles: ['italic'], subsets: ['latin'], global: true },
    ],
  },
  content: {
    build: {
      markdown: {
        highlight: {
          langs: [
            'bash',
            'diff',
            'json',
            'jsonc',
            'js',
            'ts',
            'http',
            'html',
            'css',
            'vue',
            'shell',
            'mdc',
            'md',
            'yaml',
            'toml',
          ],
        },
      },
    },
  },
  mcp: false,
  ogImage: {
    enabled: false,
  },
  robots: {
    sitemap: '/sitemap.xml',
  },
  hooks: {
    'nitro:config'(nitroConfig) {
      nitroConfig.prerender ||= {}
      nitroConfig.prerender.routes ||= []
      nitroConfig.prerender.routes.push('/.well-known/api-catalog')
    },
  },
})
