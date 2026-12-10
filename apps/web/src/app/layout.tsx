import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeScript } from '@/components/theme-script';
import { Analytics } from '@/components/analytics';
import { profile } from '@/content/profile';
import { env } from '@/lib/env';

/**
 * Rendered by `pnpm --filter @devfolio/web og:capture` from the content below,
 * so it has to be regenerated when the name, role or tagline changes. A unit
 * test fails if the file is missing.
 */
const OG_IMAGE = '/og.png';
const OG_ALT = `${profile.name} — ${profile.role}`;

/**
 * The font files are **committed** (`src/app/fonts`, latin subset, ~100 kB)
 * rather than fetched by `next/font/google` during the build.
 *
 * That fetch reaches the network from inside the build, and it has already
 * failed a CI job on the sibling projects while the same commit passed
 * minutes earlier in another job. A red build on `main` silently skips the
 * deploy, so a site stays on its previous version for a reason that is not in
 * the code. A build should depend on nothing but the repository.
 *
 * These are the very files Google was serving: Next still hashes them,
 * preloads them and caches them immutably, so nothing changes on screen.
 */
const sans = localFont({
  src: './fonts/inter-latin.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});

/**
 * A tight geometric grotesque rather than the serif of the product design site:
 * the two sites share a layout system, and the display face is what keeps them
 * from reading as the same site with different words.
 */
const display = localFont({
  src: './fonts/space-grotesk-latin.woff2',
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: '300 700',
});

/** Labels, numerals, code and metadata — the "system annotation" voice of the layout. */
const mono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: '400 500',
});

/**
 * `metadataBase` is what lets every relative URL below resolve to an absolute
 * one. Without it a share card has no image: platforms will not follow a
 * relative path, and the preview falls back to bare text.
 */
export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.tagline,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
    url: '/',
    siteName: profile.name,
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    // `summary` renders a thumbnail beside the text; the large card is the one
    // that actually shows the image.
    card: 'summary_large_image',
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
    images: [{ url: OG_IMAGE, alt: OG_ALT }],
  },
};

/**
 * Tells the browser both schemes are supported, so its own chrome — scrollbars,
 * form controls, the address bar on mobile — follows the page instead of
 * staying light behind a dark layout.
 */
export const viewport: Viewport = {
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-strong focus:px-3 focus:py-2 focus:text-accent-fg"
        >
          Aller au contenu
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
