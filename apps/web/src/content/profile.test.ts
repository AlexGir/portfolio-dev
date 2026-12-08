import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { profile } from './profile';

const PUBLIC_DIR = join(import.meta.dirname, '../../public');

describe('profile content', () => {
  it('ships the CV when it links to one', () => {
    // The CV is optional on this site: the only PDF that exists today is the
    // Product Designer one, which belongs on the other portfolio. What must
    // never happen is a link to a file that is not deployed.
    if (!profile.resume) return;

    expect(profile.resume.href).toMatch(/^\/[\w-]+\.pdf$/);
    expect(
      existsSync(join(PUBLIC_DIR, profile.resume.href)),
      `missing CV: ${profile.resume.href}`,
    ).toBe(true);
    expect(profile.resume.updated).not.toBe('');
  });

  it('keeps the hero line to one sentence', () => {
    // The hero sets this at display scale. Two sentences there read as a
    // paragraph and get skipped, which is why `headline` exists next to the
    // longer `tagline` used for the share card and the metadata.
    expect(profile.headline.length).toBeGreaterThan(40);
    expect(profile.headline.length).toBeLessThan(170);
    expect(profile.headline.split('. ').length, 'more than one sentence').toBe(1);
  });

  it('gives the identity block four to five facts, each with a value', () => {
    // Four is the grid; a fifth would wrap to a second row of one on wide
    // screens, which reads as a mistake rather than a layout.
    expect(profile.facts.length).toBeGreaterThanOrEqual(4);
    expect(profile.facts.length).toBeLessThanOrEqual(5);
    for (const fact of profile.facts) {
      expect(fact.label).not.toBe('');
      expect(fact.value.length).toBeGreaterThan(5);
    }
    const labels = profile.facts.map((fact) => fact.label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('keeps the bio to two paragraphs', () => {
    // One page, one bio. Four paragraphs is the length that gets skipped, and
    // a second copy of a biography somewhere else only drifts.
    expect(profile.bio).toHaveLength(2);
    for (const paragraph of profile.bio) {
      expect(paragraph.length).toBeGreaterThan(100);
    }
  });

  it('points every social link at an actual profile, not a bare homepage', () => {
    expect(profile.socials.length).toBeGreaterThan(0);

    for (const social of profile.socials) {
      expect(social.label).not.toBe('');
      expect(social.href).toMatch(/^https:\/\//);
      // A placeholder like "https://www.linkedin.com/" is worse than no link
      // at all: it looks deliberate and leads nowhere.
      const { pathname } = new URL(social.href);
      expect(pathname.replace(/\/$/, ''), `${social.label} has no profile path`).not.toBe('');
    }
  });

  it('does not link a code host for now, by decision', () => {
    // The repositories stay unlinked until they are worth showing. The test is
    // here so putting one back is a deliberate edit rather than a slip.
    for (const social of profile.socials) {
      expect(social.href).not.toMatch(/github\.com|gitlab\.com|bitbucket\.org/);
    }
  });

  it('cross-links the product design portfolio', () => {
    expect(profile.otherPortfolio.href).toMatch(/^https:\/\/alexandregiraud\.tech\/?$/);
    expect(profile.otherPortfolio.note.length).toBeGreaterThan(20);
  });

  it('ships the social share card', () => {
    // The card is a committed PNG rendered from this file by `og:capture`, so
    // nothing at build time notices if it goes missing, and a share would
    // fall back to a bare text preview.
    expect(existsSync(join(PUBLIC_DIR, 'og.png')), 'missing public/og.png').toBe(true);
  });

  it('uses a plausible contact address', () => {
    expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
  });
});
