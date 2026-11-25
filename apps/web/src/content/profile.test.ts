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

  it('points every social link at an actual profile, not a bare homepage', () => {
    expect(profile.socials.length).toBeGreaterThan(0);

    for (const social of profile.socials) {
      expect(social.label).not.toBe('');
      expect(social.href).toMatch(/^https:\/\//);
      // A placeholder like "https://github.com/" is worse than no link at all:
      // it looks deliberate and leads nowhere.
      const { pathname } = new URL(social.href);
      expect(pathname.replace(/\/$/, ''), `${social.label} has no profile path`).not.toBe('');
    }
  });

  it('links GitHub, which is the one artefact this profile is judged on', () => {
    const labels = profile.socials.map((social) => social.label);
    expect(labels).toContain('GitHub');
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
