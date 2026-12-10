import { Container } from '../ui/container';
import { profile } from '@/content/profile';

/**
 * The CV masthead: who, what, where, and how to reach him, without a scroll.
 *
 * Deliberately shorter than a portfolio hero. The headline is one sentence,
 * and the four facts below it are the ones a recruiter checks before reading
 * anything else, set as a definition list so the labels are structural rather
 * than decorative.
 */
export function Hero() {
  // Set on two lines at display size; the content file stays the source of truth.
  const [firstName, ...lastName] = profile.name.split(' ');

  return (
    <section className="grain relative overflow-hidden">
      {/* A single oversized accent field, bled off the right edge. */}
      <div
        aria-hidden="true"
        className="accent-field pointer-events-none absolute -top-40 -right-32 -z-10 h-[34rem] w-[34rem] rounded-full bg-accent opacity-[0.13] blur-3xl dark:opacity-25"
      />

      <Container>
        <div className="grid gap-x-10 border-b border-border pt-14 pb-12 sm:pt-20 sm:pb-16 lg:grid-cols-[10rem_minmax(0,1fr)]">
          <p className="eyebrow animate-fade-up pt-3 text-accent-text lg:text-right dark:text-accent">
            {profile.role}
          </p>

          <div>
            <h1
              className="display-xl animate-fade-up font-display"
              style={{ animationDelay: '80ms' }}
            >
              {firstName}
              {lastName.length > 0 ? (
                <>
                  <br />
                  {lastName.join(' ')}
                </>
              ) : null}
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-fg/80 sm:text-xl"
              style={{ animationDelay: '160ms' }}
            >
              {profile.headline}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ animationDelay: '240ms' }}
            >
              <a
                href="#contact"
                data-umami-event="cta-contact"
                data-umami-event-source="hero"
                className="bg-accent-strong px-6 py-3 text-sm font-medium text-accent-fg transition-transform duration-200 hover:-translate-y-0.5"
              >
                Me contacter
              </a>
              <a
                href="#work"
                data-umami-event="cta-projets"
                className="border-b-2 border-rule pb-1 text-sm font-medium transition-colors hover:border-accent hover:text-accent-text dark:hover:text-accent"
              >
                Voir les projets
              </a>
              {profile.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  data-umami-event="reseau-ouvert"
                  data-umami-event-reseau={social.label}
                  data-umami-event-source="hero"
                  className="border-b-2 border-transparent pb-1 text-sm font-medium text-muted transition-colors hover:border-rule hover:text-fg"
                >
                  {social.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Identity block: a CV header row, label above value. */}
        <dl
          className="animate-fade-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ animationDelay: '320ms' }}
        >
          {profile.facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`border-b border-border py-4 lg:border-b-0 lg:py-5 lg:pr-6 ${
                index > 0 ? 'lg:border-l lg:border-border lg:pl-6' : ''
              }`}
            >
              <dt className="eyebrow text-accent-text dark:text-accent">{fact.label}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-fg/85">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="flex items-center gap-2.5 py-5 text-sm text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Disponible dès à présent · {profile.location}
        </p>
      </Container>
    </section>
  );
}
