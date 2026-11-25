import { Section } from '../ui/section';
import { faq } from '@/content/faq';
import { RichText } from '../ui/rich-text';

/**
 * Native `<details>` / `<summary>`, not a JavaScript accordion.
 *
 * The browser already gives the right semantics, keyboard behaviour and
 * announcement for free, the content is in the DOM whether or not it is open
 * (so it is indexed and findable with the browser's own search), and there is
 * no hydration step that could leave an answer unreachable. The marker is
 * replaced by a rotating sign rather than hidden, because something has to say
 * the row is openable.
 */
export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="Questions"
      title="Questions, réponses"
      lead="Les questions qui arrivent de toute façon dans les cinq premières minutes."
    >
      <ul className="reveal-group">
        {faq.map((entry) => (
          <li key={entry.question} className="border-t border-border first:border-t-0">
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-display text-lg marker:content-none sm:text-xl">
                <span>{entry.question}</span>
                <span
                  aria-hidden="true"
                  className="numeral shrink-0 text-accent-text transition-transform duration-300 group-open:rotate-45 dark:text-accent"
                >
                  +
                </span>
              </summary>

              <div className="mt-4 max-w-2xl space-y-3 leading-relaxed text-fg/85">
                {entry.answer.map((paragraph, i) => (
                  <p key={i}>
                    <RichText>{paragraph}</RichText>
                  </p>
                ))}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </Section>
  );
}
