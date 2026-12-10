import { describe, expect, it } from 'vitest';
import { coreSkills, stackAreas } from './stack';
import { education, positions } from './experience';
import { projects } from './projects';
import { caseStudies } from './case-studies';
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

  it('backs every shortlisted skill with an area', () => {
    // The shortlist is the first thing read on the page, so it must never
    // claim a technology the detailed stack does not. Containment rather than
    // equality, because an area may qualify the entry ("Next.js (App Router)").
    const all = stackAreas.flatMap((area) => area.skills);
    for (const skill of coreSkills) {
      const backing = all.filter((entry) => entry.includes(skill) || skill.includes(entry));
      expect(backing.length, `${skill} is in no area`).toBeGreaterThan(0);
    }
  });

  it('keeps the shortlist short enough to be read in one glance', () => {
    expect(coreSkills.length).toBeGreaterThan(4);
    expect(coreSkills.length).toBeLessThanOrEqual(12);
    expect(new Set(coreSkills).size).toBe(coreSkills.length);
  });
});

describe('experience content', () => {
  it('gives every position a period, a role, an employer and what was built', () => {
    expect(positions.length).toBeGreaterThan(0);
    for (const position of positions) {
      expect(position.period).not.toBe('');
      expect(position.role).not.toBe('');
      expect(position.org).not.toBe('');
      expect(position.context.length).toBeGreaterThan(20);
      expect(position.bullets.length, `${position.org} has no bullets`).toBeGreaterThan(1);
      expect(position.tags.length, `${position.org} has no stack`).toBeGreaterThan(1);
      for (const bullet of position.bullets) {
        // A one-word bullet on a CV is a keyword, and keywords belong in tags.
        expect(bullet.length).toBeGreaterThan(40);
      }
    }
  });

  it('never repeats the same role at the same employer', () => {
    const keys = positions.map((position) => `${position.org} · ${position.role}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('gives every diploma an institution and a line of detail', () => {
    expect(education.length).toBeGreaterThan(0);
    for (const entry of education) {
      expect(entry.period).not.toBe('');
      expect(entry.title).not.toBe('');
      expect(entry.org).not.toBe('');
      expect(entry.detail.length).toBeGreaterThan(40);
    }
  });
});

describe('projects content', () => {
  it('describes every project without turning it into a case study', () => {
    expect(projects.length).toBeGreaterThan(0);
    for (const project of projects) {
      expect(project.name).not.toBe('');
      expect(project.period).not.toBe('');
      expect(project.context).not.toBe('');
      expect(project.stack.length, `${project.name} has no stack`).toBeGreaterThan(1);
      expect(project.summary.length).toBeGreaterThan(60);
      // Two sentences at most. A third one is the case study leaking back in.
      expect(project.summary.split('. ').length, `${project.name} runs long`).toBeLessThan(4);
    }
  });

  it('either links the project or says in one line why it cannot', () => {
    for (const project of projects) {
      const hasLinks = (project.links ?? []).length > 0;
      expect(hasLinks || Boolean(project.note), `${project.name}: silent about its code`).toBe(
        true,
      );
      for (const link of project.links ?? []) {
        expect(link.href).toMatch(/^https:\/\//);
        expect(link.label).not.toBe('');
      }
    }
  });

  it('points every case study reference at a published study', () => {
    const slugs = caseStudies.map((study) => study.slug);
    for (const project of projects) {
      if (!project.caseStudy) continue;
      expect(slugs, `${project.name} points at a missing study`).toContain(project.caseStudy);
    }
  });

  it('publishes no case study that no project points at', () => {
    const referenced = projects.flatMap((project) =>
      project.caseStudy ? [project.caseStudy] : [],
    );
    for (const study of caseStudies) {
      expect(referenced, `${study.slug} is unreachable from the page`).toContain(study.slug);
    }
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
