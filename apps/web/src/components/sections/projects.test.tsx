import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Projects } from './projects';
import { projects } from '@/content/projects';

/**
 * Testing Library normalise les espaces du texte du DOM avant de comparer, et
 * `\s` inclut l'espace insecable. Le contenu francais en contient (avant ':',
 * '?', etc.), il faut donc normaliser aussi la chaine attendue.
 */
const normalise = (texte: string) => texte.replace(/\s+/g, ' ').trim();

describe('<Projects />', () => {
  it('renders a heading and every project', () => {
    render(<Projects />);
    expect(screen.getByRole('heading', { level: 2, name: 'Projets' })).toBeInTheDocument();
    for (const project of projects) {
      expect(
        screen.getByRole('heading', { level: 3, name: normalise(project.name) }),
      ).toBeInTheDocument();
      expect(screen.getByText(normalise(project.summary))).toBeInTheDocument();
    }
  });

  it('shows the stack of every project, which is what this page is read for', () => {
    render(<Projects />);
    for (const project of projects) {
      for (const item of project.stack) {
        expect(
          screen.getAllByText(item).length,
          `${project.name} is missing ${item}`,
        ).toBeGreaterThan(0);
      }
    }
  });

  it('stays a list of entries rather than a set of case study teasers', () => {
    // The whole point of this section: no figures, no results, no covers. If a
    // definition list turns up here, the metrics came back.
    const { container } = render(<Projects />);
    expect(
      container.querySelectorAll('ol > li, ul > li[class*="border-t"]').length,
    ).toBeGreaterThan(0);
    expect(container.querySelector('dl')).toBeNull();
    expect(container.querySelector('svg')).toBeNull();
  });

  it('links the case study only where there is one', () => {
    render(<Projects />);
    const links = screen.queryAllByRole('link', { name: /^Étude de cas/ });
    expect(links).toHaveLength(projects.filter((project) => project.caseStudy).length);
    for (const project of projects) {
      if (!project.caseStudy) continue;
      expect(
        links.some((link) => link.getAttribute('href') === `/work/${project.caseStudy}`),
        `${project.name} does not link /work/${project.caseStudy}`,
      ).toBe(true);
    }
  });

  it('explains a missing link instead of leaving the entry silent', () => {
    render(<Projects />);
    for (const project of projects) {
      if (project.links && project.links.length > 0) continue;
      expect(project.note, `${project.name} has no link and no explanation`).toBeDefined();
      // getAllByText: two projects legitimately carry the same note, since
      // both belong to the same employer.
      expect(
        screen.getAllByText(normalise(project.note!)).length,
        `${project.name} does not show its note`,
      ).toBeGreaterThan(0);
    }
  });
});
