import Link from 'next/link';
import { Section } from '../ui/section';
import { projects } from '@/content/projects';

/**
 * Four short entries: what it is, what it runs on, and a link when the code
 * can be read.
 *
 * No covers, no figures, no narrative. Two of these projects belong to SKALES
 * and the honest way to tell them in depth would be through product outcomes,
 * which is the other portfolio's subject. The two whose code is mine keep a
 * full case study, linked from the row.
 */
export function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Réalisations"
      title="Projets"
      lead="Deux projets menés chez SKALES et deux projets personnels dont le code est à moi."
    >
      <ul className="reveal-group">
        {projects.map((project) => (
          <li
            key={project.name}
            className="grid gap-x-8 gap-y-2 border-t border-border py-7 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <div className="pt-1">
              <p className="eyebrow text-accent-text dark:text-accent">{project.period}</p>
              <p className="eyebrow mt-1.5 text-muted">{project.context}</p>
            </div>

            <div>
              <h3 className="font-display text-xl sm:text-2xl">{project.name}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-fg/85">{project.summary}</p>

              <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="border border-border px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {project.caseStudy || project.links ? (
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {project.caseStudy ? (
                    <Link
                      href={`/work/${project.caseStudy}`}
                      className="group border-b-2 border-rule pb-0.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent-text dark:hover:text-accent"
                    >
                      Étude de cas{' '}
                      <span aria-hidden="true" className="arrow">
                        →
                      </span>
                    </Link>
                  ) : null}

                  {project.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      data-umami-event="lien-projet-ouvert"
                      data-umami-event-projet={project.name}
                      className="text-sm text-muted transition-colors hover:text-accent-text dark:hover:text-accent"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}

              {project.note ? <p className="mt-3 text-xs text-muted">{project.note}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
