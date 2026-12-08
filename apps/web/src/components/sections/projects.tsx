import Link from 'next/link';
import { Section } from '../ui/section';
import { caseStudies } from '@/content/case-studies';

/**
 * Projects as CV entries rather than portfolio cards.
 *
 * The portfolio version gave each project a generated cover and a full-width
 * card; here a project is one row: what it is, what it ran on, the two figures
 * that matter, and a link. The covers are gone on purpose — on a page whose
 * job is to be scanned, an abstract image is the thing between the reader and
 * the stack list.
 *
 * Only the first two impact metrics are shown. Each row still links to its
 * full case study, so nothing is lost: the depth moved, it was not removed.
 */
export function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Réalisations"
      title="Projets"
      lead="Deux projets professionnels chez SKALES et deux projets personnels. Chaque ligne renvoie à l'étude de cas technique, avec les options écartées et des extraits du code réel."
    >
      <ol className="reveal-group">
        {caseStudies.map((study) => (
          <li
            key={study.slug}
            className="grid gap-x-8 gap-y-2 border-t border-border py-8 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <p className="eyebrow pt-1 text-accent-text dark:text-accent">{study.year}</p>

            <div>
              <h3 className="font-display text-xl sm:text-2xl">
                <Link
                  href={`/work/${study.slug}`}
                  className="transition-colors hover:text-accent-text dark:hover:text-accent"
                >
                  {study.title}
                </Link>
              </h3>
              <p className="eyebrow mt-2 text-muted">{study.sector}</p>

              <p className="mt-3 max-w-2xl leading-relaxed text-fg/85">{study.summary}</p>

              {/* The two headline figures, as a definition list so the value
                  and its label stay associated without a table. */}
              <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
                {study.impact.slice(0, 2).map((metric) => (
                  <div key={metric.label}>
                    <dt className="eyebrow text-muted">{metric.label}</dt>
                    <dd className="numeral mt-1 font-display text-lg text-accent-text dark:text-accent">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-1.5">
                {study.stack.map((item) => (
                  <li
                    key={item}
                    className="border border-border px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href={`/work/${study.slug}`}
                  className="border-b-2 border-rule pb-0.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent-text dark:hover:text-accent"
                >
                  Étude de cas →
                </Link>

                {study.links?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    data-umami-event="lien-projet-ouvert"
                    data-umami-event-projet={study.slug}
                    className="text-sm text-muted transition-colors hover:text-accent-text dark:hover:text-accent"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>

              {study.linksNote ? (
                <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted">
                  {study.linksNote}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <Link
        href="/work"
        className="mt-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent-text dark:hover:text-accent"
      >
        Toutes les études de cas →
      </Link>
    </Section>
  );
}
