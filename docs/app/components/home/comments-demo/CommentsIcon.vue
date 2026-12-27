<script setup lang="ts">
import type { CommentIconName } from './comments-demo-types'

defineProps<{
  name: CommentIconName
  class?: string
}>()
</script>

<template>
  <svg
    v-if="name === 'heart'"
    viewBox="0 0 24 24"
    :class="$props.class"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M12 20.5C9.5 18.7 3 13.7 3 8.8 3 6.1 5.1 4 7.8 4c1.6 0 3.2.8 4.2 2.2C13 4.8 14.6 4 16.2 4 18.9 4 21 6.1 21 8.8c0 4.9-6.5 9.9-9 11.7Z"
      fill="currentColor"
    />
  </svg>
  <svg
    v-else-if="name === 'flame'"
    viewBox="0 0 24 24"
    :class="$props.class"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
  <svg
    v-else-if="name === 'smile'"
    viewBox="0 0 24 24"
    :class="$props.class"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <path d="M9 9h.01M15 9h.01" />
  </svg>
  <svg
    v-else-if="name === 'sparkles'"
    viewBox="0 0 24 24"
    :class="$props.class"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 2.5 13.7 8 19 10l-5.3 2L12 17.5 10.3 12 5 10l5.3-2L12 2.5Z" />
    <path d="M19 15.5 19.8 18l2.2.8-2.2.8-.8 2.4-.8-2.4-2.2-.8 2.2-.8.8-2.5Z" />
  </svg>
  <svg
    v-else-if="name === 'eyes'"
    viewBox="0 0 24 24"
    :class="$props.class"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
  <svg
    v-else-if="name === 'reply'"
    viewBox="0 0 24 24"
    :class="$props.class"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M9 17l-5-5 5-5" />
    <path d="M4 12h10a6 6 0 0 1 6 6v1" />
  </svg>
  <svg
    v-else-if="name === 'send'"
    viewBox="0 0 24 24"
    :class="$props.class"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M22 2 11 13" />
    <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
  </svg>
  <svg
    v-else
    viewBox="0 0 24 24"
    :class="$props.class"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
</template>
