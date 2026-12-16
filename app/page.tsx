import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { Faq } from '@/components/sections/faq';
import { Hero } from '@/components/sections/hero';
import { HowItWorks } from '@/components/sections/how-it-works';
import { Pillars } from '@/components/sections/pillars';
import { Refuses } from '@/components/sections/refuses';
import { Stats } from '@/components/sections/stats';
import { Verification } from '@/components/sections/verification';

/**
 * Band rhythm, which is the page's structure:
 *
 *   Hero            paper
 *   Pillars         canvas
 *   Verification    paper
 *   How it works    linen
 *   Refuses         DARK
 *   Stats           paper
 *   FAQ             canvas
 *   Closing+Footer  DARK
 *
 * Sections separate by a change of ground, never by a rule — a 1px line between
 * two full-width sections belongs to a different system. No two adjacent bands
 * share a ground, which is what stops a 256px void appearing where a boundary
 * should be.
 *
 * Two dark bands, non-adjacent, and the closing CTA is merged into the footer's
 * band rather than sitting in its own. Three would stop this being a light page.
 */
export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Pillars />
        <Verification />
        <HowItWorks />
        <Refuses />
        <Stats />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
