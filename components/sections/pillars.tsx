import { BriefFragment } from '@/components/fragments/brief-fragment';
import { CompetitorFragment } from '@/components/fragments/competitor-fragment';
import { JourneyFragment } from '@/components/fragments/journey-fragment';
import { SectionHead } from '@/components/sections/section-head';
import { Reveal } from '@/components/ui/reveal';
import { PILLARS, PILLAR_CARDS, type PillarCard } from '@/lib/content/landing';

const FRAGMENTS = {
  brief: BriefFragment,
  competitor: CompetitorFragment,
  journey: JourneyFragment,
} as const;

/**
 * The bento grid: a two-column layout where one card spans both.
 *
 * This is the house feature layout, and the span is doing real work rather than
 * being a flourish — it breaks the monotony of an even grid without needing a
 * second section, and the roadmap genuinely needs the width its chart asks for.
 *
 * Every card carries a drawn UI fragment, never a screenshot and never stock.
 * Each fragment was chosen to argue for its pillar rather than to decorate it:
 * a brief with visible unknowns, a competitor rendered from fields, and a chart
 * whose two kinds of bar teach the rule they encode.
 */
function Card({ card, index }: { card: PillarCard; index: number }) {
  const Fragment = FRAGMENTS[card.fragment];

  return (
    <Reveal index={index} className={card.wide ? 'col-span-2' : undefined}>
      <article className="rl-bento h-full">
        <div className="rl-bento__visual">
          <Fragment />
        </div>
        <div className="rl-bento__body">
          <p className="rl-meta">{card.index}</p>
          <h3 className="rl-h3">{card.title}</h3>
          <p className="rl-sm">{card.sentence}</p>
        </div>
      </article>
    </Reveal>
  );
}

export function Pillars() {
  return (
    <section id="pillars" className="rl-band-canvas rl-section">
      <div className="rl-container">
        <SectionHead eyebrow={PILLARS.eyebrow} headline={PILLARS.headline} intro={PILLARS.intro} />

        <div className="mt-16 grid grid-cols-2 items-stretch gap-6">
          {PILLAR_CARDS.map((card, i) => (
            <Card key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
