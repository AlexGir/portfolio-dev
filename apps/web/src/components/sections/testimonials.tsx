import { Section } from '../ui/section';
import { testimonials } from '@/content/testimonials';

/**
 * Three quotes, laid out as a plain list rather than a carousel.
 *
 * The Webflow version used a slider, which hides two thirds of the content
 * behind an interaction nobody performs and needs JavaScript to say anything at
 * all. Three short quotes fit on the page; showing them is strictly better than
 * animating them.
 */
export function Testimonials() {
  return (
    <Section
      id="recommandations"
      eyebrow="Retours"
      title="Recommandations"
      lead="Des personnes avec qui j'ai travaillé au quotidien : deux développeurs et un chef de projet."
    >
      <ul className="reveal-group grid gap-px bg-border sm:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <li
            key={testimonial.author}
            // The grid draws its rules with a 1px gap over a border-coloured
            // background, so an odd count would leave the last cell empty and
            // visibly grey. The last quote spans both columns instead.
            className={`bg-bg p-6 sm:p-7 ${
              index === testimonials.length - 1 && testimonials.length % 2 === 1
                ? 'sm:col-span-2'
                : ''
            }`}
          >
            <figure className="flex h-full flex-col justify-between gap-6">
              <blockquote className="font-display text-lg leading-[1.45] text-fg/90">
                “{testimonial.quote}”
              </blockquote>
              <figcaption>
                <p className="numeral text-sm text-accent-text dark:text-accent">
                  {testimonial.author}
                </p>
                <p className="eyebrow mt-1 text-muted">{testimonial.role}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
