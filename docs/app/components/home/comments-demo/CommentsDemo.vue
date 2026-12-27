<script setup lang="ts">
import { computed, nextTick, ref, useId, type KeyboardEvent as VueKeyboardEvent } from 'vue'
import CommentsCommentItem from './CommentsCommentItem.vue'
import CommentsIcon from './CommentsIcon.vue'
import CommentsReactionButton from './CommentsReactionButton.vue'
import type { CommentIconName, CommentNode, ReactionCount, ReactionId } from './comments-demo-types'
import './comments-demo.css'

const BASE_REACTIONS = ['love', 'fire', 'laugh'] as const
const EXTRA_REACTIONS = ['party', 'eyes'] as const

const REACTIONS: Record<ReactionId, { label: string; icon: CommentIconName }> = {
  love: { label: 'Love', icon: 'heart' },
  fire: { label: 'Fire', icon: 'flame' },
  laugh: { label: 'Laugh', icon: 'smile' },
  party: { label: 'Party', icon: 'sparkles' },
  eyes: { label: 'Eyes', icon: 'eyes' },
}

const INITIAL_THREADS: CommentNode[] = [
  {
    id: 'mara',
    author: 'Mara',
    time: '2h ago',
    body: 'Swapped Disqus for this on my Nuxt blog last week. Plain text, D1 persistence, and I still own the UI — exactly what I wanted.',
    reactions: {
      love: { count: 5, mine: true },
      fire: { count: 2, mine: false },
      laugh: { count: 1, mine: false },
    },
    replies: [
      {
        id: 'priya',
        author: 'Priya',
        time: '1h ago',
        body: 'Same here — reusing the Better Auth session meant zero extra auth wiring.',
        reactions: { love: { count: 2, mine: false } },
        replies: [
          {
            id: 'mara-reply',
            author: 'Mara',
            time: '45m ago',
            body: 'And moderation is just a role check on the server side.',
            reactions: {},
            replies: [],
          },
        ],
      },
      {
        id: 'tom',
        author: 'Tom',
        time: '30m ago',
        body: 'Unstyled components were the selling point for me. Took ten minutes to match our theme.',
        reactions: { fire: { count: 1, mine: false } },
        replies: [],
      },
    ],
  },
  {
    id: 'sam',
    author: 'Sam',
    time: '1h ago',
    body: 'Does this work with a custom store? I want to mirror comments to GitHub Discussions later.',
    reactions: { love: { count: 1, mine: false } },
    replies: [
      {
        id: 'mara-store',
        author: 'Mara',
        time: '55m ago',
        body: 'Yep — implement CommentsStore and inject it in the composition root.',
        reactions: {},
        replies: [],
      },
    ],
  },
]

function findComment(node: CommentNode, id: string): CommentNode | undefined {
  if (node.id === id) return node
  for (const reply of node.replies) {
    const found = findComment(reply, id)
    if (found) return found
  }
  return undefined
}

function updateComment(
  node: CommentNode,
  id: string,
  updater: (comment: CommentNode) => CommentNode,
): CommentNode {
  if (node.id === id) return updater(node)
  return {
    ...node,
    replies: node.replies.map(reply => updateComment(reply, id, updater)),
  }
}

function countReplies(node: CommentNode): number {
  return node.replies.reduce((total, reply) => total + 1 + countReplies(reply), 0)
}

const uid = useId()
const demoHeadingId = `${uid}-demo-heading`
const composerLabelId = `${uid}-composer-label`
const commentFieldId = `${uid}-comment`
const threadHeadingId = `${uid}-thread-heading`
const replyLabelId = `${uid}-reply-label`
const replyFieldId = `${uid}-reply`
const reactionsHeadingId = `${uid}-reactions-heading`
const pickerId = `${uid}-reaction-picker`

const noscriptHtml =
  '<style>.cd-frame{display:none}</style><img class="cd-fallback" src="/illustrations/comments-demo.svg" alt="Illustration of a comment composer, reactions bar and reply thread." width="860" height="440" />'

const threads = ref<CommentNode[]>(structuredClone(INITIAL_THREADS))
const activeThreadId = ref(INITIAL_THREADS[0]!.id)
const reactionTargetId = ref(INITIAL_THREADS[0]!.id)
const replyTargetId = ref(INITIAL_THREADS[0]!.id)
const commentText = ref('')
const replyText = ref('')
const status = ref('')
const pickerOpen = ref(false)
const nextLocalId = ref(1)
const replyInput = ref<HTMLTextAreaElement | null>(null)
const addReactionButton = ref<HTMLButtonElement | null>(null)

