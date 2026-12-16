'use client';

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';

type RevealProps = {
  /** Stagger position within its own group. Cap at 6 — see below. */
  index?: number;
  className?: string;
  children: ReactNode;
};

/**
 * The entire motion vocabulary for entrances: fade from 0, rise 20px, 500ms,
 * once, staggered by index. Every element of every section uses this one
 * recipe — the variety in a Riley page comes from the content, not from the
 * choreography.
 *
 * Three things here are load-bearing:
 *
 * 1. `io.disconnect()` after firing. A reveal that replays on scroll-up is the
 *    fastest way to make a page feel cheap.
 * 2. The `prefers-reduced-motion` branch resolves to the END state immediately
 *    rather than observing. Stopping the transition without resolving would
 *    leave the element at `opacity: 0` forever — a blank page whose CSS is
 *    technically correct. The stylesheet covers this too; doing it here as well
 *    means the element never even mounts hidden.
 * 3. Only `opacity` and `transform` animate, so a revealing element occupies
 *    its final height from first paint and nothing shifts.
 */
export function Reveal({ index = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -12% 0px' },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className ? `rl-reveal ${className}` : 'rl-reveal'}
      data-revealed={shown}
      style={{ '--rl-i': Math.min(index, 6) } as CSSProperties}
    >
      {children}
    </div>
  );
}
