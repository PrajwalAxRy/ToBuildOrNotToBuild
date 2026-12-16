'use client';

import { SectionHead } from '@/components/sections/section-head';
import { Plus } from '@/components/ui/icons';
import { Reveal } from '@/components/ui/reveal';
import { FAQ, FAQS } from '@/lib/content/landing';
import { useId, useState } from 'react';

/**
 * Bottom-border rows, no cards. A card around each accordion row would double
 * the border count for nothing.
 *
 * The trigger is a real `<button>` with `aria-expanded` and `aria-controls`, so
 * it is reachable and announced correctly, and the plus rotates 45° into a
 * close mark rather than swapping to a second icon.
 *
 * The answers are the one place on this page where prose is uncapped: a
 * question deserves a real answer, and the text budget bans filler rather than
 * length. They still get a measure so the line length stays readable.
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="rl-band-canvas rl-section">
      <div className="rl-container">
        <SectionHead eyebrow={FAQ.eyebrow} headline={FAQ.headline} />

        <Reveal index={0} className="mt-14">
          <div className="mx-auto max-w-[820px]">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              const panelId = `${baseId}-panel-${i}`;
              const triggerId = `${baseId}-trigger-${i}`;

              return (
                <div key={faq.q} className="rl-accordion__row">
                  <button
                    type="button"
                    id={triggerId}
                    className="rl-accordion__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {faq.q}
                    <Plus className="rl-accordion__icon" />
                  </button>

                  {/* A <section> with an accessible name IS role="region", so
                      this is the ARIA accordion pattern written with the
                      semantic element rather than the explicit role. */}
                  {isOpen ? (
                    <section
                      id={panelId}
                      aria-labelledby={triggerId}
                      className="rl-accordion__content"
                    >
                      <p className="rl-body">{faq.a}</p>
                    </section>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
