import { Reveal } from '@/components/ui/reveal';

type SectionHeadProps = {
  eyebrow: string;
  headline: string;
  /** At most two sentences. Past that, the section wants splitting. */
  intro?: string;
};

/**
 * The section head, used by every band except the two-up — where the heading
 * belongs inside the narrow column rather than above both.
 *
 * The eyebrow is the PLAIN variant. Riley allows two, and the choice is per
 * page rather than per section: the accent pill is spent once, in the hero, and
 * every head below it is neutral. Rotating between them would turn the accent
 * into decoration and rule 4 would stop meaning anything.
 */
export function SectionHead({ eyebrow, headline, intro }: SectionHeadProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <Reveal index={0}>
        <p className="rl-eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal index={1} className="mt-3 max-w-[760px]">
        <h2 className="rl-h1">{headline}</h2>
      </Reveal>
      {intro ? (
        <Reveal index={2} className="mt-5 max-w-[640px]">
          <p className="rl-lead">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
