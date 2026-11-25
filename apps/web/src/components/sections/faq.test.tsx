import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Faq } from './faq';
import { faq } from '@/content/faq';

const normalise = (text: string) => text.replace(/\s+/g, ' ').trim();

describe('<Faq />', () => {
  it('renders every question', () => {
    render(<Faq />);
    for (const entry of faq) {
      expect(screen.getByText(normalise(entry.question))).toBeInTheDocument();
    }
  });

  it('keeps every answer in the DOM even while collapsed', () => {
    // This is the whole reason it uses <details> rather than a JS accordion:
    // the text is indexable and findable with the browser's own search without
    // anyone having to click first.
    render(<Faq />);
    for (const entry of faq) {
      for (const paragraph of entry.answer) {
        expect(screen.getByText(normalise(paragraph))).toBeInTheDocument();
      }
    }
  });

  it('starts collapsed, so the section stays scannable', () => {
    const { container } = render(<Faq />);
    const details = [...container.querySelectorAll('details')];
    expect(details).toHaveLength(faq.length);
    expect(details.every((el) => !el.open)).toBe(true);
  });
});
