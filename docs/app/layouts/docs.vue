<script setup lang="ts">
const route = useRoute()

// Remount instead of hydrating markup rendered for a previous route
const asideKey = ref(route.path)
const isAsideHydrated = ref(false)
watch(() => route.path, (path) => {
  if (!isAsideHydrated.value) {
    asideKey.value = path
  }
})
</script>

<template>
  <UMain class="docs-layout flex-1 min-h-auto">
    <UContainer class="docs-container">
      <UPage class="docs-outer">
        <template #left>
          <UPageAside class="docs-aside">
            <DocsAsideLeftTop />
            <LazyDocsAsideLeftBody
              :key="asideKey"
              hydrate-on-media-query="(min-width: 64rem)"
              @hydrated="isAsideHydrated = true"
            />
          </UPageAside>
        </template>
        <slot />
      </UPage>
    </UContainer>
  </UMain>
</template>
