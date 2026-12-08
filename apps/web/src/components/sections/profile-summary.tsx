import { Section } from '../ui/section';
import { profile } from '@/content/profile';
import { RichText } from '../ui/rich-text';

/**
 * The "accroche" of a CV: two paragraphs, no more.
 *
 * The portfolio version of this site put four paragraphs here, which is the
 * right length for someone who has already decided to read. On a one-page CV
 * the same four paragraphs are the block that gets skipped, so `profile.bio`
 * is now two paragraphs and there is no longer a long form to drift from.
 */
export function ProfileSummary() {
  return (
    <Section id="profil" eyebrow="Profil" title="En deux paragraphes">
      <div className="reveal-group max-w-3xl">
        {profile.bio.map((paragraph, index) => (
          <p
            key={index}
            className="border-t border-border py-5 leading-[1.7] text-fg/90 first:border-t-0 first:pt-0 sm:text-lg"
          >
            <RichText>{paragraph}</RichText>
          </p>
        ))}
      </div>
    </Section>
  );
}
