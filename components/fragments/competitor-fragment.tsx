import { COMPETITOR_FRAGMENT } from '@/lib/content/landing';

/**
 * Pillar 2's visual: one competitor card.
 *
 * Every value here is a labelled field rather than a sentence, which is the
 * point — a competitor rendered from fields cannot drift the way a paragraph
 * written about it can. The price stays the price.
 *
 * The card carries its source. A number with no receipt is the exact thing this
 * product exists to argue against, so it would be strange for the marketing
 * page to show one.
 */
export function CompetitorFragment() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="rl-meta-sm rl-t-body">Who else does this</span>
        <span className="rl-meta-xs rl-t-body">1 of 6</span>
      </div>

      <div className="rl-row flex-col items-stretch gap-0 p-0">
        <div className="rl-line-b flex items-center justify-between gap-3 px-3 py-2.5">
          <span className="rl-sub rl-t-ink">{COMPETITOR_FRAGMENT.name}</span>
          <span className="flex gap-1.5">
            {COMPETITOR_FRAGMENT.chips.map((chip) => (
              <span key={chip} className="rl-chip">
                {chip}
              </span>
            ))}
          </span>
        </div>

        <dl className="flex flex-col">
          {COMPETITOR_FRAGMENT.rows.map((row) => (
            <div
              key={row.label}
              className="rl-line-b grid grid-cols-[84px_1fr] items-baseline gap-3 px-3 py-2"
            >
              <dt className="rl-meta-xs">{row.label}</dt>
              <dd className="rl-sm rl-t-ink">{row.value}</dd>
            </div>
          ))}
        </dl>

        <p className="rl-xs px-3 py-2.5">{COMPETITOR_FRAGMENT.learn}</p>
      </div>

      <p className="rl-meta-xs rl-t-body">{COMPETITOR_FRAGMENT.source}</p>
    </div>
  );
}
