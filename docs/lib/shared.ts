import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'nuxt-comments';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const siteUrl = 'https://nuxt-comments.graficos.net';

export const gitConfig = {
  user: 'graficos',
  repo: 'nuxt-comments',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
