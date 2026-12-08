import { Section } from '../ui/section';
import { education, positions } from '@/content/experience';

/**
 * Experience and education, in CV form: period in the margin, role and
 * employer as the heading, then what was built as a short list.
 *
 * Reverse chronological, and bullets rather than paragraphs. The narrative
 * version of this timeline read well but could not be scanned, and a reader
 * comparing three candidates scans. Education sits in the same section rather
 * than its own, because on this profile it is one line of context, not a
 * selling point that needs a heading of its own.
 */
export function Experience() {
  return (
    <Section
      id="parcours"
      eyebrow="Parcours"
      title="Expériences"
      lead="Cinq ans dans une équipe produit qui livrait toutes les deux semaines, puis en freelance sur mes propres projets."
    >
      <ol className="reveal-group">
        {positions.map((position) => (
          <li
            key={`${position.org}-${position.period}`}
            className="grid gap-x-8 gap-y-2 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <p className="eyebrow pt-1 text-accent-text dark:text-accent">{position.period}</p>

            <div>
              <h3 className="font-display text-xl sm:text-2xl">{position.role}</h3>
              <p className="mt-1 text-sm font-medium">
                {position.org}
                <span className="font-normal text-muted"> · {position.context}</span>
              </p>

              <ul className="mt-4 max-w-2xl space-y-2.5">
                {position.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-5 leading-relaxed text-fg/85 before:absolute before:top-[0.6em] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent before:content-['']"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5">
                {position.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-border px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 border-t-2 border-rule pt-8">
        <h3 className="eyebrow text-muted">Formation</h3>

        <ul className="reveal-group mt-5">
          {education.map((entry) => (
            <li
              key={entry.title}
              className="grid gap-x-8 gap-y-1 border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
            >
              <p className="eyebrow pt-1 text-accent-text dark:text-accent">{entry.period}</p>

              <div>
                <h4 className="font-display text-base sm:text-lg">{entry.title}</h4>
                <p className="mt-1 text-sm text-muted">{entry.org}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg/80">{entry.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
