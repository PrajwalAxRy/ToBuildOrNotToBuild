# Media plan — landing page

One entry per visual area on `/`. Read `riley-design/references/media.md` before
changing any of them.

## Standing art direction

These apply to every entry below, so no entry repeats them.

- **Warm paper, never grey.** Colours are named in words here, never as hex, so
  this file survives a token change.
- **Product surfaces are drawn in code.** Never a screenshot of our own UI,
  never a video of a mockup. A screenshot is blurrier, can't read our tokens,
  goes stale the moment the product moves, and no screen reader can read it.
- **A fragment must argue for the product.** One showing a happy path with no
  tension is decoration.
- **If a photograph ever lands here**, it goes near-monochrome and warm-biased,
  scrimmed *light* not dark, with a hairline and a radius. Every instinct
  inherited from a dark system inverts.

---

## Current state: no slots, no placeholders

Every visual area on this page is filled, and all five are code-drawn — option 1
on media.md's decision tree, which is where a product surface is supposed to
stop. **The page ships complete with zero generated assets present**, and
nothing below is load-bearing.

| # | Area | File | What it is | Upgradeable? |
|---|---|---|---|---|
| 1 | Hero product panel | `components/fragments/run-console.tsx` | The run console mid-stream: five dimensions, four findings landing, one struck through and `DISCARDED`, counters below. Carries the page's one `.rl-bloom`. | **DO NOT REPLACE** — see below |
| 2 | Pillar 1 visual | `components/fragments/brief-fragment.tsx` | The idea brief. Three answered fields, two carrying an `UNKNOWN` chip. | No |
| 3 | Pillar 2 visual | `components/fragments/competitor-fragment.tsx` | One competitor card rendered from labelled fields, with its source. | No |
| 4 | Pillar 3 visual | `components/fragments/journey-fragment.tsx` | Six tracks, three hard-edged accent bars carrying week ranges, three soft open-ended bars, two milestone ticks. | No |
| 5 | Verification artifact | `components/fragments/verify-fragment.tsx` | The excerpt check, shown passing and shown failing. | No |
| 6 | Favicon | `app/icon.svg` | The ring mark. Carries two hex literals no stylesheet can reach — see the comment in the file. | No |

### Why the hero panel must not be "upgraded"

It will be tempting to swap it for a recorded clip of the real product once one
exists. Don't. It is a **live DOM approximation of the thing being claimed**, and
that beats a video of the same thing for four reasons that all still apply after
the product ships: it reads our tokens so it can never drift from the design, it
responds to the viewport, it is real text for a screen reader, and it costs no
bytes. A clip would be a screenshot with extra steps.

The one legitimate change is to make it **more accurate** as the real console
takes shape — same idiom, better fidelity.

### Why every fragment shows something failing

Each one was chosen so the visual carries the argument the copy is not allowed
to repeat:

- The brief shows two `UNKNOWN` fields — proving "nothing is invented to fill a
  field" better than a sentence about it could.
- The run console and the verification artifact both show a discard — the single
  claim this product lives on is that unverifiable findings don't survive, so
  something has to be shown not surviving.
- The journey chart shows the admin track starting long before the build ends —
  the realisation the whole section exists to produce.

If someone edits these to look tidier, the page stops making its argument.

---

## Real gaps

Ordered. A gap outranks an upgrade.

### 1. There is no Open Graph image — HIGHEST PRIORITY

`app/layout.tsx` declares `openGraph` title and description but **no image**, so
every shared link previews as bare text. Sharing is how this product would
spread, which makes this the most expensive missing asset on the page.

```
kind      static image
ratio     1200 × 630, PNG
subject   The run console fragment, cropped to the findings column, with one
          row visibly struck through and marked DISCARDED. Wordmark bottom-left.
treatment Warm paper ground. Near-black type. The single warm orange appears
          once, on the live dot. No gradient, no glow, no photograph.
text      "Arrive with a hunch. Leave with something you can defend." — set in
          Geist semibold at the display step's proportions.
delivery  → public/og/landing.png
```

**The exact code change that swaps it in**, in `app/layout.tsx`:

```ts
openGraph: {
  type: 'website',
  title: '…',
  description: '…',
  images: ['/og/landing.png'],   // ← add this line
},
```

`metadataBase` is already set, so a root-relative path resolves to an absolute
URL in the rendered tag without any further change.

Best produced by screenshotting the real panel at 1200×630 rather than
generating it — it is our own product surface, so rule 1 of the decision tree
still applies.

### 2. No `apple-icon.png`

`app/icon.svg` covers the favicon. iOS home-screen saves fall back to a
screenshot. Low priority — this product has no reason to be saved to a home
screen yet.

---

## Deliberately absent

- **Logo marquee.** The recipe exists in `styles/riley.css` §14 and is unused.
  We have no customers and no investors, and a marquee is required to carry real
  information — inventing logos would be a lie, and a marquee of the five
  dimension names is exactly the filler the recipe forbids. Add it when there
  are real logos, not before.
- **Photography.** Nothing on this page has a human or physical subject. The
  narrow door media.md opens for a hero photograph stays shut.
- **Any decorative graphic.** There is no "abstract shape" branch in the
  decision tree. The one bounded exception, `.rl-bloom`, is used once, tethered
  to the hero panel.
