<script setup lang="ts">
import { NuxtLink } from '#components'
import { GFooter } from '@graficos/g-footer'

const links = [
  { label: 'graficos.net', href: 'https://graficos.net' },
  { label: 'GitHub', href: 'https://github.com/graficos/nuxt-comments' },
  { label: 'Docs', href: '/docs' },
]
</script>

<template>
  <GFooter
    name="Paul Melero"
    tagline="human | engineer"
    :links="links"
    :link-component="NuxtLink"
  />
</template>
