<script setup lang="ts">
import { computed } from 'vue'
import { useAppConfig } from '#imports'

const { sidebarNavigation } = useSubNavigation()
const appConfig = useAppConfig()

const items = computed(() => sortNavigation(sidebarNavigation.value || []))
const githubUrl = computed(() => {
  const github = appConfig.github
  return github && typeof github === 'object' ? github.url : undefined
})
</script>

<template>
  <div class="docs-sidebar-body">
    <div class="docs-sidebar-nav">
      <UContentNavigation
        :collapsible="false"
        :highlight="true"
        highlight-color="primary"
        variant="link"
        :navigation="items"
      />
    </div>

    <div class="docs-sidebar-footer">
      <div class="docs-sidebar-footer-box">
        <a
          v-if="githubUrl"
          :href="githubUrl"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="GitHub"
          class="docs-sidebar-icon-btn docs-sidebar-github"
        >
          <UIcon name="i-simple-icons-github" />
        </a>
        <ThemeToggle variant="sidebar" />
      </div>
    </div>
  </div>
</template>
