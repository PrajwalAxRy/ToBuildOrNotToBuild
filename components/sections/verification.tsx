import { VerifyFragment } from '@/components/fragments/verify-fragment';
import { ArrowRight, Check } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/reveal';
import { VERIFY } from '@/lib/content/landing';

/**
 * The two-up explanation: the asymmetric 420px + 1fr grid, with the argument in
 * the narrow column and the artifact in the wide one.
 *
 * This section gets real prose — two full sentences — because it is the one
 * claim that needs an actual explanation rather than a component. The text
 * budget bans filler, not text: what is banned is the sentence that restates
 * the headline, and neither of these does.
 *
 * The third sentence became the fragment beside it.
 */
export function Verification() {
  return (
    <section id="verify" className="rl-band-paper rl-section">
      <div className="rl-container grid grid-cols-[420px_1fr] items-start gap-20">
        <div>
          <Reveal index={0}>
            <p className="rl-eyebrow">{VERIFY.eyebrow}</p>
          </Reveal>

          <Reveal index={1} className="mt-3">
            <h2 className="rl-h1">{VERIFY.headline}</h2>
          </Reveal>

          <Reveal index={2} className="mt-5">
            <p className="rl-body">{VERIFY.body}</p>
          </Reveal>

          <Reveal index={3} className="mt-7">
            <ul className="flex flex-col gap-3">
              {VERIFY.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check size={15} className="rl-t-muted mt-0.5 shrink-0" />
                  <span className="rl-sm">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal index={4} className="mt-8">
            <a href="#faq" className="rl-link">
              {VERIFY.linkLabel}
              <ArrowRight className="rl-link__arrow" />
            </a>
          </Reveal>
        </div>

        <Reveal index={2}>
          <VerifyFragment />
        </Reveal>
      </div>
    </section>
  );
}
