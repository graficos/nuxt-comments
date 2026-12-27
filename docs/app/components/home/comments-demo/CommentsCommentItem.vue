<script setup lang="ts">
import CommentsIcon from './CommentsIcon.vue'
import type { CommentNode } from './comments-demo-types'

defineOptions({ name: 'CommentsCommentItem' })

defineProps<{
  comment: CommentNode
  depth: number
  reactionTargetId: string
  replyTargetId: string
}>()

const emit = defineEmits<{
  selectReaction: [id: string]
  selectReply: [id: string]
}>()
</script>

<template>
  <article
    :class="[
      'cd-comment',
      depth === 0 ? 'cd-comment-root' : 'cd-reply',
      comment.local ? 'cd-enter' : '',
    ].filter(Boolean).join(' ')"
    :data-react-target="reactionTargetId === comment.id"
  >
    <div class="cd-comment-head">
      <span class="cd-avatar" aria-hidden="true">
        {{ comment.author.slice(0, 1) }}
      </span>
      <div class="cd-comment-meta">
        <span class="cd-author">{{ comment.author }}</span>
        <span class="cd-time">{{ comment.time }}</span>
      </div>
    </div>
    <p class="cd-comment-body">{{ comment.body }}</p>
    <div class="cd-comment-actions">
      <button
        type="button"
        class="cd-action"
        :aria-pressed="reactionTargetId === comment.id"
        :aria-label="`React to ${comment.author}'s comment`"
        @click="emit('selectReaction', comment.id)"
      >
        <CommentsIcon name="heart" class="cd-icon-sm" />
        React
      </button>
      <button
        type="button"
        class="cd-action"
        :aria-pressed="replyTargetId === comment.id"
        :aria-label="`Reply to ${comment.author}`"
        @click="emit('selectReply', comment.id)"
      >
        <CommentsIcon name="reply" class="cd-icon-sm" />
        Reply
      </button>
    </div>
    <div v-if="comment.replies.length > 0" class="cd-replies">
      <CommentsCommentItem
        v-for="reply in comment.replies"
        :key="reply.id"
        :comment="reply"
        :depth="depth + 1"
        :reaction-target-id="reactionTargetId"
        :reply-target-id="replyTargetId"
        @select-reaction="emit('selectReaction', $event)"
        @select-reply="emit('selectReply', $event)"
      />
    </div>
  </article>
</template>
