import { Check, Cross, Globe } from '@/components/ui/icons';
import { HERO_PANEL } from '@/lib/content/landing';

/**
 * The hero product panel, drawn in markup.
 *
 * A screenshot of our own UI would be blurrier, could not read our tokens, and
 * would go stale the moment the product moved. This uses the same chips, rows
 * and type scale the real product will.
 *
 * It is caught mid-run and it shows a discard. A fragment of a happy path with
 * no tension is decoration; the single claim this product lives on is that a
 * finding whose excerpt cannot be located in the fetched page does not survive,
 * so the panel has to show one not surviving.
 *
 * Server component — nothing here needs to be interactive.
 */
export function RunConsole() {
  return (
    <div className="rl-panel-xl rl-lift-panel overflow-hidden">
      {/* Chrome. The live dot is the page's only pulsing element. */}
      <div className="rl-line-b flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="rl-dot rl-dot--live" />
          <span className="rl-meta">{HERO_PANEL.runId}</span>
        </div>
        <span className="rl-chip rl-chip--accent">{HERO_PANEL.status}</span>
      </div>

      {/* The idea under research, so the panel is about something. */}
      <div className="rl-line-b px-6 py-4">
        <p className="rl-meta-sm">Idea</p>
        <p className="rl-sub rl-t-ink mt-1">{HERO_PANEL.idea}</p>
      </div>

      <div className="grid grid-cols-[268px_1fr]">
        {/* Left rail — the five dimensions, every idea, no routing. */}
        <div className="rl-line-r px-6 py-5">
          <p className="rl-meta-sm">Dimensions</p>
          <ul className="mt-4 flex flex-col gap-3">
            {HERO_PANEL.dimensions.map((d) => (
              <li key={d.name} className="flex items-baseline justify-between gap-3">
                <span className={d.state === 'queued' ? 'rl-sm rl-t-muted' : 'rl-sm rl-t-ink'}>
                  {d.name}
                </span>
                {d.state === 'running' ? (
                  <span className="rl-meta-xs rl-t-accent whitespace-nowrap">{d.count}</span>
                ) : (
                  <span className="rl-meta-xs whitespace-nowrap">{d.count || '—'}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — evidence landing as it is verified. */}
        <div className="px-6 py-5">
          <p className="rl-meta-sm">Findings</p>
          <ul className="mt-4 flex flex-col gap-2">
            {HERO_PANEL.findings.map((f) => {
              const discarded = f.state === 'discarded';
              return (
                <li key={f.source} className="rl-row">
                  <Globe size={14} className="rl-row__icon" />
                  <div className="min-w-0 flex-1">
                    <p
                      className={discarded ? 'rl-sm rl-struck truncate' : 'rl-sm rl-t-ink truncate'}
                    >
                      {f.claim}
                    </p>
                    <p className="rl-meta-xs mt-1 truncate">{f.source}</p>
                  </div>
                  {discarded ? (
                    <span className="rl-chip">
                      <Cross size={10} />
                      Discarded
                    </span>
                  ) : (
                    <span className="rl-chip rl-chip--positive">
                      <Check size={10} />
                      Verified
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Footer counters. Mono carries counts, never a sentence. */}
      <div className="rl-line-t flex items-center justify-between px-6 py-3">
        <span className="rl-meta-sm">{HERO_PANEL.footer.fetched}</span>
        <span className="rl-meta-sm">{HERO_PANEL.footer.discarded}</span>
      </div>
    </div>
  );
}
