---
"@graficos/nuxt-comments": minor
---

Require `@nuxtjs/better-auth` >= 0.3.19 and export `isRequestScopedDatabase` from the D1 database provider.

`@nuxtjs/better-auth` 0.3.19 imports `isRequestScopedDatabase` from the generated `#auth/database` module. The D1 provider now exports this function and returns `false` because a D1 binding is shared across requests. The `@nuxtjs/better-auth` peer dependency, dev dependency and `moduleDependencies` entry now require `>=0.3.19 <1.0.0`. The `better-auth` peer dependency requires `>=1.7.3 <2`.

This is a breaking change for consumers that use `@nuxtjs/better-auth` 0.3.0 to 0.3.18. Upgrade `@nuxtjs/better-auth` and `better-auth` before you upgrade this package.
