<script setup lang="ts">
const navigation = inject<Ref<Array<{ path?: string }>>>('navigation')

const items = computed(() => sortNavigation(navigation?.value || []))
</script>

<template>
  <UContentNavigation
    :collapsible="false"
    :highlight="true"
    highlight-color="primary"
    variant="link"
    :navigation="items"
  />
</template>
