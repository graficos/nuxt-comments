<script setup lang="ts">
definePageMeta({
  layout: 'docs',
  footer: false,
})

type DocsPage = {
  title?: string
  description?: string
  seo?: { title?: string; description?: string }
  path?: string
  stem?: string
  extension?: string
}

const route = useRoute()
const appConfig = useAppConfig()
const navigation = inject<Ref<Array<{ path: string; title: string; children?: unknown[] }>>>('navigation')

const [{ data: page }, { data: surround }] = await Promise.all([
  useAsyncData(`page-${route.path}`, () => queryCollection('docs').path(route.path).first() as Promise<DocsPage | null>),
  useAsyncData(`surround-${route.path}`, () => queryCollectionItemSurroundings('docs', route.path, {
    fields: ['description'],
  })),
])

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const title = page.value.seo?.title || page.value.title || ''
const description = page.value.seo?.description || page.value.description

useSeo({
  title,
  description,
  type: 'article',
  breadcrumbs: findPageBreadcrumbs(navigation?.value, page.value.path || ''),
})

useSeoMeta({
  twitterTitle: title,
  twitterDescription: description,
})

const github = computed(() => appConfig.github ? appConfig.github : null)

const editLink = computed(() => {
  const value = github.value
  if (!value || typeof value !== 'object' || !value.url) return
  return [
    value.url,
    'edit',
    value.branch,
    value.rootDir,
    'content',
    `${page.value?.stem}.${page.value?.extension}`,
  ].filter(Boolean).join('/')
})
</script>

<template>
  <UPage v-if="page" class="docs-inner">
    <div class="pt-6 md:pt-[72px] xl:pt-14">
      <div class="border-b border-default pb-6">
        <h1 class="font-display text-4xl leading-10 font-black text-highlighted italic">
          {{ page.title }}
        </h1>
        <p v-if="page.description" class="mt-4 mb-0 text-lg text-pretty text-muted">
          {{ page.description }}
        </p>
        <div class="mt-4 flex flex-row items-center gap-2">
          <DocsPageHeaderLinks />
        </div>
      </div>
    </div>

    <UPageBody>
      <div class="nc-prose">
        <ContentRenderer :value="page" />
      </div>

      <USeparator v-if="github">
        <div class="flex items-center gap-2 text-sm text-muted">
          <UButton
            v-if="editLink"
            variant="link"
            color="neutral"
            :to="editLink"
            target="_blank"
            icon="i-lucide-pen"
            :ui="{ leadingIcon: 'size-4' }"
          >
            Edit this page
          </UButton>
          <template v-if="typeof github === 'object' && github.url">
            <span>or</span>
            <UButton
              variant="link"
              color="neutral"
              :to="`${github.url}/issues/new/choose`"
              target="_blank"
              icon="i-lucide-alert-circle"
              :ui="{ leadingIcon: 'size-4' }"
            >
              Report an issue
            </UButton>
          </template>
        </div>
      </USeparator>

      <LazyUContentSurround :surround="surround" hydrate-on-visible />
    </UPageBody>

    <template #right>
      <DocsAsideRight :page="page" />
    </template>
  </UPage>
</template>
