import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Experience } from './experience';
import { Testimonials } from './testimonials';
import { education, positions } from '@/content/experience';
import { testimonials } from '@/content/testimonials';

const normalise = (text: string) => text.replace(/\s+/g, ' ').trim();

describe('<Experience />', () => {
  it('renders every position with its period and employer', () => {
    render(<Experience />);
    for (const position of positions) {
      expect(
        screen.getByRole('heading', { level: 3, name: normalise(position.role) }),
      ).toBeInTheDocument();
      expect(screen.getAllByText(normalise(position.period)).length).toBeGreaterThan(0);
      expect(
        screen.getAllByText((_, element) =>
          normalise(element?.textContent ?? '').startsWith(normalise(position.org)),
        ).length,
      ).toBeGreaterThan(0);
    }
  });

  it('renders every bullet, which is where the substance is', () => {
    render(<Experience />);
    for (const position of positions) {
      for (const bullet of position.bullets) {
        expect(screen.getByText(normalise(bullet))).toBeInTheDocument();
      }
    }
  });

  it('uses an ordered list, because the order is the content', () => {
    const { container } = render(<Experience />);
    expect(container.querySelector('ol')).not.toBeNull();
  });

  it('lists the diplomas in the same section', () => {
    render(<Experience />);
    for (const entry of education) {
      expect(
        screen.getByRole('heading', { level: 4, name: normalise(entry.title) }),
      ).toBeInTheDocument();
    }
  });
});

describe('<Testimonials />', () => {
  it('shows all quotes at once rather than behind a carousel', () => {
    const { container } = render(<Testimonials />);
    expect(container.querySelectorAll('blockquote')).toHaveLength(testimonials.length);
    for (const testimonial of testimonials) {
      expect(screen.getByText(normalise(testimonial.author))).toBeInTheDocument();
    }
  });
});
