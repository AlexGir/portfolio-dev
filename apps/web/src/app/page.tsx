import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Hero } from '@/components/sections/hero';
import { WorkPreview } from '@/components/sections/work-preview';
import { Stack } from '@/components/sections/stack';
import { Journey } from '@/components/sections/journey';
import { About } from '@/components/sections/about';
import { Testimonials } from '@/components/sections/testimonials';
import { Faq } from '@/components/sections/faq';
import { Contact } from '@/components/sections/contact';

/**
 * Order: the work, then the capabilities, then the person, then the proof from
 * others, then the admin questions.
 *
 * A technical recruiter scanning a portfolio is looking for what was built and
 * what it runs on, not a biography. Putting the case studies directly under the
 * hero means the highest-value content sits at the entry point, and this is
 * also the order the header nav advertises.
 */
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <Hero />
        <WorkPreview />
        <Stack />
        <Journey />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
