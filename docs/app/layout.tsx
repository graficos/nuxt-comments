import type { Metadata } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans, Montserrat } from 'next/font/google';
import { appName, siteUrl } from '@/lib/shared';
import { Provider } from '@/components/provider';
import './global.css';

const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-sans',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-mono',
});

const display = Montserrat({
  subsets: ['latin'],
  weight: '900',
  style: 'italic',
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${appName} docs`, template: `%s | ${appName}` },
  description:
    'Documentation for @graficos/nuxt-comments — an embeddable, unstyled threaded comments system for Nuxt 4, backed by Cloudflare D1 and Better Auth.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen font-sans">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
