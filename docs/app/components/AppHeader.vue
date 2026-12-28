<script setup lang="ts">
import { computed } from 'vue'
import { useAppConfig, useColorMode } from '#imports'
import { GThemeSwitcher, type ColorMode } from '@graficos/g-theme-switcher'

const appConfig = useAppConfig()
const colorMode = useColorMode()
const preference = computed({
  get: () => colorMode.preference as ColorMode,
  set: (mode: ColorMode) => {
    colorMode.preference = mode
  },
})

const githubUrl = computed(() => {
  const github = appConfig.github
  return github && typeof github === 'object' ? github.url : undefined
})
</script>

<template>
  <UHeader
    :ui="{
      root: 'bg-blue-graphite dark:bg-corbeau border-b border-perfect-white/10 h-14 sticky top-0 z-50',
      container: 'flex items-center justify-between gap-3 h-full max-w-[1400px] px-4 sm:px-4 lg:px-4',
      left: 'flex-none flex items-center',
      center: 'hidden',
      right: 'ml-auto flex items-center gap-1.5',
    }"
  >
    <template #left>
      <BrandLogo variant="header" />
    </template>

    <template #right>
      <div class="hidden lg:flex">
        <HeaderSearchButton variant="header" />
      </div>
      <div class="hidden lg:inline-flex">
        <GThemeSwitcher v-model:preference="preference" />
      </div>
      <div class="hidden lg:inline-flex">
        <a
          v-if="githubUrl"
          :href="githubUrl"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="GitHub"
          class="header-github"
        >
          <UIcon name="i-simple-icons-github" />
        </a>
      </div>
      <div class="lg:hidden">
        <HeaderSearchButton variant="mobile" />
      </div>
    </template>

    <template #toggle="{ open, toggle }">
      <button
        type="button"
        class="header-menu-toggle"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        :aria-expanded="open"
        @click="toggle"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="transition-transform"
          :class="{ 'rotate-180': open }"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </template>

    <template #body>
      <AppHeaderBody />
    </template>
  </UHeader>
</template>
