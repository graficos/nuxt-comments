export type CommentIconName =
  | 'heart'
  | 'flame'
  | 'smile'
  | 'sparkles'
  | 'eyes'
  | 'reply'
  | 'send'
  | 'plus'

export type ReactionId = 'love' | 'fire' | 'laugh' | 'party' | 'eyes'

export type ReactionCount = { count: number; mine: boolean }

export type CommentNode = {
  id: string
  author: string
  time: string
  body: string
  local?: boolean
  reactions: Partial<Record<ReactionId, ReactionCount>>
  replies: CommentNode[]
}
