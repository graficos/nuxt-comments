const description =
  'Documentation for @graficos/nuxt-comments — an embeddable, unstyled threaded comments system for Nuxt 4, backed by Cloudflare D1 and Better Auth.'

export default defineAppConfig({
  docus: {
    locale: 'en',
    colorMode: '',
  },
  seo: {
    titleTemplate: '%s | nuxt-comments',
    title: 'nuxt-comments docs',
    description,
    schema: {
      type: 'SoftwareApplication',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      price: 0,
      sameAs: [
        'https://github.com/graficos/nuxt-comments',
        'https://www.npmjs.com/package/@graficos/nuxt-comments',
      ],
      organization: {
        name: 'Paul Melero',
        url: 'https://graficos.net',
        sameAs: ['https://github.com/graficos'],
      },
    },
  },
  header: {
    title: 'nuxt-comments',
    logo: {
      light: '/icon.svg',
      dark: '/icon.svg',
      alt: 'nuxt-comments',
      favicon: '/icon.svg',
    },
  },
  github: {
    url: 'https://github.com/graficos/nuxt-comments',
    branch: 'main',
    rootDir: 'docs',
  },
  toc: {
    title: 'On this page',
  },
  ui: {
    header: {
      slots: {
        root: 'bg-blue-graphite dark:bg-corbeau border-b border-perfect-white/10 h-14 sticky top-0 z-50',
      },
    },
    prose: {
      cardGroup: {
        base: 'grid grid-cols-1 sm:grid-cols-2 gap-3 my-5 *:my-0',
      },
      card: {
        slots: {
          base: 'group relative block my-5 p-4 border border-default rounded-xl bg-elevated transition-colors hover:bg-accented/60',
          title: 'text-sm font-medium text-highlighted',
          description: 'mt-1 text-sm text-muted *:first:mt-0 *:last:mb-0 *:my-1',
        },
      },
    },
  },
})
