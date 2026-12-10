import Link from 'next/link';
import type { CaseStudy } from '@/content/case-studies';

/**
 * Links to the other case studies at the bottom of one.
 *
 * Not "previous / next": with two studies published, those two labels point at
 * the same page, which reads as a bug. A plain list of the others says the
 * truth whatever the count, and collapses to a single link today.
 */
export function CaseStudyNav({ others }: { others: CaseStudy[] }) {
  if (others.length === 0) return null;

  return (
    <nav
      aria-label="Autres études de cas"
      className={`grid gap-px overflow-hidden rounded-lg border border-border bg-border ${
        others.length > 1 ? 'sm:grid-cols-2' : ''
      }`}
    >
      {others.map((study) => (
        <Link
          key={study.slug}
          href={`/work/${study.slug}`}
          className="group bg-bg p-6 transition-colors hover:bg-surface"
        >
          <p className="eyebrow text-muted">Autre étude de cas</p>
          <p className="mt-2 font-display text-lg transition-colors group-hover:text-accent">
            {study.title}
          </p>
        </Link>
      ))}
    </nav>
  );
}
