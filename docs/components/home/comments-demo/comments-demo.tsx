'use client';

import {
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import './comments-demo.css';

type IconProps = { className?: string };

function IconHeart({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        d="M12 20.5C9.5 18.7 3 13.7 3 8.8 3 6.1 5.1 4 7.8 4c1.6 0 3.2.8 4.2 2.2C13 4.8 14.6 4 16.2 4 18.9 4 21 6.1 21 8.8c0 4.9-6.5 9.9-9 11.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconFlame({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function IconSmile({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <path d="M9 9h.01M15 9h.01" />
    </svg>
  );
}

function IconSparkles({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 2.5 13.7 8 19 10l-5.3 2L12 17.5 10.3 12 5 10l5.3-2L12 2.5Z" />
      <path d="M19 15.5 19.8 18l2.2.8-2.2.8-.8 2.4-.8-2.4-2.2-.8 2.2-.8.8-2.5Z" />
    </svg>
  );
}

function IconEyes({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconReply({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9 17l-5-5 5-5" />
      <path d="M4 12h10a6 6 0 0 1 6 6v1" />
    </svg>
  );
}

function IconSend({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </svg>
  );
}

function IconPlus({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

const BASE_REACTIONS = ['love', 'fire', 'laugh'] as const;
const EXTRA_REACTIONS = ['party', 'eyes'] as const;

type BaseReactionId = (typeof BASE_REACTIONS)[number];
type ExtraReactionId = (typeof EXTRA_REACTIONS)[number];
type ReactionId = BaseReactionId | ExtraReactionId;

const REACTIONS: Record<ReactionId, { label: string; Icon: (props: IconProps) => ReactNode }> = {
  love: { label: 'Love', Icon: IconHeart },
  fire: { label: 'Fire', Icon: IconFlame },
  laugh: { label: 'Laugh', Icon: IconSmile },
  party: { label: 'Party', Icon: IconSparkles },
  eyes: { label: 'Eyes', Icon: IconEyes },
};

type ReactionCount = { count: number; mine: boolean };

type CommentNode = {
  id: string;
  author: string;
  time: string;
  body: string;
  local?: boolean;
  reactions: Partial<Record<ReactionId, ReactionCount>>;
  replies: CommentNode[];
};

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
];

function findComment(node: CommentNode, id: string): CommentNode | undefined {
  if (node.id === id) return node;
  for (const reply of node.replies) {
    const found = findComment(reply, id);
    if (found) return found;
  }
  return undefined;
}

function updateComment(
  node: CommentNode,
  id: string,
  updater: (comment: CommentNode) => CommentNode,
): CommentNode {
  if (node.id === id) return updater(node);
  return {
    ...node,
    replies: node.replies.map((reply) => updateComment(reply, id, updater)),
  };
}

function countReplies(node: CommentNode): number {
  return node.replies.reduce((total, reply) => total + 1 + countReplies(reply), 0);
}

function ReactionButton({
  reactionId,
  state,
  onToggle,
}: {
  reactionId: ReactionId;
  state: ReactionCount;
  onToggle: () => void;
}) {
  const { label, Icon } = REACTIONS[reactionId];
  const [pulse, setPulse] = useState(0);
  const [delta, setDelta] = useState<1 | -1>(1);

  function handleClick() {
    setDelta(state.mine ? -1 : 1);
    setPulse((value) => value + 1);
    onToggle();
  }

  return (
    <button
      type="button"
      className="cd-reaction"
      aria-pressed={state.mine}
      aria-label={`${label}, ${state.count} ${state.count === 1 ? 'reaction' : 'reactions'}`}
      onClick={handleClick}
    >
      <span
        key={`icon-${pulse}`}
        className={pulse > 0 ? 'cd-reaction-icon cd-pop' : 'cd-reaction-icon'}
        aria-hidden="true"
      >
        <Icon className="cd-icon" />
      </span>
      <span
        key={`count-${pulse}`}
        className={pulse > 0 ? 'cd-reaction-count cd-pop' : 'cd-reaction-count'}
      >
        {state.count}
      </span>
      {pulse > 0 && (
        <>
          <span key={`ring-${pulse}`} className="cd-reaction-ring" aria-hidden="true" />
          <span key={`float-${pulse}`} className="cd-reaction-float" aria-hidden="true">
            {delta > 0 ? '+1' : '−1'}
          </span>
        </>
      )}
    </button>
  );
}

function CommentItem({
  comment,
  depth,
  reactionTargetId,
  replyTargetId,
  onSelectReaction,
  onSelectReply,
}: {
  comment: CommentNode;
  depth: number;
  reactionTargetId: string;
  replyTargetId: string;
  onSelectReaction: (id: string) => void;
  onSelectReply: (id: string) => void;
}) {
  return (
    <article
      className={[
        'cd-comment',
        depth === 0 ? 'cd-comment-root' : 'cd-reply',
        comment.local ? 'cd-enter' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-react-target={reactionTargetId === comment.id}
    >
      <div className="cd-comment-head">
        <span className="cd-avatar" aria-hidden="true">
          {comment.author.slice(0, 1)}
        </span>
        <div className="cd-comment-meta">
          <span className="cd-author">{comment.author}</span>
          <span className="cd-time">{comment.time}</span>
        </div>
      </div>
      <p className="cd-comment-body">{comment.body}</p>
      <div className="cd-comment-actions">
        <button
          type="button"
          className="cd-action"
          aria-pressed={reactionTargetId === comment.id}
          aria-label={`React to ${comment.author}'s comment`}
          onClick={() => onSelectReaction(comment.id)}
        >
          <IconHeart className="cd-icon-sm" />
          React
        </button>
        <button
          type="button"
          className="cd-action"
          aria-pressed={replyTargetId === comment.id}
          aria-label={`Reply to ${comment.author}`}
          onClick={() => onSelectReply(comment.id)}
        >
          <IconReply className="cd-icon-sm" />
          Reply
        </button>
      </div>
      {comment.replies.length > 0 && (
        <div className="cd-replies">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              reactionTargetId={reactionTargetId}
              replyTargetId={replyTargetId}
              onSelectReaction={onSelectReaction}
              onSelectReply={onSelectReply}
            />
          ))}
        </div>
      )}
    </article>
  );
}

export function CommentsDemo() {
  const uid = useId();
  const demoHeadingId = `${uid}-demo-heading`;
  const composerLabelId = `${uid}-composer-label`;
  const commentFieldId = `${uid}-comment`;
  const threadHeadingId = `${uid}-thread-heading`;
  const replyLabelId = `${uid}-reply-label`;
  const replyFieldId = `${uid}-reply`;
  const reactionsHeadingId = `${uid}-reactions-heading`;
  const pickerId = `${uid}-reaction-picker`;

  const [threads, setThreads] = useState<CommentNode[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState(INITIAL_THREADS[0].id);
  const [reactionTargetId, setReactionTargetId] = useState(INITIAL_THREADS[0].id);
  const [replyTargetId, setReplyTargetId] = useState(INITIAL_THREADS[0].id);
  const [commentText, setCommentText] = useState('');
  const [replyText, setReplyText] = useState('');
  const [status, setStatus] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const nextLocalId = useRef(1);
  const replyInputRef = useRef<HTMLTextAreaElement>(null);
  const addReactionButtonRef = useRef<HTMLButtonElement>(null);

  const activeThread = threads.find((thread) => thread.id === activeThreadId) ?? threads[0];
  const reactionTarget = findComment(activeThread, reactionTargetId) ?? activeThread;
  const replyTarget = findComment(activeThread, replyTargetId) ?? activeThread;

  const visibleReactions: ReactionId[] = [
    ...BASE_REACTIONS,
    ...EXTRA_REACTIONS.filter((id) => id in reactionTarget.reactions),
  ];
  const availableExtras = EXTRA_REACTIONS.filter((id) => !(id in reactionTarget.reactions));

  function announce(message: string) {
    setStatus(message);
  }

  function selectThread(thread: CommentNode) {
    setActiveThreadId(thread.id);
    setReactionTargetId(thread.id);
    setReplyTargetId(thread.id);
    setPickerOpen(false);
  }

  function selectReactionTarget(id: string) {
    setReactionTargetId(id);
    setPickerOpen(false);
  }

  function selectReplyTarget(id: string) {
    setReplyTargetId(id);
    replyInputRef.current?.focus();
  }

  function handleCommentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = commentText.trim();
    if (!body) return;

    const id = `local-${nextLocalId.current++}`;
    const node: CommentNode = {
      id,
      author: 'You',
      time: 'just now',
      body,
      local: true,
      reactions: {},
      replies: [],
    };
    setThreads((current) => [...current, node]);
    setActiveThreadId(id);
    setReactionTargetId(id);
    setReplyTargetId(id);
    setCommentText('');
    setPickerOpen(false);
    announce('Comment posted.');
  }

  function handleReplySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = replyText.trim();
    if (!body) return;

    const id = `local-${nextLocalId.current++}`;
    const parentId = replyTarget.id;
    const parentAuthor = replyTarget.author;
    const node: CommentNode = {
      id,
      author: 'You',
      time: 'just now',
      body,
      local: true,
      reactions: {},
      replies: [],
    };
    setThreads((current) =>
      current.map((thread) =>
        updateComment(thread, parentId, (comment) => ({
          ...comment,
          replies: [...comment.replies, node],
        })),
      ),
    );
    setReplyText('');
    setReactionTargetId(id);
    announce(`Reply to ${parentAuthor} posted.`);
  }

  function toggleReaction(reactionId: ReactionId) {
    const targetId = reactionTarget.id;
    const wasMine = reactionTarget.reactions[reactionId]?.mine ?? false;
    setThreads((current) =>
      current.map((thread) =>
        updateComment(thread, targetId, (comment) => {
          const previous = comment.reactions[reactionId] ?? { count: 0, mine: false };
          const mine = !previous.mine;
          const count = Math.max(0, previous.count + (mine ? 1 : -1));
          return {
            ...comment,
            reactions: { ...comment.reactions, [reactionId]: { count, mine } },
          };
        }),
      ),
    );
    const label = REACTIONS[reactionId].label;
    announce(`${label} reaction ${wasMine ? 'removed' : 'added'}.`);
  }

  function addReaction(reactionId: ExtraReactionId) {
    const targetId = reactionTarget.id;
    setThreads((current) =>
      current.map((thread) =>
        updateComment(thread, targetId, (comment) => {
          const previous = comment.reactions[reactionId] ?? { count: 0, mine: false };
          return {
            ...comment,
            reactions: {
              ...comment.reactions,
              [reactionId]: { count: previous.count + 1, mine: true },
            },
          };
        }),
      ),
    );
    setPickerOpen(false);
    announce(`${REACTIONS[reactionId].label} reaction added.`);
    addReactionButtonRef.current?.focus();
  }

  function handleReactionsKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && pickerOpen) {
      event.stopPropagation();
      setPickerOpen(false);
      addReactionButtonRef.current?.focus();
    }
  }

  return (
    <section className="cd-demo" aria-labelledby={demoHeadingId}>
      <h2 id={demoHeadingId} className="sr-only">
        Interactive comments demo
      </h2>

      <noscript
        dangerouslySetInnerHTML={{
          __html:
            '<style>.cd-frame{display:none}</style><img class="cd-fallback" src="/illustrations/comments-demo.svg" alt="Illustration of a comment composer, reactions bar and reply thread." width="860" height="440" />',
        }}
      />

      <div className="cd-frame">
        <div className="cd-hatch cd-hatch-top" aria-hidden="true" />
        <div className="cd-hatch cd-hatch-bottom" aria-hidden="true" />

        <div className="cd-grid">
          <div className="cd-col">
            <form
              className="cd-panel cd-composer"
              aria-labelledby={composerLabelId}
              onSubmit={handleCommentSubmit}
            >
              <div className="cd-composer-head">
                <span className="cd-avatar" aria-hidden="true">
                  Y
                </span>
                <div className="cd-comment-meta">
                  <span className="cd-author">You</span>
                  <span className="cd-time">just now</span>
                </div>
                <span className="cd-demo-badge">live demo</span>
              </div>
              <label id={composerLabelId} htmlFor={commentFieldId} className="cd-field-label">
                Add a comment
              </label>
              <textarea
                id={commentFieldId}
                name="comment"
                className="cd-input"
                rows={3}
                required
                maxLength={240}
                placeholder="Share a thought…"
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
              />
              <div className="cd-composer-foot">
                <span className="cd-hint">plain text · 240 max</span>
                <button type="submit" className="cd-post-btn">
                  Post comment
                </button>
              </div>
            </form>

            <section
              className="cd-panel cd-reactions"
              aria-labelledby={reactionsHeadingId}
              onKeyDown={handleReactionsKeyDown}
            >
              <div className="cd-reactions-head">
                <h3 id={reactionsHeadingId} className="cd-panel-title">
                  Reactions
                </h3>
                <span className="cd-reactions-target">on {reactionTarget.author}</span>
              </div>
              <div
                className="cd-reaction-list"
                role="group"
                aria-label={`Reactions on ${reactionTarget.author}'s comment`}
              >
                {visibleReactions.map((reactionId) => (
                  <ReactionButton
                    key={`${reactionTarget.id}-${reactionId}`}
                    reactionId={reactionId}
                    state={reactionTarget.reactions[reactionId] ?? { count: 0, mine: false }}
                    onToggle={() => toggleReaction(reactionId)}
                  />
                ))}
                <button
                  ref={addReactionButtonRef}
                  type="button"
                  className="cd-reaction cd-reaction-add"
                  aria-label="Add reaction"
                  aria-expanded={pickerOpen}
                  aria-controls={pickerId}
                  onClick={() => setPickerOpen((open) => !open)}
                >
                  <IconPlus className="cd-icon" />
                </button>
              </div>
              {pickerOpen && (
                <div id={pickerId} className="cd-picker cd-enter-fade">
                  {availableExtras.length > 0 ? (
                    availableExtras.map((reactionId) => {
                      const { label, Icon } = REACTIONS[reactionId];
                      return (
                        <button
                          key={reactionId}
                          type="button"
                          className="cd-picker-btn"
                          aria-label={`Add ${label} reaction`}
                          onClick={() => addReaction(reactionId)}
                        >
                          <Icon className="cd-icon" />
                          <span>{label}</span>
                        </button>
                      );
                    })
                  ) : (
                    <span className="cd-picker-empty">All reactions added</span>
                  )}
                </div>
              )}
            </section>
          </div>

          <section className="cd-panel cd-thread" aria-labelledby={threadHeadingId}>
            <div className="cd-panel-head">
              <h3 id={threadHeadingId} className="cd-panel-title">
                Thread
              </h3>
              <span className="cd-panel-meta">
                {countReplies(activeThread)} {countReplies(activeThread) === 1 ? 'reply' : 'replies'}
              </span>
            </div>

            {threads.length > 1 && (
              <div className="cd-thread-tabs" role="group" aria-label="Threads">
                {threads.map((thread) => (
                  <button
                    key={thread.id}
                    type="button"
                    className="cd-thread-tab"
                    aria-pressed={thread.id === activeThread.id}
                    onClick={() => selectThread(thread)}
                  >
                    {thread.author}, {countReplies(thread)} {countReplies(thread) === 1 ? 'reply' : 'replies'}
                  </button>
                ))}
              </div>
            )}

            <div className="cd-thread-scroll">
              <CommentItem
                comment={activeThread}
                depth={0}
                reactionTargetId={reactionTarget.id}
                replyTargetId={replyTarget.id}
                onSelectReaction={selectReactionTarget}
                onSelectReply={selectReplyTarget}
              />
            </div>

            <form className="cd-reply-form" aria-labelledby={replyLabelId} onSubmit={handleReplySubmit}>
              <label id={replyLabelId} htmlFor={replyFieldId} className="cd-reply-label">
                Reply to {replyTarget.author}
              </label>
              <div className="cd-reply-row">
                <textarea
                  ref={replyInputRef}
                  id={replyFieldId}
                  name="reply"
                  className="cd-input cd-reply-input"
                  rows={2}
                  required
                  maxLength={240}
                  placeholder="Write a reply…"
                  value={replyText}
                  onChange={(event) => setReplyText(event.target.value)}
                />
                <button type="submit" className="cd-send-btn">
                  <IconSend className="cd-icon-sm" />
                  Reply
                </button>
              </div>
            </form>
          </section>
        </div>

        <p className="sr-only" role="status">
          {status}
        </p>
      </div>
    </section>
  );
}
