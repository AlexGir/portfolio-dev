import type { ReactNode } from 'react';

/**
 * Renders a content string with `backtick` spans turned into `<code>`.
 *
 * The content files are plain TypeScript, not Markdown, and pulling in a
 * Markdown pipeline to style identifiers would be a disproportionate
 * dependency. This is the one piece of inline syntax the copy uses, and it
 * earns its place on a developer portfolio: `animation-timeline: view()` set in
 * body text is a different claim from the same words in prose.
 *
 * Unbalanced backticks are left as literal text rather than swallowing the rest
 * of the paragraph, so a typo in a content file degrades to visible backticks
 * instead of a mangled sentence.
 */
export function RichText({ children }: { children: string }): ReactNode {
  const parts = children.split('`');

  // An even number of segments means an unmatched backtick: render as-is.
  if (parts.length === 1 || parts.length % 2 === 0) {
    return children;
  }

  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-[0.9em] text-accent-text dark:text-accent-text">
        {part}
      </code>
    ) : (
      part
    ),
  );
}
