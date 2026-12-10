import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SiteHeader } from './site-header';

describe('<SiteHeader />', () => {
  it('ships the reading progress bar as decoration, not as a value', () => {
    // It is drawn entirely by CSS (`animation-timeline: scroll()`), so there
    // is nothing to announce and nothing to hydrate. A progressbar role here
    // would promise a value that no attribute ever carries.
    const { container } = render(<SiteHeader />);
    const bar = container.querySelector('.progress-bar');
    expect(bar).not.toBeNull();
    expect(bar).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  it('keeps every nav entry reachable, underline or not', () => {
    render(<SiteHeader />);
    const nav = screen.getByRole('navigation', { name: 'Navigation principale' });
    for (const label of ['Compétences', 'Parcours', 'Projets']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    }
    expect(nav).toBeInTheDocument();
  });

  it('keeps contact as the one CTA, not a fifth nav link', () => {
    render(<SiteHeader />);
    expect(screen.getByRole('link', { name: 'Me contacter' })).toHaveAttribute('href', '/#contact');
  });
});
