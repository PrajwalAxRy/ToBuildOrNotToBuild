'use client';

import { Mark } from '@/components/ui/icons';
import { BRAND, NAV } from '@/lib/content/landing';
import { useEffect, useState } from 'react';

/**
 * Two scroll-driven states, and they are driven by different things on purpose.
 *
 * `data-scrolled` adds the header's hairline once the page has moved at all, so
 * at rest the bar reads as part of the hero band rather than as something
 * sitting on top of it.
 *
 * `data-shown` on the CTA is the more interesting one. Riley allows exactly one
 * primary button per viewport, and notes that two of the reference sites break
 * that rule by putting an identical filled CTA in the nav and in the hero. The
 * resolution is to keep the rule: the header's CTA is shown only in the stretch
 * of the page where no OTHER primary is on screen.
 *
 * It watches BOTH page primaries, not just the hero's. Watching only the hero
 * looks correct for most of the scroll and then fails at the very bottom, where
 * the header CTA and the closing CTA sit on screen together saying the same
 * words — which is exactly the ambiguity the rule exists to prevent. Caught by
 * sampling the visible-primary count every 450px down the page, not by looking:
 * the two are 700px apart vertically and never appear side by side.
 *
 * It is held with `opacity` + `pointer-events`, so while hidden it still has a
 * bounding box. A Playwright hover on it will time out with "intercepts pointer
 * events" — that is the feature working, not a z-index bug. Scope selectors to
 * `main` when probing the real primary.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [ctaShown, setCtaShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = ['hero-cta', 'closing-cta']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    // One observer, several targets: the header's CTA appears only when every
    // watched primary is off screen, so `visible` has to track them together
    // rather than being derived from whichever entry fired last.
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setCtaShown(visible.size === 0);
      },
      { rootMargin: '-72px 0px 0px 0px' },
    );

    for (const el of targets) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <header className="rl-header" data-scrolled={scrolled}>
      <div className="rl-container flex h-[72px] items-center justify-between">
        <a href="#top" className="rl-wordmark">
          <Mark size={20} />
          {BRAND.name}
        </a>

        <nav aria-label="Sections" className="flex items-center gap-8">
          {NAV.map((link) => (
            <a key={link.href} href={link.href} className="rl-header__nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="rl-header__cta" data-shown={ctaShown}>
          <a href="#start" className="rl-btn rl-btn--primary" tabIndex={ctaShown ? 0 : -1}>
            Describe your idea
          </a>
        </div>
      </div>
    </header>
  );
}
