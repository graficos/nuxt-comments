<script setup lang="ts">
import { GDocsLayout } from '@graficos/g-docs-layout'

const route = useRoute()
const appConfig = useAppConfig()

const { data: page } = await useAsyncData(`page-${route.path}`, () =>
  queryCollection('docs').path(route.path).first()
)

const githubUrl = computed(() => {
  const github = appConfig.github
  return github && typeof github === 'object' ? github.url : undefined
})
</script>

<template>
  <GDocsLayout>
    <template #brand>
      <BrandLogo variant="docs" />
    </template>

    <template #sidebar-top>
      <HeaderSearchButton variant="sidebar" />
    </template>

    <template #sidebar>
      <AppHeaderBody />
    </template>

    <template #sidebar-footer>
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
        <ThemeToggle />
      </div>
    </template>

    <template #mobile-actions>
      <HeaderSearchButton variant="docs-mobile" />
    </template>

    <slot />

    <template #aside>
      <DocsAsideRight :page="page as never" />
    </template>
  </GDocsLayout>
</template>
