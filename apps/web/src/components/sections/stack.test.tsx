import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stack } from './stack';
import { stackAreas } from '@/content/stack';

describe('<Stack />', () => {
  it('renders the section heading', () => {
    render(<Stack />);
    expect(screen.getByRole('heading', { level: 2, name: 'Stack' })).toBeInTheDocument();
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
