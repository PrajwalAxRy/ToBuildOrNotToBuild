import { JOURNEY_FRAGMENT } from '@/lib/content/landing';

/**
 * `.rl-track` is a `92px 1fr` grid with a 12px gap, so every lane starts 104px
 * in. Anything overlaid on the lanes has to start there too — and the two
 * overlays below need DIFFERENT properties to say the same thing:
 *
 * - The tick layer is `position: absolute` with both `left` and `right` set, so
 *   `left-[104px]` genuinely shrinks its box to match the lanes.
 * - The label row is `position: relative`, where `left` offsets the box
 *   visually without narrowing it. Using `left-[104px]` there pushed a
 *   full-width element 104px off the right edge of the page — it put 2px of
 *   horizontal overflow on the document and, worse, silently misaligned every
 *   milestone label from its own tick, because the labels' `left: X%` was a
 *   percentage of a box 104px wider than the lanes.
 *
 * A margin is the offset that shrinks a static box. Keep them different.
 */
const LANE_TICKS = 'left-[104px]';
const LANE_LABELS = 'ml-[104px]';

/**
 * Pillar 3's visual: the journey as overlapping bars on tracks.
 *
 * Four rules from the product spec are visible in the drawing itself, which is
 * the whole reason it is a drawing:
 *
 * 1. **Two kinds of bar, and they look different.** A solid, hard-edged accent
 *    bar carries a week range because someone else owns that clock — carrier
 *    registration takes two to three weeks whether the founder is brilliant or
 *    slow. A soft bar fading out to nothing carries no number, because "build
 *    the MVP" is unknowable and printing a number on it is a lie that becomes a
 *    source of shame when it slips. The reader learns the rule from the picture.
 * 2. **Bars anchor to each other, never to dates.** The overlaps are the point:
 *    the admin track starts long before the build ends.
 * 3. **No axis, no scale, no gridline.** A "month 4" rule would promise a date
 *    the model cannot keep, so there is nothing to measure against.
 * 4. **The critical path is not the code.** The accent bars are the focal
 *    point — one of the accent's three legitimate jobs — because the external
 *    clocks are exactly what the reader is meant to notice.
 */
export function JourneyFragment() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="rl-meta-sm rl-t-body">Your road to a paying customer</span>
        <span className="rl-meta-xs rl-t-body">9–13 wk not yours</span>
      </div>

      {/* Milestone labels, aligned to the same lane the bars use. */}
      <div className={`relative h-4 ${LANE_LABELS}`}>
        {JOURNEY_FRAGMENT.milestones.map((m) => (
          <span
            key={m.label}
            className="rl-meta-xs rl-t-body absolute top-0 -translate-x-1/2 whitespace-nowrap"
            style={{ left: `${m.at}%` }}
          >
            {m.label}
          </span>
        ))}
      </div>

      <div className="relative flex flex-col gap-2">
        {/* Milestone ticks run the full height of the chart, behind the bars. */}
        <div className={`pointer-events-none absolute inset-y-0 right-0 ${LANE_TICKS}`} aria-hidden>
          {JOURNEY_FRAGMENT.milestones.map((m) => (
            <span key={m.label} className="rl-milestone" style={{ left: `${m.at}%` }} />
          ))}
        </div>

        {JOURNEY_FRAGMENT.tracks.map((track) => (
          <div key={track.label} className="rl-track">
            <span className="rl-track__label">{track.label}</span>
            <div className="rl-track__lane">
              {track.bars.map((bar) => (
                <div
                  key={`${track.label}-${bar.start}`}
                  className={
                    bar.kind === 'clocked' ? 'rl-bar rl-bar--clocked' : 'rl-bar rl-bar--open'
                  }
                  style={{ left: `${bar.start}%`, width: `${bar.width}%` }}
                >
                  {'weeks' in bar && bar.weeks ? (
                    <span className="rl-bar__weeks">{bar.weeks}</span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="rl-xs">{JOURNEY_FRAGMENT.caption}</p>
    </div>
  );
}
