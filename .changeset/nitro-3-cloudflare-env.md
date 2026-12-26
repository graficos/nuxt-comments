---
"@graficos/nuxt-comments": patch
---

Support Nuxt 4.7 and Nitro 3 Cloudflare bindings.

Read D1 bindings from `event.context.cloudflare.env` on Nitro 2 and NuxtHub, or from `event.req.runtime.cloudflare.env` on Nitro 3. The Better Auth D1 provider uses the same lookup. The docs now cover the `cloudflare-module` preset, production-only preset configuration for Nuxt 4.7 dev, and `nitro-cloudflare-dev` paths for subdirectory apps.
