<script setup lang="ts">
import { NuxtLink } from '#components'
import CommentsDemo from '~/components/home/comments-demo/CommentsDemo.vue'
import { GButton } from '@graficos/g-button'
import { GDashedBox } from '@graficos/g-dashed-box'
import { GHero } from '@graficos/g-hero'

const siteUrl = 'https://nuxt-comments.graficos.net'
const title = 'nuxt-comments docs'
const description =
  'Documentation for @graficos/nuxt-comments — an embeddable, unstyled threaded comments system for Nuxt 4, backed by Cloudflare D1 and Better Auth.'

useSeoMeta({
  title,
  titleTemplate: '%s',
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogImage: `${siteUrl}/opengraph-image.png`,
  ogImageAlt: 'nuxt-comments homepage with an interactive threaded comments demo',
  ogImageType: 'image/png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${siteUrl}/opengraph-image.png`,
  twitterImageType: 'image/png',
})

const sections = [
  {
    title: 'Configuration',
    href: '/docs/configuration',
    description: 'Module options, runtime config, env vars, pagination, reactions and limits.',
  },
  {
    title: 'Authentication',
    href: '/docs/authentication',
    description: 'Better Auth integration, providers and consumer-owned login UI.',
  },
  {
    title: 'Cloudflare & D1',
    href: '/docs/cloudflare-d1',
    description: 'Database creation, Wrangler binding, local development and migrations.',
  },
  {
    title: 'Components',
    href: '/docs/components',
    description: 'Unstyled components, props, slots, events and composables.',
  },
  {
    title: 'Server API',
    href: '/docs/api',
    description: 'HTTP endpoints, validation, errors, pagination and deletion policy.',
  },
  {
    title: 'Adapters',
    href: '/docs/adapters',
    description: 'The CommentsStore boundary and ports-and-adapters architecture.',
  },
]
</script>

<template>
  <div class="flex flex-1 flex-col">
    <GHero
      eyebrow="@graficos/nuxt-comments"
      title="Threaded comments for Nuxt 4"
      description="Embeddable, unstyled comments backed by Cloudflare D1 and authenticated through your app's Better Auth setup."
    >
      <template #actions>
        <GButton :link-component="NuxtLink" href="/docs">
          Read the docs
        </GButton>
        <GButton :link-component="NuxtLink" href="/docs/api" variant="dashed">
          Server API
        </GButton>
      </template>
      <template #visual>
        <CommentsDemo />
      </template>
    </GHero>
    <section class="mx-auto w-full max-w-5xl flex-1 px-6 pb-24">
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <GDashedBox
          v-for="section in sections"
          :key="section.href"
          :as="NuxtLink"
          :to="section.href"
          class="flex flex-col p-5 text-corbeau no-underline transition hover:bg-often-orange/15 dark:text-perfect-white"
        >
          <h2 class="font-display text-xl font-black italic">
            {{ section.title }}
          </h2>
          <p class="mt-2 font-mono text-sm leading-snug text-blue-graphite dark:text-perfect-white/75">
            {{ section.description }}
          </p>
        </GDashedBox>
      </div>
    </section>
  </div>
</template>
