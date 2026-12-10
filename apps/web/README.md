# @devfolio/web

Next.js (App Router) web app: the public developer portfolio. Entirely public,
no authenticated area.

## Layout

```
src/
  app/
    layout.tsx           root layout, fonts, ThemeScript, metadata
    page.tsx             landing: hero / projets / stack / parcours / à propos /
                         recommandations / FAQ / contact
    work/[slug]/         case study template (two studies published)
    not-found.tsx, robots.ts, sitemap.ts
  components/
    site-header.tsx      sticky nav + mobile menu (client)
    site-footer.tsx
    theme-script.tsx     pre-paint dark-mode class (no FOUC)
    theme-toggle.tsx     client toggle, persisted in localStorage
    ui/                  Container, Section, RichText
    sections/            Hero, ProfileSummary, Stack, Experience, Projects,
                         Testimonials, Faq, Contact (+ ContactForm)
    case-study/          meta grid, process step, decision table,
                         impact grid, other-studies nav, read tracker
  content/               profile · stack · experience · projects ·
                         testimonials · faq · case-studies
                         (edit these, nothing else)
  lib/
    env.ts               NEXT_PUBLIC_* configuration
    api.ts               fetch wrapper (ApiError)
    umami.ts             event helper, inert when tracking is unconfigured
scripts/
  capture-og.mts         renders the social share card to public/og.png
e2e/                     Playwright specs (landing, work)
```

## Content

All editorial content lives in `src/content/`, typed, with invariant tests.
Nothing on the page is fetched or generated at runtime, and no text belongs in
a component.

`RichText` renders backtick spans as `<code>`, so a content string can set an
identifier in mono without a Markdown pipeline. An unmatched backtick degrades
to visible text rather than swallowing the rest of the paragraph.

Case studies can carry a `code` sample per process step: a real excerpt of the
project's source, with its filename and a caption explaining what to look at.
No syntax highlighter, on purpose.

### Share card

`public/og.png` is a committed PNG rendered from `content/profile.ts`. Re-run
it after changing the name, the role or the tagline, otherwise the card and the
site disagree:

```bash
pnpm --filter @devfolio/web og:capture
```

It needs network access (Google Fonts) and fails loudly rather than shipping a
card in a fallback face. A unit test fails if the file is missing.

## Commands

```bash
pnpm --filter @devfolio/web dev        # http://localhost:3000
pnpm --filter @devfolio/web test       # Vitest + Testing Library
pnpm --filter @devfolio/web e2e:install
pnpm --filter @devfolio/web e2e        # Playwright (builds + starts on :3100)
pnpm --filter @devfolio/web og:capture
```

**Stop `pnpm dev` before running `e2e`.** The e2e suite runs its own
`next build` into the same `apps/web/.next` the dev server is serving from,
which replaces its chunks and leaves it returning 500 on every route. The e2e
results stay valid; only the dev server is clobbered. Recovery:
`rm -rf apps/web/.next` and restart it.

The e2e build sets `NEXT_OUTPUT_STANDALONE=false`: the standalone bundle is only
needed for the Docker image (CI builds it in a separate job) and producing it
fails on Windows + pnpm with an `EPERM` symlink error.

## Theming and motion

Light and dark follow the visitor's OS setting until the toggle writes a choice
to `localStorage`, which then wins. Tokens are defined in `app/globals.css`;
the accent exists in three roles because no single green is accessible in every
context.

Motion follows one rule: **nothing animates the arrival of content, everything
animates in response to the reader.** There are no scroll-triggered reveals —
fading sections in as they arrive turns the page into a slideshow and fights
the skimming a CV is read with. What is left is the hero entrance on load, a
reading-progress bar driven by `animation-timeline: scroll()`, one slow drift
on the hero's colour field, and hover states.

All of it is CSS, gated by `@supports` and `prefers-reduced-motion`. No
JavaScript animation library: one can leave content stuck invisible if a
transition never starts, which happened on the sibling project.
