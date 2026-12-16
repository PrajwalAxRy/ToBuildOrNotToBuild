import { SectionHead } from '@/components/sections/section-head';
import { ArrowRight } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/reveal';
import { REFUSES, SWAPS } from '@/lib/content/landing';

/**
 * The page's one mid-page dark band, and it has to earn the inversion.
 *
 * It does: inversion is punctuation, and this is the only section written in a
 * genuinely different register — everything else describes what the product
 * does, and this one is an argument about what it refuses to do. It is also
 * non-adjacent to the closing band, which is the other rule. Two dark bands,
 * both spent deliberately.
 *
 * The shape is media.md's two-column mapping. Both columns are deliberately
 * unlabelled — the struck-out left and the arrow say what they are, and
 * labelling them would be the sentence the diagram exists to replace.
 *
 * The struck text is `.rl-struck` (--rl-muted, 4.85:1 inverted) rather than the
 * system's `.rl-discarded` (--rl-faint, 2.50:1 inverted). A visitor has to be
 * able to read what we are declining to do, or the argument does not land.
 */
export function Refuses() {
  return (
    <section id="refuses" className="rl-invert rl-section">
      <div className="rl-container">
        <SectionHead eyebrow={REFUSES.eyebrow} headline={REFUSES.headline} intro={REFUSES.intro} />

        <Reveal index={0} className="mt-14">
          <div className="rl-card mx-auto max-w-[880px] px-8 py-4">
            {SWAPS.map((swap) => (
              <div key={swap.refused} className="rl-swap">
                <p className="rl-sm rl-struck">{swap.refused}</p>
                <ArrowRight size={16} className="rl-swap__arrow" />
                <p className="rl-sm rl-t-ink">{swap.instead}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
