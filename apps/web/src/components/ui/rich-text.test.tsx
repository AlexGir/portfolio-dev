import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { RichText } from './rich-text';

describe('<RichText />', () => {
  it('renders plain text untouched', () => {
    const { container } = render(<RichText>Une phrase sans code.</RichText>);
    expect(container.textContent).toBe('Une phrase sans code.');
    expect(container.querySelector('code')).toBeNull();
  });

  it('turns a backtick span into a <code> element', () => {
    const { container } = render(
      <RichText>{'Les apparitions utilisent `view()` en CSS.'}</RichText>,
    );
    const code = container.querySelector('code');
    expect(code).not.toBeNull();
    expect(code?.textContent).toBe('view()');
    expect(container.textContent).toBe('Les apparitions utilisent view() en CSS.');
  });

  it('handles several spans in one paragraph', () => {
    const { container } = render(<RichText>{'`Engine`, `Voice` et `Audio`.'}</RichText>);
    expect([...container.querySelectorAll('code')].map((el) => el.textContent)).toEqual([
      'Engine',
      'Voice',
      'Audio',
    ]);
  });

  it('leaves an unmatched backtick as literal text instead of swallowing the sentence', () => {
    // A typo in a content file should degrade to a visible backtick, not to a
    // paragraph that silently loses its second half.
    const { container } = render(<RichText>{'Un `backtick orphelin ici.'}</RichText>);
    expect(container.textContent).toBe('Un `backtick orphelin ici.');
    expect(container.querySelector('code')).toBeNull();
  });
});
