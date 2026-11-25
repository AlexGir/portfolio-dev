import { Section } from '../ui/section';
import { journey } from '@/content/journey';
import { RichText } from '../ui/rich-text';

/**
 * The timeline. An ordered list, because the order carries meaning: a reader
 * scanning it is reconstructing a career path, not browsing a set of cards.
 *
 * The period sits in the left margin on wide screens and above the title below
 * `sm`, which keeps it readable without ever truncating a label.
 */
export function Journey() {
  return (
    <Section
      id="parcours"
      eyebrow="Expériences"
      title="Parcours"
      lead="De la fac au freelance, en passant par cinq ans dans une équipe produit qui livrait toutes les deux semaines."
    >
      <ol className="reveal-group">
        {journey.map((entry) => (
          <li
            key={entry.title}
            className="grid gap-x-8 gap-y-2 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <p className="eyebrow pt-1 text-accent-text dark:text-accent">{entry.period}</p>

            <div>
              <h3 className="font-display text-xl sm:text-2xl">{entry.title}</h3>

              <div className="mt-3 max-w-2xl space-y-3 leading-relaxed text-fg/85">
                {entry.body.map((paragraph, i) => (
                  <p key={i}>
                    <RichText>{paragraph}</RichText>
                  </p>
                ))}
              </div>

              {entry.tags ? (
                <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                  {entry.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-border px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
