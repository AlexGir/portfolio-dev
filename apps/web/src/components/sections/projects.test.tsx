import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Projects } from './projects';
import { caseStudies } from '@/content/case-studies';

/**
 * Testing Library normalise les espaces du texte du DOM avant de comparer, et
 * `\s` inclut l'espace insecable. Le contenu francais en contient (avant ':',
 * '?', etc.), il faut donc normaliser aussi la chaine attendue, sinon la
 * comparaison echoue sur un caractere invisible.
 */
const normalise = (texte: string) => texte.replace(/\s+/g, ' ').trim();

const contient = (attendu: string) => (nomAccessible: string) =>
  normalise(nomAccessible).includes(normalise(attendu));

describe('<Projects />', () => {
  it('renders a heading and every project title', () => {
    render(<Projects />);
    expect(screen.getByRole('heading', { level: 2, name: 'Projets' })).toBeInTheDocument();
    for (const study of caseStudies) {
      expect(screen.getByText(normalise(study.title))).toBeInTheDocument();
    }
  });

  it('links each row to its case study page', () => {
    render(<Projects />);
    for (const study of caseStudies) {
      const link = screen.getByRole('link', { name: contient(study.title) });
      expect(link).toHaveAttribute('href', `/work/${study.slug}`);
    }
  });

  it('shows the stack of every project, which is what this page is read for', () => {
    render(<Projects />);
    for (const study of caseStudies) {
      for (const item of study.stack) {
        expect(
          screen.getAllByText(item).length,
          `${study.slug} is missing ${item}`,
        ).toBeGreaterThan(0);
      }
    }
  });

  it('shows two headline figures per project and no more', () => {
    // The full set lives on the case study page. Four figures per row turns the
    // section back into the thing this layout exists to replace.
    const { container } = render(<Projects />);
    const rows = [...container.querySelectorAll('ol > li')];
    expect(rows).toHaveLength(caseStudies.length);
    for (const [index, row] of rows.entries()) {
      const study = caseStudies[index]!;
      const shown = [...row.querySelectorAll('dt')].map((dt) => normalise(dt.textContent ?? ''));
      expect(shown).toEqual(study.impact.slice(0, 2).map((metric) => normalise(metric.label)));
    }
  });

  it('explains a missing link instead of leaving the row silent', () => {
    render(<Projects />);
    for (const study of caseStudies) {
      if (study.links && study.links.length > 0) continue;
      expect(study.linksNote, `${study.slug} has no link and no explanation`).toBeDefined();
      expect(screen.getByText(normalise(study.linksNote!))).toBeInTheDocument();
    }
  });

  it('links to the full case study index', () => {
    render(<Projects />);
    expect(screen.getByRole('link', { name: /Toutes les études de cas/ })).toHaveAttribute(
      'href',
      '/work',
    );
  });
});
