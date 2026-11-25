import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CodeSample } from './code-sample';
import type { CodeSample as CodeSampleData } from '@/content/case-studies';

const sample: CodeSampleData = {
  label: 'La rotation du refresh token',
  language: 'TypeScript',
  filename: 'apps/api/src/lib/refresh-token.ts',
  code: 'export function hashRefreshToken(token: string): string {\n  return sha256(token);\n}',
  caption: 'Seul le hachage est écrit en base, donc une fuite ne livre aucun jeton réutilisable.',
};

describe('<CodeSample />', () => {
  it('shows the excerpt, its filename and its caption', () => {
    const { container } = render(<CodeSample sample={sample} />);

    expect(container.querySelector('pre')?.textContent).toContain('hashRefreshToken');
    expect(screen.getByText(sample.label)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(sample.filename.replace(/\//g, '\\/')))).toBeInTheDocument();
  });

  it('keeps the newlines of the source, so the code stays readable and copyable', () => {
    const { container } = render(<CodeSample sample={sample} />);
    expect(container.querySelector('pre')?.textContent?.split('\n')).toHaveLength(3);
  });

  it('is a figure with its caption attached, not a bare block', () => {
    const { container } = render(<CodeSample sample={sample} />);
    expect(container.querySelector('figure')).not.toBeNull();
    expect(container.querySelector('figcaption')).not.toBeNull();
  });
});