const activeThread = computed(() => threads.value.find(thread => thread.id === activeThreadId.value) ?? threads.value[0]!)
const reactionTarget = computed(() => findComment(activeThread.value, reactionTargetId.value) ?? activeThread.value)
const replyTarget = computed(() => findComment(activeThread.value, replyTargetId.value) ?? activeThread.value)

const visibleReactions = computed<ReactionId[]>(() => [
  ...BASE_REACTIONS,
  ...EXTRA_REACTIONS.filter(id => id in reactionTarget.value.reactions),
])

const availableExtras = computed<Array<(typeof EXTRA_REACTIONS)[number]>>(() =>
  EXTRA_REACTIONS.filter(id => !(id in reactionTarget.value.reactions)),
)

function announce(message: string) {
  status.value = message
}

function selectThread(thread: CommentNode) {
  activeThreadId.value = thread.id
  reactionTargetId.value = thread.id
  replyTargetId.value = thread.id
  pickerOpen.value = false
}

function selectReactionTarget(id: string) {
  reactionTargetId.value = id
  pickerOpen.value = false
}

function selectReplyTarget(id: string) {
  replyTargetId.value = id
  nextTick(() => replyInput.value?.focus())
}

function handleCommentSubmit() {
  const body = commentText.value.trim()
  if (!body) return

  const id = `local-${nextLocalId.value++}`
  const node: CommentNode = {
    id,
    author: 'You',
    time: 'just now',
    body,
    local: true,
    reactions: {},
    replies: [],
  }
  threads.value = [...threads.value, node]
  activeThreadId.value = id
  reactionTargetId.value = id
  replyTargetId.value = id
  commentText.value = ''
  pickerOpen.value = false
  announce('Comment posted.')
}

function handleReplySubmit() {
  const body = replyText.value.trim()
  if (!body) return

  const id = `local-${nextLocalId.value++}`
  const parentId = replyTarget.value.id
  const parentAuthor = replyTarget.value.author
  const node: CommentNode = {
    id,
    author: 'You',
    time: 'just now',
    body,
    local: true,
    reactions: {},
    replies: [],
  }
  threads.value = threads.value.map(thread =>
    updateComment(thread, parentId, comment => ({
      ...comment,
      replies: [...comment.replies, node],
    })),
  )
  replyText.value = ''
  reactionTargetId.value = id
  announce(`Reply to ${parentAuthor} posted.`)
}

function toggleReaction(reactionId: ReactionId) {
  const targetId = reactionTarget.value.id
  const wasMine = reactionTarget.value.reactions[reactionId]?.mine ?? false
  threads.value = threads.value.map(thread =>
    updateComment(thread, targetId, (comment) => {
      const previous = comment.reactions[reactionId] ?? { count: 0, mine: false }
      const mine = !previous.mine
      const count = Math.max(0, previous.count + (mine ? 1 : -1))
      return {
        ...comment,
        reactions: { ...comment.reactions, [reactionId]: { count, mine } },
      }
    }),
  )
  const label = REACTIONS[reactionId].label
  announce(`${label} reaction ${wasMine ? 'removed' : 'added'}.`)
}

function addReaction(reactionId: (typeof EXTRA_REACTIONS)[number]) {
  const targetId = reactionTarget.value.id
  threads.value = threads.value.map(thread =>
    updateComment(thread, targetId, (comment) => {
      const previous = comment.reactions[reactionId] ?? { count: 0, mine: false }
      return {
        ...comment,
        reactions: {
          ...comment.reactions,
          [reactionId]: { count: previous.count + 1, mine: true },
        },
      }
    }),
  )
  pickerOpen.value = false
  announce(`${REACTIONS[reactionId].label} reaction added.`)
  nextTick(() => addReactionButton.value?.focus())
}

function handleReactionsKeyDown(event: VueKeyboardEvent) {
  if (event.key === 'Escape' && pickerOpen.value) {
    event.stopPropagation()
    pickerOpen.value = false
    nextTick(() => addReactionButton.value?.focus())
  }
}

function reactionState(reactionId: ReactionId): ReactionCount {
  return reactionTarget.value.reactions[reactionId] ?? { count: 0, mine: false }
}
</script>

