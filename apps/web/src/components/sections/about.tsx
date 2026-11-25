import { Section } from '../ui/section';
import { profile } from '@/content/profile';
import { RichText } from '../ui/rich-text';

export function About() {
  return (
    <Section
      id="about"
      eyebrow="Profil"
      title="À propos"
      lead="Développeur full stack, avec un bagage de conception d'interfaces qui n'est pas décoratif."
    >
      {/* The sans face, not the display one: the display is a grotesque here,
          and a grotesque at reading size over four paragraphs is tiring in a
          way the serif of the design site was not. */}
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
