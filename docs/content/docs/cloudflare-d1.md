---
title: Cloudflare & D1
description: Database creation, Wrangler binding, local development, migrations and production.
---

The MVP persistence backend is **Cloudflare D1**. `@graficos/nuxt-comments` only needs the **binding name** — it never provisions infrastructure, creates databases, or assumes a binding called `DB`.

## 1. Create a D1 database

```bash
npx wrangler d1 create my-comments
```

Wrangler prints the binding snippet and offers to add it to your Wrangler file. You can also create the database from the Cloudflare dashboard: **Workers & Pages → D1 SQL database → Create**.

## 2. Bind it in your Wrangler configuration

A working Cloudflare Worker configuration also needs `main`, `compatibility_flags: ["nodejs_compat"]` and, for a separate comments Worker, a route. The examples below follow the setups used by graficos.net and flipthecoin.app.

JSONC (`wrangler.jsonc` / `wrangler.json`) for a separate comments Worker like graficos.net (see [Static deployments & standalone comments Worker](./static-deployment.md)):

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "example-comments",
  "compatibility_date": "2026-08-14",
  "compatibility_flags": ["nodejs_compat"],
  "main": "./.output/server/index.mjs",
  "routes": [
    {
      "pattern": "example.com/api/*",
      "zone_name": "example.com",
    },
  ],
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "example-comments",
      "database_id": "<database-uuid>",
      "migrations_dir": "./migrations",
      // "preview_database_id": "<optional-preview-uuid>",
    },
  ],
}
```

TOML (`wrangler.toml`) for a single Worker that serves the site and API like flipthecoin.app:

```toml
name = "example-app"
compatibility_date = "2026-08-14"
compatibility_flags = ["nodejs_compat"]
main = ".output/server/index.mjs"
assets = { directory = ".output/public", binding = "ASSETS" }

[[d1_databases]]
binding = "DB"
database_name = "example-comments"
database_id = "<database-uuid>"
migrations_dir = "./migrations"

