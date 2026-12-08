import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stack } from './stack';
import { coreSkills, stackAreas } from '@/content/stack';

describe('<Stack />', () => {
  it('renders the section heading', () => {
    render(<Stack />);
    expect(screen.getByRole('heading', { level: 2, name: 'Compétences' })).toBeInTheDocument();
  });

  it('puts the shortlist above the detailed grid', () => {
    // Order matters here: the shortlist is what a recruiter matches against a
    // job description, and it only works if it is read before the breakdown.
    const { container } = render(<Stack />);
    const text = container.textContent ?? '';
    expect(text.indexOf('Au quotidien')).toBeGreaterThan(-1);
    expect(text.indexOf('Au quotidien')).toBeLessThan(text.indexOf(stackAreas[0]!.title));

    for (const skill of coreSkills) {
      expect(screen.getAllByText(skill).length).toBeGreaterThan(0);
    }
  });

  it('renders every area with its skills', () => {
    render(<Stack />);
    for (const area of stackAreas) {
      expect(screen.getByRole('heading', { level: 3, name: area.title })).toBeInTheDocument();
      for (const skill of area.skills) {
        expect(screen.getAllByText(skill).length).toBeGreaterThan(0);
      }
    }
  });
});
