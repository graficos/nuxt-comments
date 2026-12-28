<script setup lang="ts">
import { GLogo } from '@graficos/g-logo'

withDefaults(defineProps<{
  variant?: 'header' | 'docs' | 'docs-mobile'
}>(), {
  variant: 'header',
})
</script>

<template>
  <NuxtLink
    to="/"
    class="inline-flex items-center gap-2.5 no-underline hover:no-underline"
    :class="variant === 'header'
      ? 'font-semibold'
      : variant === 'docs-mobile'
        ? 'text-[0.9375rem] font-semibold'
        : 'me-auto text-[0.9375rem] font-medium max-md:font-semibold'"
  >
    <GLogo
      label="graficos.net"
      class="h-4 w-auto shrink-0"
      :class="variant === 'header' ? 'text-perfect-white dark:text-often-orange' : 'text-lush-aqua dark:text-often-orange'"
    />
    <span
      class="font-mono text-xs uppercase tracking-wider"
      :class="variant === 'header' ? 'text-perfect-white/75' : 'text-[var(--ui-text-muted)]'"
    >
      nuxt-comments
    </span>
  </NuxtLink>
</template>
