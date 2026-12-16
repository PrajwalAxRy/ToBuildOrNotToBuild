import { Reveal } from '@/components/ui/reveal';
import { BRAND, CLOSING, FOOTER } from '@/lib/content/landing';

/**
 * The closing CTA and the footer, in ONE inverted band.
 *
 * They are merged rather than stacked because two adjacent dark bands must
 * never render as two — a hairline between them would produce the seam the
 * whole system avoids, and a ground change is impossible when both grounds are
 * the same. So this is a single `.rl-invert` with a hairline dividing its
 * internal parts, which is a different thing from a section boundary.
 *
 * The CTA carries one line and one button, with no subcopy. Every reference
 * this system came from is unanimous on that, and it is the one place the page
 * should not be padded.
 *
 * It sets `--rl-h1` rather than `--rl-display`: display is one per page and the
 * hero owns it. The skill's dark-band note describes the references' closing
 * lines as display-sized, but "one per page" is the harder rule and it is the
 * one the type audit enforces.
 *
 * The footer's shape came from a reference the user supplied: a compact link
 * row and meta up top, a hairline, then one enormous wordmark bled to the
 * container edges as the page's last gesture.
 */
export function SiteFooter() {
  return (
    <footer className="rl-invert">
      {/* Closing CTA. One line, one button, nothing else. */}
      <div id="start" className="rl-container flex flex-col items-center pt-32 pb-28 text-center">
        <Reveal index={0}>
          <h2 className="rl-h1">{CLOSING.headline}</h2>
        </Reveal>
        {/* `#closing-cta` is watched by the header, which hides its own primary
            whenever this one is on screen. Two identical filled CTAs in one
            viewport is a real ambiguity, not a house style. */}
        <Reveal index={1} className="mt-9">
          <span id="closing-cta" className="inline-block">
            <a href="#top" className="rl-btn rl-btn--primary rl-btn--lg">
              {CLOSING.cta}
            </a>
          </span>
        </Reveal>
      </div>

      {/* Footer proper. */}
      <div className="rl-container pb-10">
        <div className="flex items-baseline justify-between gap-10">
          <nav aria-label="Footer" className="flex items-center gap-7">
            {FOOTER.links.map((link) => (
              <a key={link.href} href={link.href} className="rl-header__nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <span className="flex items-center gap-2.5">
            <span className="rl-dot" />
            <span className="rl-meta">{FOOTER.status}</span>
          </span>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-10">
          <p className="rl-xs">
            © {FOOTER.year} {BRAND.name}
          </p>
          <p className="rl-xs">{FOOTER.note}</p>
        </div>

        <hr className="rl-hr mt-8" />

        {/* The last gesture. Decorative and aria-hidden — the readable wordmark
            is in the header and in the link row above. */}
        <div className="rl-watermark__frame mt-10">
          <span className="rl-watermark" aria-hidden>
            {BRAND.wordmark}
          </span>
        </div>
      </div>
    </footer>
  );
}
