import { Reveal } from '@/components/ui/reveal';
import { STATS } from '@/lib/content/landing';

/**
 * Four figures, in the figure tier — mono and tabular, because a number is not
 * a heading and digits in a row have to align.
 *
 * Every one carries a source line. A figure without a receipt is precisely the
 * thing this product exists to argue against, so it would be strange for its
 * own marketing page to assert one. These sources are honest about what they
 * are: "per run" and "by design" are product facts, not research findings, and
 * saying so is better than dressing them up as evidence.
 *
 * No count-up animation. The reveal is the page's only entrance, and a number
 * that ticks would be a second one competing with it.
 */
export function Stats() {
  return (
    <section className="rl-band-paper rl-section-tight">
      <div className="rl-container grid grid-cols-4 gap-10">
        {STATS.map((stat, i) => (
          <Reveal key={stat.label} index={i}>
            <p className="rl-stat__value">{stat.value}</p>
            <p className="rl-stat__label">{stat.label}</p>
            <p className="rl-stat__source">{stat.source}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
