<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAppConfig, useRoute } from '#imports'

const route = useRoute()
const appConfig = useAppConfig()
const menuOpen = ref(false)

const isDocs = computed(() => route.meta.layout === 'docs')
const githubUrl = computed(() => {
  const github = appConfig.github
  return github && typeof github === 'object' ? github.url : undefined
})
</script>

<template>
  <template v-if="isDocs">
    <header class="docs-mobile-header">
      <BrandLogo variant="docs-mobile" />
      <div class="ml-auto flex items-center">
        <HeaderSearchButton variant="docs-mobile" />
        <UDrawer
          v-model:open="menuOpen"
          direction="left"
          :title="'Documentation'"
          :handle="false"
          inset
          side="left"
          :ui="{ content: 'w-full max-w-2/3' }"
        >
          <UButton
            icon="i-lucide-panel-left"
            color="neutral"
            variant="ghost"
            square
            aria-label="Open Sidebar"
            class="docs-mobile-icon-btn"
            :ui="{ leadingIcon: 'size-5' }"
          />
          <template #body>
            <AppHeaderBody />
          </template>
        </UDrawer>
      </div>
    </header>
  </template>

  <UHeader
    v-else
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
        <ThemeToggle variant="header" />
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
