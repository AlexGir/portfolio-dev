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
                         code sample, impact grid, prev/next nav, read tracker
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

Entrance and scroll reveals are pure CSS (`@keyframes` and
`animation-timeline: view()`), gated by `@supports` and
`prefers-reduced-motion`. No JavaScript animation library: one can leave content
stuck invisible if a transition never starts, which happened on the sibling
project. When tuning a reveal, keep in mind that an element at the very bottom
of the document can never reach a late `cover` percentage and would stay half
transparent forever.
