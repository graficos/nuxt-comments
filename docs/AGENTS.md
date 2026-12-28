# Docus docs site

This site is built with [Docus](https://docus.dev) (a Nuxt layer on Nuxt 4, Nuxt Content and Nuxt UI). It is a static site: `nuxt generate` writes `.output/public`, which is deployed to the assets-only Cloudflare Worker `graficos-net-nuxt-comments-docs` via `wrangler deploy` from this directory. There is no GitHub Actions deploy workflow.

The graficos-branded chrome and landing page use the `@graficos/g-*` design system (public npm packages): `GDocsLayout`, `GHero`, `GFooter`, `GLogo`, `GButton`, `GDashedBox`, `GThemeSwitcher` and `@graficos/g-theme` tokens. Docus still provides content rendering, content navigation, table of contents, search and the landing header (`UHeader`).

## Commands

```bash
pnpm --dir docs dev       # dev server at http://localhost:3200
pnpm --dir docs build     # static generate to docs/.output/public + copy markdown twins
pnpm --dir docs start     # serve the built output at http://localhost:3200
pnpm --dir docs run deploy    # build + wrangler deploy (direct to Cloudflare)
```

## Structure

- `content/docs/*.md` — consumer documentation, mapped to `/docs/*`; `index.md` is `/docs`.
- `app/pages/index.vue` — custom interactive landing page (`GHero` + `GButton` CTAs, `GDashedBox` section cards, comments demo). Its presence makes Docus skip the landing content collection and use this Vue page for `/`.
- `app/layouts/docs.vue` — docs layout on `GDocsLayout`: brand, sidebar search (`HeaderSearchButton`), Docus content navigation (`AppHeaderBody`), GitHub + compact sidebar theme toggle, mobile search action, and Docus's TOC (`DocsAsideRight`) in the aside slot. The layout fetches the page (`page-${route.path}` key, shared with the page) for the TOC.
- `app/pages/[[lang]]/[...slug].vue` — docs page content (`layout: 'docs'`, `header: false`, `footer: false`).
- `app/components/` — overrides of Docus components (`AppHeader` landing header, `AppFooter`, `AppHeaderBody`, `DocsPageHeaderLinks`) plus `BrandLogo` (`GLogo` + wordmark), `HeaderSearchButton`, `ThemeToggle` (compact sidebar toggle) and the ported `home/comments-demo/` Vue components.
- `app/app.config.ts` — Docus/Nuxt UI configuration (branding, GitHub, SEO schema, header theme, prose cards).
- `app/app.css` — imports `@graficos/g-theme/tokens.css` and the `@graficos/g-*` component styles; palette aliases, Nuxt UI semantic tokens (`--ui-*`), `@graficos/g-*` token mapping, Docus prose/nav/TOC/header styles.
- `shared/docs-routes.ts` — canonical docs route order, reused by sidebar sorting and the sitemap source.
- `server/api/__sitemap__/urls.ts` — sitemap URLs for `/` and the docs routes.
- `scripts/copy-markdown-twins.mjs` — copies prerendered `/raw/...md` files to the Docus `.md` twin URLs (`/docs.md`, `/docs/*.md`) after generate.
- `public/` — static assets (`icon.svg`, `opengraph-image.png`, `illustrations/comments-demo.svg`, `_headers`).
- `wrangler.json` — assets-only Worker config (`assets.directory: ./.output/public`, custom domain `nuxt-comments.graficos.net`).

## Notes

- The old Fumadocs `meta.json` ordering is replaced by `shared/docs-routes.ts` and `sortNavigation` in `app/utils/navigation-order.ts`.
- Search is Docus/Nuxt UI ContentSearch (Fuse.js client-side over the generated `__nuxt_content/docs/sql_dump.txt`). It works on the static build; there is no `/api/search` route anymore.
- Fonts (IBM Plex Sans, IBM Plex Mono, Montserrat 900 italic) are downloaded and served by `@nuxt/fonts`; `app.css` declares the same `--font-ibm-sans` / `--font-ibm-mono` / `--font-montserrat` variables so the plugin replaces them and `--g-font-*` points at those values.
- Theme mode uses Nuxt UI's color mode (`@nuxtjs/color-mode`, localStorage `nuxt-color-mode`). The landing header renders `GThemeSwitcher` controlled by its `preference`; `ThemeToggle` in the docs sidebar stays bound to the same preference. The Docus `d` shortcut and the search modal theme options keep working.
- Landing dashed boxes use `--g-dashed-box-bg` / `--g-dashed-box-bg-dark` (10% light, 35% dark); the pattern strip uses `--g-pattern-edges-attachment: scroll`; `--g-bg`, `--g-bg-elevated`, `--g-bg-inset`, `--g-text`, `--g-text-muted`, `--g-border`, `--g-border-strong` and `--g-focus-ring` map to the Nuxt UI `--ui-*` tokens.
- OG images are intentionally disabled (`ogImage.enabled: false`). Only the homepage has a static OG image (`public/opengraph-image.png`), set in `app/pages/index.vue`; docs pages have no `og:image`.
- `mcp: false` — the site is static assets only, so no MCP endpoint. LLM files (`/llms.txt`, `/llms-full.txt`), raw markdown (`/raw/...` plus `.md` twins), `sitemap.xml`, `robots.txt`, `/sitemap.md`, `/openapi.json`, and `/.well-known/api-catalog` are prerendered.
- Deploy is direct: run `pnpm --dir docs run deploy` with Wrangler authenticated (`CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` in the environment if not logged in locally).
