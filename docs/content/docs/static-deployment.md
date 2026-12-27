---
title: Static deployments & standalone comments Worker
description: Deploy a static frontend and run the comments backend as an independent Cloudflare Worker.
---

You can deploy `@graficos/nuxt-comments` in two ways, depending on whether your frontend also runs the comments backend:

- **Single Nuxt app**: one Nuxt app serves both your pages and the comments API. Follow [Cloudflare & D1](./cloudflare-d1.md).
- **Static site and standalone comments Worker**: your frontend is deployed as static assets, and the comments backend runs separately as an independent Cloudflare Worker. The Worker is a second Nuxt application that provides the comments API, authentication (Better Auth) and database access (D1). You deploy it on its own, and any website can consume it. This page covers this setup; the examples follow the graficos.net configuration.

```text
https://example.com
┌──────────────────────────────┐
│ Static site (assets only)    │
│ prerendered pages + comments │
└──────────────┬───────────────┘
               │ /api/_comments/*, /api/auth/* (route, or CORS to a separate origin)
               ▼
┌──────────────────────────────┐
│ Comments Worker (Nuxt)       │
│ comments API + Better Auth   │
└──────────────┬───────────────┘
               ▼
        Cloudflare D1
```

## Same-origin route (recommended)

Mount the comments Worker on the same origin as the site with a Cloudflare route. Routes take precedence over the static site on the zone, so `/api/_comments/*` and `/api/auth/*` reach the comments Worker. Session cookies stay same-origin, and you do not need CORS or an `apiBase` change.

The static site prerenders every page and deploys only `.output/public`. `useComments` skips the server fetch during prerender and loads the first page on the client after hydration. The module still registers its server handlers in the static app, but the static deployment has no server runtime.

### Static site

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@graficos/nuxt-comments'],
  // Dev only: proxy /api to the comments Worker on port 1338.
  $development: {
    routeRules: {
      '/api/**': { proxy: 'http://localhost:1338/api/**' },
    },
  },
})
```

The module registers its own `/api/_comments` handlers in every Nuxt app that loads it. In dev, `nitro.devProxy` does not override those handlers. A `routeRules` proxy does.

Create the client auth config in the static site:

```ts
// app/auth.config.ts
import { defineClientAuth } from '@nuxtjs/better-auth/config'

export default defineClientAuth({})
```

`@nuxtjs/better-auth` is added by the module and scaffolds missing auth files with email/password enabled. In a split setup, create the client config in the static site and the server config in the comments Worker. Both Nuxt apps need `app/auth.config.ts`; the comments Worker also needs `server/auth.config.ts` for providers and Better Auth settings.

Set `NUXT_PUBLIC_SITE_URL` (or `runtimeConfig.public.siteUrl`) to the site origin in both apps: `http://localhost:1337` in dev and `https://example.com` in production. The comments Worker may listen on another port in dev, but the browser origin stays the site origin through the proxy. Register OAuth callbacks at the site origin, for example `https://example.com/api/auth/callback/github`.

### Comments Worker

```ts
// comments/nuxt.config.ts
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  modules: ['@graficos/nuxt-comments', 'nitro-cloudflare-dev'],
  nitro: {
    cloudflareDev: {
      configPath: fileURLToPath(new URL('./wrangler.json', import.meta.url)),
      persistDir: fileURLToPath(new URL('./.wrangler/state/v3', import.meta.url)),
    },
  },
  $production: {
    nitro: {
      preset: 'cloudflare-module',
    },
  },
  comments: {
    database: { binding: 'DB' },
    auth: { database: { binding: 'DB' } },
  },
})
```

The absolute `cloudflareDev` paths point at the Worker's Wrangler file and local D1 state when you run commands from the repository root. The `$production` block sets the Nitro 3 `cloudflare-module` preset for builds only; dev runs on Node with `nitro-cloudflare-dev`. See [Nitro 3 and Nuxt 4.7 compatibility](./cloudflare-d1.md#nitro-3-and-nuxt-47-compatibility).

Deploy the comments Worker with a Wrangler file that sets `main`, `compatibility_flags` and the D1 binding, and mounts it with a route for the site zone. [Bind it in your Wrangler configuration](./cloudflare-d1.md#2-bind-it-in-your-wrangler-configuration) shows the JSONC example for this layout.

The static site uses an assets-only Wrangler file like graficos.net:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "example-site",
  "compatibility_date": "2026-08-14",
  "assets": {
    "directory": "./.output/public/",
    "not_found_handling": "404-page",
  },
}
```

## Separate origin

If you do not use a Cloudflare route, run the comments Worker on its own origin, such as `https://comments.example.com`.

- In the static site, set `comments.apiBase` (or `NUXT_PUBLIC_COMMENTS_API_BASE`) to `https://comments.example.com/api/_comments`.
- Allow the site origin with CORS headers that permit credentials, and answer preflight requests.
- Configure the Better Auth client `baseURL` (with `defineClientAuth`) and the server trusted origins for the API origin.
- Requests send credentials (`credentials: 'include'`). A subdomain of the same site, such as `comments.example.com`, keeps the default `SameSite=Lax` cookies working. A different site needs `SameSite=None` and `Secure` cookies.

See [Separate API host](./configuration.md#separate-api-host) for the option and header details.