<template>
  <section class="cd-demo" :aria-labelledby="demoHeadingId">
    <h2 :id="demoHeadingId" class="sr-only">
      Interactive comments demo
    </h2>

    <noscript v-html="noscriptHtml" />

    <div class="cd-frame">
      <div class="cd-hatch cd-hatch-top" aria-hidden="true" />
      <div class="cd-hatch cd-hatch-bottom" aria-hidden="true" />

      <div class="cd-grid">
        <div class="cd-col">
          <form
            class="cd-panel cd-composer"
            :aria-labelledby="composerLabelId"
            @submit.prevent="handleCommentSubmit"
          >
            <div class="cd-composer-head">
              <span class="cd-avatar" aria-hidden="true">Y</span>
              <div class="cd-comment-meta">
                <span class="cd-author">You</span>
                <span class="cd-time">just now</span>
              </div>
              <span class="cd-demo-badge">live demo</span>
            </div>
            <label :id="composerLabelId" :for="commentFieldId" class="cd-field-label">
              Add a comment
            </label>
            <textarea
              :id="commentFieldId"
              v-model="commentText"
              name="comment"
              class="cd-input"
              rows="3"
              required
              maxlength="240"
              placeholder="Share a thought…"
            />
            <div class="cd-composer-foot">
              <span class="cd-hint">plain text · 240 max</span>
              <button type="submit" class="cd-post-btn">Post comment</button>
            </div>
          </form>

          <section
            class="cd-panel cd-reactions"
            :aria-labelledby="reactionsHeadingId"
            @keydown="handleReactionsKeyDown"
          >
            <div class="cd-reactions-head">
              <h3 :id="reactionsHeadingId" class="cd-panel-title">
                Reactions
              </h3>
              <span class="cd-reactions-target">on {{ reactionTarget.author }}</span>
            </div>
            <div
              class="cd-reaction-list"
              role="group"
              :aria-label="`Reactions on ${reactionTarget.author}'s comment`"
            >
              <CommentsReactionButton
                v-for="reactionId in visibleReactions"
                :key="`${reactionTarget.id}-${reactionId}`"
                :label="REACTIONS[reactionId].label"
                :icon="REACTIONS[reactionId].icon"
                :state="reactionState(reactionId)"
                @toggle="toggleReaction(reactionId)"
              />
              <button
                ref="addReactionButton"
                type="button"
                class="cd-reaction cd-reaction-add"
                aria-label="Add reaction"
                :aria-expanded="pickerOpen"
                :aria-controls="pickerId"
                @click="pickerOpen = !pickerOpen"
              >
                <CommentsIcon name="plus" class="cd-icon" />
              </button>
            </div>
            <div v-if="pickerOpen" :id="pickerId" class="cd-picker cd-enter-fade">
              <template v-if="availableExtras.length > 0">
                <button
                  v-for="reactionId in availableExtras"
                  :key="reactionId"
                  type="button"
                  class="cd-picker-btn"
                  :aria-label="`Add ${REACTIONS[reactionId].label} reaction`"
                  @click="addReaction(reactionId)"
                >
                  <CommentsIcon :name="REACTIONS[reactionId].icon" class="cd-icon" />
                  <span>{{ REACTIONS[reactionId].label }}</span>
                </button>
              </template>
              <span v-else class="cd-picker-empty">All reactions added</span>
            </div>
          </section>
        </div>

        <section class="cd-panel cd-thread" :aria-labelledby="threadHeadingId">
          <div class="cd-panel-head">
            <h3 :id="threadHeadingId" class="cd-panel-title">
              Thread
            </h3>
            <span class="cd-panel-meta">
              {{ countReplies(activeThread) }} {{ countReplies(activeThread) === 1 ? 'reply' : 'replies' }}
            </span>
          </div>

          <div v-if="threads.length > 1" class="cd-thread-tabs" role="group" aria-label="Threads">
            <button
              v-for="thread in threads"
              :key="thread.id"
              type="button"
              class="cd-thread-tab"
              :aria-pressed="thread.id === activeThread.id"
              @click="selectThread(thread)"
            >
              {{ thread.author }}, {{ countReplies(thread) }} {{ countReplies(thread) === 1 ? 'reply' : 'replies' }}
            </button>
          </div>

          <div class="cd-thread-scroll">
            <CommentsCommentItem
              :comment="activeThread"
              :depth="0"
              :reaction-target-id="reactionTarget.id"
              :reply-target-id="replyTarget.id"
              @select-reaction="selectReactionTarget"
              @select-reply="selectReplyTarget"
            />
          </div>

          <form class="cd-reply-form" :aria-labelledby="replyLabelId" @submit.prevent="handleReplySubmit">
            <label :id="replyLabelId" :for="replyFieldId" class="cd-reply-label">
              Reply to {{ replyTarget.author }}
            </label>
            <div class="cd-reply-row">
              <textarea
                :id="replyFieldId"
                ref="replyInput"
                v-model="replyText"
                name="reply"
                class="cd-input cd-reply-input"
                rows="2"
                required
                maxlength="240"
                placeholder="Write a reply…"
              />
              <button type="submit" class="cd-send-btn">
                <CommentsIcon name="send" class="cd-icon-sm" />
                Reply
              </button>
            </div>
          </form>
        </section>
      </div>

      <p class="sr-only" role="status">
        {{ status }}
      </p>
    </div>
  </section>
</template>
