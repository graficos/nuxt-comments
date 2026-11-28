---
'@graficos/nuxt-comments': patch
---

Load the first comment page client-side on prerendered pages.

`useComments` disables the server fetch while prerendering (`server: !import.meta.prerender`) because the build has no D1 binding, and relies on the client to load the first page after hydration. But `import.meta.prerender` is `false` in the client bundle, so the client evaluates `server: true`: Nuxt then expects the data in the payload, and the composable's `default` (`{ items: [], ... }`) counted as that data. Hydration was marked successful without any fetch, so **prerendered pages rendered an empty list forever** — comments only appeared after a mutation called `refresh()`.

The default is now `undefined`, so missing payload data is detectable and `useAsyncData` fetches the first page on mount. SSR'd (non-prerendered) pages are unaffected: they hydrate from the payload exactly as before.