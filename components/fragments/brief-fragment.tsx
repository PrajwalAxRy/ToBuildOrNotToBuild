import { BRIEF_FRAGMENT } from '@/lib/content/landing';

/**
 * Pillar 1's visual: the idea brief, with two fields visibly unanswered.
 *
 * This is the argument for "nothing is invented to fill a field", and it makes
 * it better than a sentence about it could. A field the user did not answer
 * carries the word UNKNOWN and flows into the open questions — showing that is
 * more convincing than claiming it.
 *
 * UNKNOWN renders as a neutral chip rather than a caution one. It is a state,
 * not a problem: the entire premise is that an early-stage person does not know
 * their pricing or their channel, and tinting it amber would say otherwise.
 */
export function BriefFragment() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="rl-meta-sm rl-t-body">{BRIEF_FRAGMENT.title}</span>
        <span className="rl-meta-xs rl-t-body">{BRIEF_FRAGMENT.status}</span>
      </div>

      <ul className="flex flex-col gap-2">
        {BRIEF_FRAGMENT.fields.map((field) => (
          <li key={field.label} className="rl-row items-start">
            <div className="min-w-0 flex-1">
              <p className="rl-meta-xs">{field.label}</p>
              {field.value ? (
                <p className="rl-sm rl-t-ink mt-1">{field.value}</p>
              ) : (
                <p className="mt-1">
                  <span className="rl-chip">Unknown</span>
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <p className="rl-meta-xs rl-t-body">{BRIEF_FRAGMENT.note}</p>
    </div>
  );
}
