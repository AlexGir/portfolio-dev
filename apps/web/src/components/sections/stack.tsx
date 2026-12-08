import { Section } from '../ui/section';
import { coreSkills, stackAreas } from '@/content/stack';

/**
 * The section this version of the site is built around: the technologies, up
 * front and dense enough to be read in one pass.
 *
 * Two levels on purpose. The top band is the shortlist a recruiter matches
 * against a job description in a few seconds; the grid below it is the same
 * claim broken down by area, so the shortlist is backed rather than asserted.
 * No per-area counters and no prose beyond one line each: this is a skills
 * table, and the case studies are where the depth belongs.
 */
export function Stack() {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="Compétences"
      lead="Ce sur quoi j'interviens concrètement, du schéma de base de données jusqu'au serveur qui sert la page."
    >
      <div className="reveal">
        <p className="eyebrow text-muted">Au quotidien</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {coreSkills.map((skill) => (
            <li
              key={skill}
              className="border-2 border-accent px-3.5 py-1.5 font-mono text-xs tracking-wide text-fg"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <ul className="reveal-group mt-12 grid gap-px bg-border sm:grid-cols-2">
        {stackAreas.map((area, index) => (
          <li
            key={area.title}
            // An odd number of areas would leave the last cell showing the
            // border colour through the 1px grid gap, so the last one spans
            // both columns. Same device as the recommendations grid.
            className={`bg-bg p-6 ${
              index === stackAreas.length - 1 && stackAreas.length % 2 === 1 ? 'sm:col-span-2' : ''
            }`}
          >
            <h3 className="flex items-center gap-2.5 font-display text-lg">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--ink)]"
              />
              {area.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{area.summary}</p>

            <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5">
              {area.skills.map((skill) => (
                <li
                  key={skill}
                  className="border border-border px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-fg/75"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
