'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Container } from './ui/container';
import { ThemeToggle } from './theme-toggle';

/**
 * The nav mirrors the page order, because the page is a single document and a
 * nav that reorders it makes the reader lose their place. Skills first: it is
 * the section a technical recruiter checks before deciding to read on.
 *
 * Contact is the CTA rather than a nav link, so the one action a recruiter
 * takes stays reachable from any scroll position without being listed twice.
 */
const NAV = [
  { href: '/#stack', label: 'Compétences' },
  { href: '/#parcours', label: 'Parcours' },
  { href: '/#work', label: 'Projets' },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-rule bg-bg/85 backdrop-blur">
      {/* Reading progress, drawn on the header's own rule. Pure CSS: see
          `.progress-bar` in globals.css. Decorative, so it is hidden from
          assistive technology rather than announced as a value. */}
      <div aria-hidden="true" className="progress-bar" />

      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-lg tracking-tight whitespace-nowrap">
          alex<span className="text-accent-text dark:text-accent">.fullStack</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="eyebrow link-underline text-muted transition-colors hover:text-fg"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            data-umami-event="cta-contact"
            data-umami-event-source="header"
            className="eyebrow bg-accent-strong px-3.5 py-2 text-accent-fg transition-transform duration-200 hover:-translate-y-0.5"
          >
            Me contacter
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border"
          >
            <span aria-hidden="true">{open ? '✕' : '☰'}</span>
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </Container>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="border-t border-border md:hidden"
        >
          <Container className="flex flex-col py-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-muted hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              data-umami-event="cta-contact"
              data-umami-event-source="menu-mobile"
              className="py-2 text-sm font-medium text-accent-text dark:text-accent"
            >
              Me contacter
            </Link>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
