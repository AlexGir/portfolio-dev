import type { ProcessStep as ProcessStepData } from '@/content/case-studies';
import { DecisionTable } from './decision-table';
import { RichText } from '../ui/rich-text';

/**
 * One numbered beat of a case study's narrative, with an optional decision
 * table under it.
 *
 * It used to carry a bullet callout and a source excerpt as well. Both are
 * gone: stacked on every step they turned the page into a specification, and
 * a case study is where you say what you decided, not where someone reads
 * your code. The repository is linked for that.
 */
export function ProcessStep({ step }: { step: ProcessStepData }) {
  return (
    <li className="grid gap-x-10 gap-y-4 border-t border-border py-12 sm:grid-cols-[4.5rem_1fr] sm:py-16">
      <span className="numeral text-4xl leading-none text-accent sm:text-5xl" aria-hidden="true">
        {step.index}
      </span>

      <div className="min-w-0">
        {/* Only the prose reveals: a step with a table under it can be taller
            than the viewport, and revealing the whole thing would drag. */}
        <div className="reveal">
          <h3 className="display-sm max-w-2xl font-display">{step.title}</h3>
          <div className="mt-5 max-w-2xl space-y-4 text-fg/85">
            {step.body.map((paragraph, i) => (
              <p key={i}>
                <RichText>{paragraph}</RichText>
              </p>
            ))}
          </div>
        </div>

        {step.table ? <DecisionTable table={step.table} /> : null}
      </div>
    </li>
  );
}
