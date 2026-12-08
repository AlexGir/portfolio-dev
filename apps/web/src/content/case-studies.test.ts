import { describe, expect, it } from 'vitest';
import { caseStudies, getCaseStudy } from './case-studies';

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
