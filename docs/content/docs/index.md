---
title: Introduction
description: Embeddable, unstyled threaded comments for Nuxt 4, backed by Cloudflare D1 and Better Auth.
---

`@graficos/nuxt-comments` is a reusable Nuxt module — not a hosted widget. It ships the threaded comments primitive (data model, HTTP API, composables and unstyled components) and leaves identity to [`@nuxtjs/better-auth`](https://better-auth.nuxt.dev) and presentation to you.

It can run inside the same Nuxt app or be deployed on its own as a standalone Cloudflare Worker. In the standalone setup, a static site or any other frontend can use the comments API over HTTP — through the module's composables or directly via the `/api/_comments` endpoints. See [Static deployments & standalone comments Worker](/docs/static-deployment) and [Server API](/docs/api).

```bash
pnpm add @graficos/nuxt-comments
```

## Start here

<card-group>
<card title="Configuration" to="/docs/configuration">

Module options, runtime config, env vars, pagination, reactions and limits.

</card>
<card title="Authentication" to="/docs/authentication">

Better Auth integration, providers and consumer-owned login UI.

</card>
<card title="Cloudflare & D1" to="/docs/cloudflare-d1">

Database creation, Wrangler binding, local development and migrations.

</card>
<card title="Static deployments & standalone comments Worker" to="/docs/static-deployment">

Prerendered sites, separate comments Workers, proxy and CORS setup.

</card>
<card title="Components" to="/docs/components">

Unstyled components, props, slots, events and composables.

</card>
<card title="Server API" to="/docs/api">

HTTP endpoints, validation, errors, pagination and deletion policy.

</card>
<card title="Adapters" to="/docs/adapters">

The CommentsStore boundary and ports-and-adapters architecture.

</card>
</card-group>

## More

- [Privacy & data erasure](/docs/privacy) — stored personal data, the PII erasure primitive and controller duties.

Source code lives at [github.com/graficos/nuxt-comments](https://github.com/graficos/nuxt-comments).
