import { describe, expect, it } from 'vitest';
import { caseStudies, getCaseStudy } from './case-studies';
import type { CodeSample } from './case-studies';

function allCodeSamples(): CodeSample[] {
  return caseStudies.flatMap((study) =>
    study.steps.flatMap((step) => (step.code ? [step.code] : [])),
  );
}

describe('case studies content', () => {
  it('has unique, url-safe slugs', () => {
    const slugs = caseStudies.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('fills every required narrative field', () => {
    for (const study of caseStudies) {
      expect(study.title).not.toBe('');
      expect(study.summary.length).toBeGreaterThan(20);
      expect(study.tags.length).toBeGreaterThan(0);
      expect(study.overview.problem.length).toBeGreaterThan(0);
      expect(study.overview.solution.length).toBeGreaterThan(0);
      expect(study.steps.length).toBeGreaterThan(0);
      expect(study.impact.length).toBeGreaterThan(0);
      expect(study.reflection.text.length).toBeGreaterThan(20);
      expect(study.closing.length).toBeGreaterThan(0);
    }
  });

  it('declares a stack for every study: it is the first thing a technical reader looks for', () => {
    for (const study of caseStudies) {
      expect(study.stack.length, `${study.slug} has no stack`).toBeGreaterThan(2);
      expect(new Set(study.stack).size).toBe(study.stack.length);
    }
  });

  it('either links the project or says why it cannot be linked', () => {
    for (const study of caseStudies) {
      const hasLinks = (study.links ?? []).length > 0;
      expect(
        hasLinks || Boolean(study.linksNote),
        `${study.slug}: no link and no explanation`,
      ).toBe(true);

      for (const link of study.links ?? []) {
        expect(link.href).toMatch(/^https:\/\//);
        expect(link.label).not.toBe('');
      }
    }
  });

  it('numbers process steps sequentially from 01', () => {
    for (const study of caseStudies) {
      const indexes = study.steps.map((step) => step.index);
      expect(indexes).toEqual(indexes.map((_, i) => String(i + 1).padStart(2, '0')));
    }
  });

  it('every step detail (when present) has at least one bullet', () => {
    for (const study of caseStudies) {
      for (const step of study.steps) {
        if (step.detail) {
          expect(step.detail.heading).not.toBe('');
          expect(step.detail.bullets.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('cover tones are valid hex colours', () => {
    const hex = /^#[0-9a-f]{6}$/i;
    for (const study of caseStudies) {
      expect(study.cover.primary).toMatch(hex);
      expect(study.cover.secondary).toMatch(hex);
    }
  });

  it('gives every code sample a locatable filename and a caption that explains it', () => {
    const samples = allCodeSamples();
    expect(samples.length, 'a developer portfolio with no code shown').toBeGreaterThan(0);

    for (const sample of samples) {
      expect(sample.filename).toMatch(/^[\w./[\]-]+\.\w+$/);
      expect(sample.language).not.toBe('');
      expect(sample.code.trim().length).toBeGreaterThan(20);
      // A caption that only repeats the label teaches nothing: the point of the
      // excerpt is what to look at in it.
      expect(sample.caption.length, `caption too short: ${sample.filename}`).toBeGreaterThan(40);
    }
  });

  it('keeps code samples short enough to be read rather than skipped', () => {
    for (const sample of allCodeSamples()) {
      const lines = sample.code.split('\n').length;
      expect(lines, `${sample.filename} is ${lines} lines`).toBeLessThanOrEqual(30);
    }
  });

  it('gives every decision table rows that match its headers', () => {
    for (const study of caseStudies) {
      for (const step of study.steps) {
        if (!step.table) continue;
        expect(step.table.headers.length).toBeGreaterThan(1);
        for (const row of step.table.rows) {
          expect(row).toHaveLength(step.table.headers.length);
        }
        if (step.table.chosenRow !== undefined) {
          expect(step.table.rows[step.table.chosenRow]).toBeDefined();
        }
      }
    }
  });

  it('getCaseStudy finds by slug and returns undefined otherwise', () => {
    expect(getCaseStudy(caseStudies[0]!.slug)?.slug).toBe(caseStudies[0]!.slug);
    expect(getCaseStudy('does-not-exist')).toBeUndefined();
  });
});
