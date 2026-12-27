<script setup lang="ts">
import { computed, ref } from 'vue'

const route = useRoute()
const appConfig = useAppConfig()
const siteUrl = 'https://nuxt-comments.graficos.net'

const copied = ref(false)
const rawPath = computed(() => `/raw${route.path}.md`)
const markdownUrl = computed(() => `${siteUrl}${rawPath.value}`)

const githubBlobUrl = computed(() => {
  const github = appConfig.github
  if (!github || typeof github !== 'object' || !github.url) return undefined
  const file = route.path === '/docs' ? 'index.md' : `${route.path.replace(/^\/docs\//, '')}.md`
  const rootDir = github.rootDir ? `${github.rootDir}/` : ''
  return `${github.url}/blob/${github.branch}/${rootDir}content/docs/${file}`
})

const items = computed(() => {
  const entries: Array<Record<string, unknown>> = []
  if (githubBlobUrl.value) {
    entries.push({
      label: 'Open in GitHub',
      icon: 'i-simple-icons-github',
      to: githubBlobUrl.value,
      target: '_blank',
    })
  }
  entries.push({
    label: 'View as Markdown',
    icon: 'i-lucide-text-align-start',
    to: rawPath.value,
    target: '_blank',
  })
  entries.push({
    label: 'Open in ChatGPT',
    icon: 'i-simple-icons-openai',
    to: `https://chatgpt.com/?hints=search&q=${encodeURIComponent(`Read ${markdownUrl.value} so I can ask questions about it.`)}`,
    target: '_blank',
  })
  entries.push({
    label: 'Open in Claude',
    icon: 'i-simple-icons-anthropic',
    to: `https://claude.ai/new?q=${encodeURIComponent(`Read ${markdownUrl.value} so I can ask questions about it.`)}`,
    target: '_blank',
  })
  return entries
})

async function copyPage() {
  try {
    const markdown = await $fetch<string>(rawPath.value, { responseType: 'text' })
    await navigator.clipboard.writeText(markdown)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1500)
  }
  catch {
    window.open(rawPath.value, '_blank')
  }
}
</script>

<template>
  <div class="flex items-center gap-2">
    <UButton
      :label="copied ? 'Copied Markdown' : 'Copy Markdown'"
      :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
      color="neutral"
      variant="soft"
      size="sm"
      :ui="{ leadingIcon: 'size-3.5' }"
      @click="copyPage"
    />
    <UDropdownMenu
      :items="items"
      :content="{ align: 'start', side: 'bottom', sideOffset: 8 }"
    >
      <UButton
        label="Open"
        trailing-icon="i-lucide-chevron-down"
        color="neutral"
        variant="soft"
        size="sm"
        :ui="{ trailingIcon: 'size-3.5' }"
      />
    </UDropdownMenu>
  </div>
</template>
