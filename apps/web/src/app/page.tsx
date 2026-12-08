import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Hero } from '@/components/sections/hero';
import { ProfileSummary } from '@/components/sections/profile-summary';
import { Stack } from '@/components/sections/stack';
import { Experience } from '@/components/sections/experience';
import { Projects } from '@/components/sections/projects';
import { Testimonials } from '@/components/sections/testimonials';
import { Faq } from '@/components/sections/faq';
import { Contact } from '@/components/sections/contact';

/**
 * One page, read as a CV: who, what he knows, where he has worked, what he has
 * built, what others say, the practical questions, then how to reach him.
 *
 * The order is the one a recruiter actually follows. The stack comes second,
 * before any history, because on a developer profile it is the filter: a
 * reader who does not find the technologies of their job description stops
 * there, whatever the rest of the page says. Experience then backs the stack
 * up, and the projects give it artefacts.
 *
 * The full case studies are still shipped at `/work/[slug]` and linked from
 * every project row. This page is the summary, not the whole site.
 */
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <Hero />
        <ProfileSummary />
        <Stack />
        <Experience />
        <Projects />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
