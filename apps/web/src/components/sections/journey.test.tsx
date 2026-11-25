import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Journey } from './journey';
import { Testimonials } from './testimonials';
import { journey } from '@/content/journey';
import { testimonials } from '@/content/testimonials';

const normalise = (text: string) => text.replace(/\s+/g, ' ').trim();

describe('<Journey />', () => {
  it('renders every entry with its period', () => {
    render(<Journey />);
    for (const entry of journey) {
      expect(
        screen.getByRole('heading', { level: 3, name: normalise(entry.title) }),
      ).toBeInTheDocument();
      expect(screen.getAllByText(normalise(entry.period)).length).toBeGreaterThan(0);
    }
  });

  it('uses an ordered list, because the order is the content', () => {
    const { container } = render(<Journey />);
    expect(container.querySelector('ol')).not.toBeNull();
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
