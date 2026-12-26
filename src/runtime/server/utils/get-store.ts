import type { H3Event } from 'h3'
import type { D1Database } from '@cloudflare/workers-types'
import { useRuntimeConfig } from '#imports'
import { D1CommentsStore } from '../repositories/d1-comments-store'
import type { CommentsStore } from '../repositories/comments-store'

interface CloudflareRuntime {
  env?: Record<string, unknown>
}

interface CloudflareEvent {
  context?: { cloudflare?: CloudflareRuntime }
  req?: { runtime?: { cloudflare?: CloudflareRuntime } }
}

function getCloudflareEnv(event: H3Event): Record<string, unknown> | undefined {
  const cloudflareEvent = event as unknown as CloudflareEvent
  return cloudflareEvent.context?.cloudflare?.env
    ?? cloudflareEvent.req?.runtime?.cloudflare?.env
    ?? (globalThis as { __env__?: Record<string, unknown> }).__env__
}

/**
 * Resolve the configured D1 binding from the request's Cloudflare
 * context and return a `D1CommentsStore` instance.
 *
 * The binding name is configurable via `comments.database.binding`
 * (module option) → `runtimeConfig.comments.databaseBinding` (runtime).
 *
 * Nuxt exposes Cloudflare bindings on `event.context.cloudflare.env` on Nitro 2
 * and NuxtHub, and on `event.req.runtime.cloudflare.env` on Nitro 3.
 */
export function getCommentsStore(event: H3Event): CommentsStore {
  const config = useRuntimeConfig(event)
  const bindingName = config.comments?.databaseBinding ?? 'DB'
  const env = getCloudflareEnv(event)
  const db = env?.[bindingName]
  if (!db) {
    throw new Error(
      `[nuxt-comments] D1 binding "${bindingName}" not found on the Cloudflare runtime env. `
      + 'Make sure that the Cloudflare Nitro preset is active and the binding is configured in your Wrangler file.',
    )
  }
  return new D1CommentsStore(db as D1Database)
}
