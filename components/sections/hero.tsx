import { RunConsole } from '@/components/fragments/run-console';
import { ArrowRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/reveal';
import { HERO } from '@/lib/content/landing';

/**
 * The one `--rl-display` headline on the page, and the one `.rl-bloom`.
 *
 * The CTA block is the system's standard pairing and nothing else: a near-black
 * primary with an accent text link beside it. There is no accent-filled button
 * anywhere in Riley — white on the accent measures 3.39:1 and cannot be made
 * accessible at any size — so the accent's job here is the link.
 *
 * `#hero-cta` is the anchor the header watches: its primary stays hidden until
 * this one has left the viewport, so two identical primaries are never both on
 * screen.
 */
export function Hero() {
  return (
    <section id="top" className="rl-band-paper rl-bloom-host">
      <div className="rl-container flex flex-col items-center pt-24 pb-32 text-center">
        <Reveal index={0}>
          <p className="rl-eyebrow-pill">{HERO.eyebrow}</p>
        </Reveal>

        <Reveal index={1} className="mt-7 max-w-[920px]">
          <h1 className="rl-display">{HERO.headline}</h1>
        </Reveal>

        <Reveal index={2} className="mt-6 max-w-[660px]">
          <p className="rl-lead">{HERO.subcopy}</p>
        </Reveal>

        <Reveal index={3} className="mt-10">
          <div id="hero-cta" className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-6">
              <a href="#start" className="rl-btn rl-btn--primary rl-btn--lg">
                {HERO.primaryCta}
              </a>
              <a href="#pillars" className="rl-link">
                {HERO.secondaryCta}
                <ArrowRight className="rl-link__arrow" />
              </a>
            </div>
            <p className="rl-hint">{HERO.hint}</p>
          </div>
        </Reveal>

        {/* The bloom is tethered to the panel — a glow bound to a surface reads
            as the product emitting light, where the same gradient floating free
            reads as decoration covering for an undecided area. One per page. */}
        <Reveal index={4} className="mt-20 w-full">
          <div className="rl-bloom text-left">
            <RunConsole />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
