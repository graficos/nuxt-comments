---
"@graficos/nuxt-comments": minor
---

Add the `apiBase` option to configure the base URL used by `useComments` for comments API requests.

`comments.apiBase` (or `NUXT_PUBLIC_COMMENTS_API_BASE`) defaults to `/api/_comments`. Set an absolute URL to call a comments API on another origin. Requests send credentials, so a cross-origin API host must allow the site origin with CORS headers that permit credentials. The module's server handlers stay under `/api/_comments`.
