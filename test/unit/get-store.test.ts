import { describe, it, expect } from 'vitest'
import { env } from 'cloudflare:workers'
import type { H3Event } from 'h3'
import { D1CommentsStore } from '../../src/runtime/server/repositories/d1-comments-store'
import { getCommentsStore } from '../../src/runtime/server/utils/get-store'

describe('getCommentsStore', () => {
  it('reads the D1 binding from event.context.cloudflare.env', () => {
    const event = { context: { cloudflare: { env } } } as unknown as H3Event

    expect(getCommentsStore(event)).toBeInstanceOf(D1CommentsStore)
  })

  it('reads the D1 binding from the Nitro 3 event.req.runtime.cloudflare.env', () => {
    const event = { context: {}, req: { runtime: { cloudflare: { env } } } } as unknown as H3Event

    expect(getCommentsStore(event)).toBeInstanceOf(D1CommentsStore)
  })

  it('throws a clear error when the D1 binding is missing', () => {
    const event = { context: {} } as unknown as H3Event

    expect(() => getCommentsStore(event)).toThrow(/D1 binding "DB" not found on the Cloudflare runtime env/)
  })
})
