/**
 * Line icons, drawn here rather than pulled from a package.
 *
 * Six shapes is not worth a dependency, and hand-drawing them keeps every
 * stroke on `currentColor` so an icon inside a `.rl-invert` band flips with the
 * band instead of staying light and disappearing.
 *
 * None of these carry a colour — the call site decides, and the call site can
 * only decide with a token.
 *
 * Every icon here is decorative: each one sits beside a text label that already
 * says what it means, so they are all `aria-hidden` and none takes a `<title>`.
 * The attribute is written out on each element rather than folded into the
 * shared props helper — a linter cannot see through a spread, and an icon set
 * that trips `noSvgWithoutTitle` on every export teaches people to disable the
 * rule that would have caught a genuinely unlabelled icon later.
 */

type IconProps = { size?: number; className?: string };

const stroke = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: 'currentColor' as const,
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export function ArrowRight({ size = 14, className }: IconProps) {
  return (
    <svg {...stroke(size)} className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/** Rotates 45° to become a close mark when its accordion row opens. */
export function Plus({ size = 18, className }: IconProps) {
  return (
    <svg {...stroke(size)} className={className} aria-hidden="true">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function Check({ size = 14, className }: IconProps) {
  return (
    <svg {...stroke(size)} className={className} aria-hidden="true">
      <path d="m4 12.5 5 5 11-11" />
    </svg>
  );
}

export function Cross({ size = 14, className }: IconProps) {
  return (
    <svg {...stroke(size)} className={className} aria-hidden="true">
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

/** Marks a row that came from a fetched page rather than from the model. */
export function Globe({ size = 14, className }: IconProps) {
  return (
    <svg {...stroke(size)} className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18" />
    </svg>
  );
}

/** The brand mark: a filled ring, echoing the live dot. */
export function Mark({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  );
}
