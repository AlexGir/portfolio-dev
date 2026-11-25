import { describe, expect, it } from 'vitest';
import { stackAreas } from './stack';
import { journey } from './journey';
import { testimonials } from './testimonials';
import { faq } from './faq';

/**
 * Shape invariants for the content files that have no dedicated test of their
 * own. These are the mistakes a typo in a content file actually produces: an
 * empty section, a duplicated entry, a question with no answer.
 */
describe('stack content', () => {
  it('gives every area a summary and at least two skills', () => {
    expect(stackAreas.length).toBeGreaterThan(0);
    for (const area of stackAreas) {
      expect(area.title).not.toBe('');
      expect(area.summary.length).toBeGreaterThan(20);
      expect(area.skills.length, `${area.title} has too few skills`).toBeGreaterThan(1);
    }
  });

  it('never lists the same skill in two areas', () => {
    const all = stackAreas.flatMap((area) => area.skills);
    const duplicates = all.filter((skill, i) => all.indexOf(skill) !== i);
    expect(duplicates, `duplicated skills: ${duplicates.join(', ')}`).toEqual([]);
  });
});

describe('journey content', () => {
  it('gives every entry a period, a title and a body', () => {
    expect(journey.length).toBeGreaterThan(0);
    for (const entry of journey) {
      expect(entry.period).not.toBe('');
      expect(entry.title).not.toBe('');
      expect(entry.body.length).toBeGreaterThan(0);
      for (const paragraph of entry.body) {
        expect(paragraph.length).toBeGreaterThan(40);
      }
    }
  });

  it('has unique titles, so two entries never read as the same job', () => {
    const titles = journey.map((entry) => entry.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});

describe('testimonials content', () => {
  it('attributes every quote to someone with a role', () => {
    expect(testimonials.length).toBeGreaterThan(0);
    for (const testimonial of testimonials) {
      expect(testimonial.quote.length).toBeGreaterThan(40);
      expect(testimonial.author).not.toBe('');
      expect(testimonial.role).not.toBe('');
      // An unattributed quote on a portfolio reads as invented.
      expect(testimonial.author).toMatch(/\w/);
    }
  });
});

describe('faq content', () => {
  it('asks a question and answers it', () => {
    expect(faq.length).toBeGreaterThan(0);
    for (const entry of faq) {
      expect(entry.question.endsWith('?'), `not a question: ${entry.question}`).toBe(true);
      expect(entry.answer.length).toBeGreaterThan(0);
      for (const paragraph of entry.answer) {
        expect(paragraph.length).toBeGreaterThan(40);
      }
    }
  });

  it('never asks the same question twice', () => {
    const questions = faq.map((entry) => entry.question);
    expect(new Set(questions).size).toBe(questions.length);
  });
});
