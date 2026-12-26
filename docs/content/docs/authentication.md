---
title: Authentication
description: Better Auth integration, providers and consumer-owned login UI.
---

`@graficos/nuxt-comments` does **not** implement authentication. It consumes the session provided by [`@nuxtjs/better-auth`](https://better-auth.nuxt.dev). This keeps provider coverage open-ended — Google, GitHub, Apple, Discord, email/password, or any other provider Better Auth supports — with no provider-specific code in this package.

## How the dependency works

The module requires `@nuxtjs/better-auth` `>=0.3.19 <1.0.0` and `better-auth` `>=1.7.3 <2`. It declares both packages in `peerDependencies` and declares `@nuxtjs/better-auth` in Nuxt `moduleDependencies`:

1. **`peerDependencies`** — npm/pnpm/yarn normally install peer dependencies automatically.
2. **Nuxt `moduleDependencies`** — Nuxt adds and initializes the Better Auth module automatically. You do **not** have to list `@nuxtjs/better-auth` in `modules` (doing so is harmless).

If your package manager disables peer auto-installation, for example pnpm with `auto-install-peers=false`, install both packages explicitly:

```bash
pnpm add @nuxtjs/better-auth better-auth
```

```ts
export default defineNuxtConfig({
  modules: ["@graficos/nuxt-comments"], // @nuxtjs/better-auth is added via moduleDependencies
  comments: { database: { binding: "DB" } },
});
```

The module never overrides your Better Auth configuration. Better Auth remains the single source of truth for auth.

## Persistence: Better Auth needs a database

`@graficos/nuxt-comments` only **reads** the Better Auth session — it never stores users. But Better Auth itself persists `user`, `session`, `account` and `verification` rows, and it needs somewhere to put them (or an explicit decision to run without persistence).

`@nuxtjs/better-auth` ships two built-in database providers:

| Provider | When it is used | What it does |
| --- | --- | --- |
| `nuxthub` | `@nuxthub/core` is installed **and** `hub.db` is configured | Uses NuxtHub's Drizzle database. |
| `none` | Otherwise (the default) | No database. Better Auth uses its **in-memory adapter** (non-durable). |

If you are not on NuxtHub, `@nuxtjs/better-auth` silently resolves to `none`. This package can add a third provider — **opt-in D1 persistence** — described below.

### No persistence (the default without NuxtHub)

With no database configured, Better Auth falls back to its **in-memory adapter**: users and sessions exist only inside the current server isolate and vanish on restart or when another isolate handles the request. Better Auth can also run fully stateless with **JWE (JSON Web Encryption)** cookie sessions, but that is opt-in (`session.cookieCache.strategy: 'jwe'`) and is not enabled by this module. Either way there is no durable identity store, with hard limits:

- **No email/password** — credentials need persistent storage.
- **No server-side session revocation** (and with the in-memory adapter, sessions are not shared across isolates).
- **No multi-device session management.**
- **OAuth works**, but account state is not durably recorded for audits or admin tooling.

For a comments system this means a user id does not survive beyond the current isolate, and email/password login is unavailable.

### Turnkey D1 persistence (opt-in)

Point Better Auth at a D1 binding:

```ts
export default defineNuxtConfig({
  modules: ["@graficos/nuxt-comments"],
  comments: {
    database: { binding: "DB" },
    auth: { database: { binding: "DB" } }, // enables D1-backed Better Auth
  },
});
```

That registers a D1 database provider with `@nuxtjs/better-auth` through its `better-auth:database:providers` hook. At request time the module hands Better Auth the raw D1 binding, and Better Auth builds its bundled Kysely D1 adapter. **No extra dependency and no `server/auth.config.ts` change is required** — email/password, OAuth account linking, session revocation and multi-device sessions all work.

Then create the auth tables by applying the shipped migration. Wrangler's `migrations_dir` is not recursive, so copy the auth migration into its own folder and apply it with a second Wrangler config whose `migrations_dir` points at that folder:

```bash
cp -r node_modules/@graficos/nuxt-comments/migrations/auth ./migrations-auth

# apply with a config whose D1 binding sets migrations_dir: "./migrations-auth"
npx wrangler d1 migrations apply my-comments --local --config wrangler.auth.jsonc
# add --remote for production
```

The auth migration has its own filename (`0001_better_auth.sql`), so the comments and auth migration sets can share one D1 database. See [cloudflare-d1.md](./cloudflare-d1.md#3-migrations) for a complete Wrangler example.

The D1 binding may be the same as the comments binding (both sets of tables live together) or a separate one. The migration creates `user`, `session`, `account` and `verification`; **Better Auth plugin tables are not included** — add them with `npx auth@latest generate` if you enable plugins.

> **NuxtHub precedence.** If `@nuxthub/core` is installed with `hub.db`, NuxtHub's provider wins and this option is ignored. If you also set `database` in `server/auth.config.ts`, the module's provider takes precedence — don't set both.

### Any other database

Better Auth supports any database through adapters. Follow the official [Custom Database guide](https://better-auth.nuxt.dev/guides/custom-database) and set `database` in `server/auth.config.ts`.

> When NuxtHub **is** installed, the module injects its own `database` and a `database` you set in `defineServerAuth()` is ignored. This path applies when NuxtHub is absent and the opt-in D1 provider is not enabled.

The comments schema deliberately stores **no foreign key** to Better Auth's tables (see [Identity model](#identity-model)), so auth and comments can live in different databases.

## Consumer configuration

Create the standard Better Auth files (the Better Auth module scaffolds them if missing):

```ts
// server/auth.config.ts
import { defineServerAuth } from "@nuxtjs/better-auth/config";

export default defineServerAuth({
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
});
```

```ts
// app/auth.config.ts
import { defineClientAuth } from "@nuxtjs/better-auth/config";

export default defineClientAuth({});
```

`.env`:

```bash
# Generate with: openssl rand -base64 32
NUXT_BETTER_AUTH_SECRET=<at least 32 random characters>
NUXT_PUBLIC_SITE_URL=http://localhost:3000   # required on Cloudflare Workers
GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

OAuth callback URLs are Better Auth's concern, e.g. `https://your-site.com/api/auth/callback/github`. The comments package contains no OAuth credentials and no callback routes.

### Obtaining provider credentials

Both providers redirect back through Better Auth at `/api/auth/callback/<provider>`, so register that exact URL with the provider. Credentials are only needed for the providers you enable — email/password needs none.

**GitHub**

1. GitHub -> **Settings** -> **Developer settings** -> **OAuth Apps** -> **New OAuth App**.
2. Homepage URL: `http://localhost:3000`. Authorization callback URL: `http://localhost:3000/api/auth/callback/github`.
3. Copy the **Client ID**, then **Generate a new client secret**.
4. Set `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`.
5. For production, create a second OAuth app (or update the callback URL) with `https://your-site.com/api/auth/callback/github`.

**Google**

1. Google Cloud Console -> **APIs & Services** -> **OAuth consent screen**: configure an External app (test mode is fine for local dev) and add your account as a test user.
2. **APIs & Services** -> **Credentials** -> **Create credentials** -> **OAuth client ID** -> **Web application**.
3. Authorized JavaScript origins: `http://localhost:3000` (add your production origin later).
4. Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`.
5. Copy the **Client ID** and **Client secret** into `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.

## What the comments module uses

Server-side, the API reads the session via the `getUserSession(event)` Nitro helper:

```ts
// src/runtime/server/services/auth.ts (package internal)
const session = await getUserSession(event);
if (!session?.user) return null;
return {
  id: session.user.id,
  name: session.user.name ?? null,
  image: session.user.image ?? null,
  role: session.user.role ?? null, // server-only; used for moderation
};
```

Client-side, `useCommentsSession()` wraps Better Auth's `useUserSession()` and `useAuthClient()`:

```ts
const { user, status, loggedIn, ready, signIn, signOut } = useCommentsSession();
await signIn("github"); // provider name is consumer-owned
```

Reads are public. Creating, editing, deleting, replying and reacting all require an authenticated session.

## Moderation & admin role

The only moderation capability in this package is **erasing a user's data**
(`DELETE /api/_comments/users/:userId`, see [privacy.md](./privacy.md)). A caller
is allowed when they are the user themself **or** a moderator whose role — read
from the Better Auth **server** session — matches `comments.auth.adminRole`
(default `'admin'`).

The package never grants, stores, or infers a role. It only reads
`session.user.role`, which Better Auth sets. Authority is never accepted from the
request body or headers, and the admin role name lives in server-only runtime
config, so it is never shipped to the client.

### How a user becomes an admin

Roles come from Better Auth's [admin plugin](https://www.better-auth.com/docs/plugins/admin):

1. **Enable the plugin.** Add it to the server auth config and the client:

   ```ts
   // server/auth.config.ts
   import { defineServerAuth } from '@nuxtjs/better-auth/config';
   import { admin } from 'better-auth/plugins';

   export default defineServerAuth({
     plugins: [admin()],
   });
   ```

   ```ts
   // app/auth.config.ts
   import { defineClientAuth } from '@nuxtjs/better-auth/config';
   import { adminClient } from 'better-auth/client/plugins';

   export default defineClientAuth({
     plugins: [adminClient()],
   });
   ```

2. **Apply the plugin schema** so `user.role` exists (`npx auth migrate`, or
   `npx auth generate` if you manage migrations yourself).

3. **Create or promote the first admin.** Any one of:

   ```bash
   # create a brand-new admin user
   npx auth@latest create-admin --email admin@example.com --name "Admin" --role admin
   ```

   ```ts
   // or promote an existing user, server-side
   await auth.api.setRole({
     body: { userId, role: 'admin' },
     headers: await headers(),
   });
   ```

   Or list user ids in the plugin's `adminUserIds` option.

4. **Match the role name.** `comments.auth.adminRole` must equal the role string
   Better Auth puts on `session.user.role` (default `'admin'`). For custom role
   names (`superadmin`, …) define them via the plugin's access control and set
   `adminRole` to match. If you never configure roles, `role` is `null` and the
   endpoint fails closed — only self-erasure is allowed.

## Identity model

- Comments are associated with the **Better Auth user id** (`comments.userId`). No `siteId`, no duplicate of Better Auth's user/session/account tables.
- **Email is not required** and is never used as an identity key.
- The author's **display name and avatar are snapshotted** onto the comment row at creation time (`authorName`, `authorImage`). This decouples reads from the auth backend and keeps the store backend-agnostic. When a user is deleted, these snapshots are nulled and the UI renders `[deleted author]`.
- One local user can link multiple providers over time — that is Better Auth's account model, which the comments schema does not duplicate.

## Login UI is yours

The package ships **no provider logos, assets, or brand-specific markup**. `CommentAuth` (or the `#login` slot on `<NuxtComments>`) exposes a generic sign-in action:

```vue
<Comments resource="/blog/my-post" :providers="['github', 'google']">
  <template #login="{ signIn, providers }">
    <div class="my-login">
      <p>Sign in to join the discussion</p>
      <button
        v-for="provider in providers"
        :key="provider"
        @click="signIn(provider)"
      >
        Continue with {{ provider }}
      </button>
    </div>
  </template>
</Comments>
```

The default rendering is intentionally text-only and unstyled. See [components.md](./components.md) for the full slot API.
