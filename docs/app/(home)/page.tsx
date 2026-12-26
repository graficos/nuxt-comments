import Link from 'next/link';
import { CommentsDemo } from '@/components/home/comments-demo/comments-demo';
import { SiteFooter } from '@/components/site-footer';

const sections = [
  {
    title: 'Configuration',
    href: '/docs/configuration',
    description: 'Module options, runtime config, env vars, pagination, reactions and limits.',
  },
  {
    title: 'Authentication',
    href: '/docs/authentication',
    description: 'Better Auth integration, providers and consumer-owned login UI.',
  },
  {
    title: 'Cloudflare & D1',
    href: '/docs/cloudflare-d1',
    description: 'Database creation, Wrangler binding, local development and migrations.',
  },
  {
    title: 'Components',
    href: '/docs/components',
    description: 'Unstyled components, props, slots, events and composables.',
  },
  {
    title: 'Server API',
    href: '/docs/api',
    description: 'HTTP endpoints, validation, errors, pagination and deletion policy.',
  },
  {
    title: 'Adapters',
    href: '/docs/adapters',
    description: 'The CommentsStore boundary and ports-and-adapters architecture.',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative px-6 py-24">
        <div className="pattern-edges absolute inset-x-0 top-0 h-2 opacity-30" aria-hidden="true" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="dashed-box px-6 py-8 sm:px-10">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-lush-aqua dark:text-often-orange">
                @graficos/nuxt-comments
              </p>
              <h1 className="font-display text-4xl leading-tight font-black text-corbeau italic sm:text-5xl lg:text-6xl dark:text-perfect-white">
                Threaded comments for Nuxt 4
              </h1>
            </div>
            <p className="mt-8 max-w-2xl px-2 font-mono text-sm leading-relaxed text-blue-graphite sm:text-base dark:text-perfect-white/80 lg:px-0">
              Embeddable, unstyled comments backed by Cloudflare D1 and authenticated through your
              app&apos;s Better Auth setup.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="/docs"
                className="rounded bg-often-orange px-8 py-3 font-bold text-corbeau no-underline transition hover:bg-corbeau hover:text-perfect-white dark:hover:bg-perfect-white dark:hover:text-corbeau"
              >
                Read the docs
              </Link>
              <Link
                href="/docs/api"
                className="dashed-box px-8 py-3 font-bold text-corbeau no-underline dark:text-perfect-white"
              >
                Server API
              </Link>
            </div>
          </div>
          <CommentsDemo />
        </div>
      </section>
      <section className="mx-auto w-full max-w-5xl flex-1 px-6 pb-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="dashed-box flex flex-col p-5 text-corbeau no-underline transition hover:bg-often-orange/15 dark:text-perfect-white"
            >
              <h2 className="font-display text-xl font-black italic">{section.title}</h2>
              <p className="mt-2 font-mono text-sm leading-snug text-blue-graphite dark:text-perfect-white/75">
                {section.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
