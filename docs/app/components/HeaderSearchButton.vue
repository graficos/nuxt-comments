<script setup lang="ts">
import { useContentSearch } from '#imports'

withDefaults(defineProps<{
  variant?: 'header' | 'sidebar' | 'mobile' | 'docs-mobile'
  collapsed?: boolean
}>(), {
  variant: 'header',
})

const { open } = useContentSearch()
</script>

<template>
  <button
    v-if="variant === 'header'"
    type="button"
    class="header-search"
    @click="open = true"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
    </svg>
    <span>Search</span>
    <span class="header-search-kbds">
      <kbd>⌘</kbd>
      <kbd>K</kbd>
    </span>
  </button>

  <button
    v-else-if="variant === 'sidebar'"
    type="button"
    class="sidebar-search"
    @click="open = true"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
    </svg>
    <span>Search</span>
    <span class="header-search-kbds">
      <kbd>⌘</kbd>
      <kbd>K</kbd>
    </span>
  </button>

  <button
    v-else-if="variant === 'docs-mobile'"
    type="button"
    class="docs-mobile-icon-btn"
    aria-label="Open Search"
    @click="open = true"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
    </svg>
  </button>

  <button
    v-else
    type="button"
    class="header-mobile-icon-btn"
    aria-label="Open Search"
    @click="open = true"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m21 21-4.34-4.34" />
      <circle cx="11" cy="11" r="8" />
    </svg>
  </button>
</template>
