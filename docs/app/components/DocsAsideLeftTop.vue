<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'

const collapsed = useState('docs-sidebar-collapsed', () => false)

if (import.meta.client) {
  watch(collapsed, (value) => {
    document.documentElement.classList.toggle('docs-sidebar-collapsed', value)
  }, { immediate: true })

  onBeforeUnmount(() => {
    document.documentElement.classList.remove('docs-sidebar-collapsed')
  })
}

function collapse() {
  collapsed.value = true
}

function expand() {
  collapsed.value = false
}
</script>

<template>
  <div class="docs-sidebar-top">
    <div class="docs-sidebar-brand-row">
      <BrandLogo variant="docs" />
      <button
        type="button"
        class="docs-sidebar-icon-btn"
        aria-label="Collapse Sidebar"
        :aria-expanded="!collapsed"
        @click="collapse"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
        </svg>
      </button>
    </div>
    <HeaderSearchButton variant="sidebar" />
  </div>

  <Teleport to="body">
    <div v-if="collapsed" class="docs-sidebar-expand">
      <button
        type="button"
        class="docs-mobile-icon-btn"
        aria-label="Open Sidebar"
        @click="expand"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
        </svg>
      </button>
      <HeaderSearchButton variant="docs-mobile" />
    </div>
  </Teleport>
</template>