[vars]
NUXT_PUBLIC_SITE_URL = "https://example.com"
```

The **binding name** (`DB`) is what your Worker sees as `env.DB`. Set the same name in the module:

```ts
export default defineNuxtConfig({
  comments: {
    database: {
      binding: "DB", // must match the `binding` value in your Wrangler file
    },
  },
});
```

The `wrangler.auth.jsonc` file from the migration workflow is for database migrations only. Keep the routes, bindings and `migrations_dir` in the Worker configuration that you deploy, and do not deploy with `wrangler.auth.jsonc`.

Nitro 3 builds also write `.output/server/wrangler.json` and print a warning that `main` from your source config is overridden. Keep `main` set to `./.output/server/index.mjs` in your source config and deploy with that source config, for example `wrangler deploy --config comments/wrangler.json` or `wrangler deploy --config wrangler.toml`. Do not edit the generated file.

At runtime the module reads the binding from the Cloudflare runtime env (`event.context.cloudflare.env` on Nitro 2 and NuxtHub, or `event.req.runtime.cloudflare.env` on Nitro 3). If it is missing, the API returns a 500 with a clear server-side error message.

> You may also override the binding name at runtime with `NUXT_COMMENTS_DATABASE_BINDING`.

## 3. Migrations

The package ships SQL migrations in `migrations/` (inside the published package: `node_modules/@graficos/nuxt-comments/migrations/`):

```text
0001_init.sql               # comments tables
0002_user_id_nullable.sql   # makes comments.user_id nullable (user erasure)
auth/0001_better_auth.sql   # Better Auth tables (only if comments.auth.database.binding is set)
```

**The package never runs migrations during Nuxt startup.** Applying migrations modifies your database and must be treated as a deployment operation, just like any other D1 migration.

> **Auth tables.** `migrations/auth/` is a separate migration set for the [opt-in D1 Better Auth provider](./authentication.md#turnkey-d1-persistence-opt-in). Wrangler's `migrations_dir` is not recursive, so keep these files in a separate folder (for example `migrations-auth/`) and apply them with a second Wrangler config whose `migrations_dir` points at that folder. The auth migration may target the same database as the comments.

### Recommended workflow: copy migrations into your app

Keep the package's numbered files alongside your own migrations. Copy the comments SQL and the auth SQL into separate folders:

```bash
mkdir -p migrations migrations-auth
cp node_modules/@graficos/nuxt-comments/migrations/*.sql ./migrations/
cp node_modules/@graficos/nuxt-comments/migrations/auth/*.sql ./migrations-auth/
```

Then use the normal Wrangler D1 migration workflow:

```bash
# local development database
npx wrangler d1 migrations apply my-comments --local

# preview database (if configured)
npx wrangler d1 migrations apply my-comments --preview

# production database
npx wrangler d1 migrations apply my-comments --remote
```

If you configured `comments.auth.database.binding`, apply the auth migration with a second Wrangler config:

```jsonc
// wrangler.auth.jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "my-comments",
      "database_id": "<database-uuid>",
      "migrations_dir": "./migrations-auth",
    },
  ],
}
```

```bash
npx wrangler d1 migrations apply my-comments --local --config wrangler.auth.jsonc
npx wrangler d1 migrations apply my-comments --remote --config wrangler.auth.jsonc
```

Wrangler records applied migrations in the `d1_migrations` table and only runs each file once.

### Alternative: point `migrations_dir` at the package

If you prefer not to copy files, set `migrations_dir` on the D1 binding in a Wrangler config dedicated to comments migrations:

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "my-comments",
      "database_id": "<database-uuid>",
      "migrations_dir": "node_modules/@graficos/nuxt-comments/migrations",
    },
  ],
}
```

`migrations_dir` is a Wrangler **config** option — there is no `--migrations-dir` CLI flag.

### Package upgrades

- Each package release that changes the schema adds a new numbered file, e.g. `0002_user_id_nullable.sql`.
- Copy the new files (or re-point `migrations_dir`) and re-run `wrangler d1 migrations apply`. Already-applied migrations are skipped.
- `0002_user_id_nullable.sql` rebuilds nothing: it adds a temporary column, copies `user_id`, drops the old column and renames the new one (`ALTER TABLE ... DROP/RENAME COLUMN`). This is deliberate — a `DROP TABLE` rebuild would cascade-delete `comment_reactions` and trip the self-referential `parent_id` foreign key, since D1 always enforces foreign keys and cannot disable them inside a migration.
- Always review the new SQL before applying it to production. Migrations are additive; the package does not rewrite history.

## 4. Local development

You have two options.

### Option A — `nuxt dev` with `nitro-cloudflare-dev`

Install [`nitro-cloudflare-dev`](https://github.com/pi0/nitro-cloudflare-dev) as a dev dependency and add it to your modules so Nuxt's dev server gets the Wrangler-defined D1 binding:

```bash
pnpm add -D nitro-cloudflare-dev
```

```ts
export default defineNuxtConfig({
  modules: ["nitro-cloudflare-dev", "@graficos/nuxt-comments"],
});
```

Apply migrations locally first, then `nuxt dev`:

```bash
npx wrangler d1 migrations apply my-comments --local
nuxt dev
```

Local D1 state lives in the project's `.wrangler/state` directory.

### Option B — build and run with `wrangler dev`

```bash
nuxt build
npx wrangler dev
```

This runs the built Worker with the real Wrangler binding resolution.

## Nitro 3 and Nuxt 4.7 compatibility

Nitro 3 renamed the Cloudflare preset from `cloudflare` to `cloudflare-module`. The module reads D1 bindings from both the Nitro 2 shape (`event.context.cloudflare.env`) and the Nitro 3 shape (`event.req.runtime.cloudflare.env`). You do not need a plugin to copy the binding.

On Nuxt 4.7, the `cloudflare-module` preset starts Nitro's workerd dev runner, which fails with `No such module "node:worker_threads"`. Set the preset only for production builds and let dev run on Node with `nitro-cloudflare-dev`:

```ts
export default defineNuxtConfig({
  modules: ['nitro-cloudflare-dev', '@graficos/nuxt-comments'],
  $production: {
    nitro: {
      preset: 'cloudflare-module',
    },
  },
})
```

If the Nuxt app is in a subdirectory (for example `comments/`) and you run commands from the repository root, point `nitro-cloudflare-dev` at that app's Wrangler file and local state with absolute paths:

```ts
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  modules: ['nitro-cloudflare-dev', '@graficos/nuxt-comments'],
  nitro: {
    cloudflareDev: {
      configPath: fileURLToPath(new URL('./wrangler.json', import.meta.url)),
      persistDir: fileURLToPath(new URL('./.wrangler/state/v3', import.meta.url)),
    },
  },
})
```

## 5. Deployment

Deploy however you deploy Nuxt on Cloudflare (Workers with the Nitro 3 `cloudflare-module` preset, Nitro 2 with `cloudflare`, Cloudflare Pages, or `wrangler deploy`). Two things must be true in production:

1. The D1 binding is present on the deployed Worker (Wrangler file or dashboard binding).
2. The migrations have been applied to the **remote** database:

   ```bash
   npx wrangler d1 migrations apply my-comments --remote
   ```

Deploy the Worker with the source Wrangler config that contains the routes and bindings. If the config is in a subdirectory, pass it with `--config`:

```bash
npx wrangler deploy --config comments/wrangler.json
```

Preview and production are separate databases. `--local` never touches remote; `--remote` never touches your machine. Set `NUXT_PUBLIC_SITE_URL` on the deployed Worker (Better Auth needs it — Cloudflare Workers does not provide one automatically).

## 6. Binding name vs database name

- **Binding name** (`DB`) is local to your Worker configuration and is what `comments.database.binding` must match.
- **Database name** (`my-comments`) is the Cloudflare resource name.
- The binding name can change; the database name cannot. Cloudflare's own guidance is to use the database name when running migrations to avoid applying to the wrong binding.

## Local development notes

- `nuxt dev` without a binding will return HTTP 500 for comment reads because there is no Cloudflare runtime context. Add `nitro-cloudflare-dev` or run via `wrangler dev`.
- Public reads require no authentication, so you can develop the read UI without OAuth credentials.
- For authenticated mutations in development you need a working Better Auth session. Email/password requires persistent storage and is **unavailable in database-less mode**; configure a Better Auth database or an OAuth provider. See [authentication.md#persistence](./authentication.md#persistence-better-auth-needs-a-database).
