<script setup lang="ts">
import { ref } from 'vue'
import CommentsIcon from './CommentsIcon.vue'
import type { CommentIconName } from './comments-demo-types'

const props = defineProps<{
  label: string
  icon: CommentIconName
  state: { count: number; mine: boolean }
}>()

const emit = defineEmits<{
  toggle: []
}>()

const pulse = ref(0)
const delta = ref<1 | -1>(1)

function handleClick() {
  delta.value = props.state.mine ? -1 : 1
  pulse.value += 1
  emit('toggle')
}
</script>

<template>
  <button
    type="button"
    class="cd-reaction"
    :aria-pressed="state.mine"
    :aria-label="`${label}, ${state.count} ${state.count === 1 ? 'reaction' : 'reactions'}`"
    @click="handleClick"
  >
    <span
      :key="`icon-${pulse}`"
      :class="pulse > 0 ? 'cd-reaction-icon cd-pop' : 'cd-reaction-icon'"
      aria-hidden="true"
    >
      <CommentsIcon :name="icon" class="cd-icon" />
    </span>
    <span
      :key="`count-${pulse}`"
      :class="pulse > 0 ? 'cd-reaction-count cd-pop' : 'cd-reaction-count'"
    >
      {{ state.count }}
    </span>
    <template v-if="pulse > 0">
      <span :key="`ring-${pulse}`" class="cd-reaction-ring" aria-hidden="true" />
      <span :key="`float-${pulse}`" class="cd-reaction-float" aria-hidden="true">
        {{ delta > 0 ? '+1' : '−1' }}
      </span>
    </template>
  </button>
</template>
