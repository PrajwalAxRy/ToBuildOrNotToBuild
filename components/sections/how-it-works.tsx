import { SectionHead } from '@/components/sections/section-head';
import { Reveal } from '@/components/ui/reveal';
import { HOW, STEPS } from '@/lib/content/landing';

/**
 * Connector-linked step cards — what replaces "here's how the flow works" as a
 * paragraph.
 *
 * The connector is a hairline on the CONTAINER, behind the cards, not a
 * pseudo-element on each one: a per-card connector overhangs the last card with
 * a line running off to nothing.
 *
 * Exactly one step is accent-marked, and it is step 04 rather than step 01. The
 * accent's job here is focal point, and the focal point is the verification —
 * the step that is the difference between this and a chat prompt. Marking the
 * first step instead would spend the accent on "start here", which the CTA
 * already says.
 */
export function HowItWorks() {
  return (
    <section id="how" className="rl-band-linen rl-section">
      <div className="rl-container">
        <SectionHead eyebrow={HOW.eyebrow} headline={HOW.headline} intro={HOW.intro} />

        <div className="rl-steps mt-16 grid-cols-5">
          {STEPS.map((step, i) => (
            <Reveal key={step.index} index={i}>
              <article
                className={step.active ? 'rl-step rl-step--active h-full' : 'rl-step h-full'}
              >
                <p className="rl-step__index">{step.index}</p>
                <h3 className="rl-h3 mt-3">{step.title}</h3>
                <p className="rl-sm mt-2">{step.line}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
