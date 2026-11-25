import type { CodeSample as CodeSampleData } from '@/content/case-studies';
import { RichText } from '../ui/rich-text';

/**
 * A real excerpt of the project's source, inside a process step.
 *
 * No syntax highlighter on purpose: colouring a dozen lines is not worth
 * shipping a tokenizer and a theme to every visitor, and the excerpts here are
 * short enough that the mono face and the filename header carry the signal.
 * Plain `<pre>` also means the code stays selectable, copyable and readable
 * with CSS disabled.
 *
 * `<figure>` rather than a bare block: the caption explains what to look at,
 * and that relationship should survive for a screen reader. The language tag
 * is decorative, so the block itself declares its own language in the filename.
 */
export function CodeSample({ sample }: { sample: CodeSampleData }) {
  return (
    <figure className="code-sample mt-8 max-w-2xl border border-border bg-surface">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border px-4 py-3">
        <span className="eyebrow text-accent-text dark:text-accent">{sample.label}</span>
        <span className="font-mono text-[0.6875rem] text-muted">
          {sample.filename} · {sample.language}
        </span>
      </figcaption>

      <div className="px-4 py-4">
        <pre>
          <code>{sample.code}</code>
        </pre>
      </div>

      <p className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted">
        <RichText>{sample.caption}</RichText>
      </p>
    </figure>
  );
}
