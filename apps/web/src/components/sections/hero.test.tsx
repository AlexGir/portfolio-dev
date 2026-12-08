import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from './hero';
import { ProfileSummary } from './profile-summary';
import { profile } from '@/content/profile';

const normalise = (text: string) => text.replace(/\s+/g, ' ').trim();

describe('<Hero />', () => {
  it('names him once, at level 1', () => {
    // The name is set on two lines with a <br />, so `textContent` carries no
    // space between them; the comparison drops whitespace on both sides.
    const compact = (text: string) => text.replace(/\s+/g, '');
    const { container } = render(<Hero />);
    const headings = container.querySelectorAll('h1');
    expect(headings).toHaveLength(1);
    expect(compact(headings[0]!.textContent ?? '')).toBe(compact(profile.name));
  });

  it('renders the identity block as a definition list', () => {
    // A CV header is label/value pairs, and the markup should say so: a
    // recruiter using a screen reader gets the association for free.
    const { container } = render(<Hero />);
    const terms = [...container.querySelectorAll('dl dt')].map((dt) =>
      normalise(dt.textContent ?? ''),
    );
    expect(terms).toEqual(profile.facts.map((fact) => fact.label));

    for (const fact of profile.facts) {
      expect(screen.getByText(normalise(fact.value))).toBeInTheDocument();
    }
  });

  it('offers contact first and the code second', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'Me contacter' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/AlexGir',
    );
  });
});

describe('<ProfileSummary />', () => {
  it('renders the short bio, not the long one', () => {
    render(<ProfileSummary />);
    for (const paragraph of profile.bioShort) {
      expect(screen.getByText(normalise(paragraph))).toBeInTheDocument();
    }
  });
});
