# CLAUDE.md — Validator

## What this is

A standalone Next.js application for **startup idea validation**, in a warm-paper
**light theme**. A person arrives with a hunch and leaves with a clear written
version of their idea, evidence where every claim links to a real source, and a
list of what to do next.

Currently: the marketing landing page, complete and verified.

**This app was extracted from a larger repository** (`startup_validator`), where
it lived as `experimentalFrontend/` alongside a dark-themed app built on a
different design system. Nothing from that repository is a dependency any more —
the three things this app genuinely needed came with it:

| What | Where it is now |
|---|---|
| The `riley-design` skill | `.claude/skills/riley-design/` |
| The product definition | `docs/executive_summary.md` |
| The design references Riley came from | `design_inspiration/` |

If you find a path here pointing outside this folder, it is a leftover from that
extraction and a bug — fix it rather than recreating the folder it names.

---

## Design system: Riley

**Read the `riley-design` skill's `SKILL.md` before producing any visible
pixels.** Don't design a screen from memory or default styling.

The skill lives in this repository, at `.claude/skills/riley-design/`. It used
to sit at the root of the repository this app was extracted from, which resolved
only because project skills load from every parent directory up to the
repository root — an arrangement that broke the moment the app moved out. It is
vendored here now and travels with the app.

Riley is a warm-paper light system: surfaces step rather than divide, near-black
carries every action, one warm orange (`#F05A28`) marks the thing worth looking
at, content lives in nested card tiers instead of paragraphs, and product
surfaces are drawn in code.

Four rules that bite hardest:

- **Warm paper, never grey.** `#F9FAFB`, `#F3F4F6`, `#E5E7EB` and every other
  cool neutral are banned. They aren't in the token file, so they can't be on
  screen. This is the system's signature and the fastest way to break it.
- **Near-black is the action; the accent is the pointer.** There is no
  accent-filled button — white on `#F05A28` is 3.39:1 and cannot be made
  accessible. Accent *text* uses `--rl-accent-text`, never `--rl-accent`.
- **Every surface sits one tier from its neighbour.** A hairline against a
  ground on the same tier measures 1.05:1 and is invisible. This is measured,
  not stylistic.
- **Sections separate by ground change, not by a rule.** A 1px line between two
  full-width sections is the wrong instinct here; it belongs to a hairline
  system, which this is not.

The skill carries reference files for the parts that are easy to get wrong.
Read the one you need rather than all of them:

| File | Read it when |
|---|---|
| `references/light-surfaces.md` | Picking any colour pairing, or before shipping. **Light-specific; no equivalent exists in the dark system.** |
| `references/pitfalls.md` | **First**, whenever CSS applied in the stylesheet but not on screen. |
| `references/motion.md` | Adding any animation, scroll behaviour, reveal, or transition. |
| `references/media.md` | Deciding what fills a visual area. |
| `references/higgsfield.md` | Generating or swapping real assets. Its treatment blocks are inverted from the dark system's — don't carry one over by habit. |
| `references/verification.md` | Before calling any screen done. |

`assets/tokens.css` and `assets/recipes.css` are paste-ready starting points.

**Never invoke `obsidian-design`, `deep-canopy-design`, or `dark-luxury-design`
here.** Those describe dark systems, one of which owns the app this one was
extracted away from; a `--ob-*` variable anywhere in this repository is a
mistake. Fall back to `clean-design` only for a specific pattern Riley doesn't
cover, and translate its greys to warm equivalents on the way in.

---

## When in doubt, ask for a reference

**The user prefers giving a reference implementation over having one invented,
and has said so explicitly. Asking is encouraged — it is not an imposition or a
sign of being stuck.**

Riley itself was derived from the reference implementations in
`design_inspiration/`, and it gets extended the same way. A component built from
imagination is the one part of a screen that won't match the rest.

**Ask when** you're about to build something the skill doesn't specify and
you'd be guessing at its *shape* — not its colour or type, which the tokens
already decide. Testimonial walls, docks, footers, pricing tables, comparison
tables, changelogs, empty states, onboarding flows, data tables, command
palettes, dashboards, navigation beyond a simple bar.

The test: **could two competent designers produce structurally different things
from this brief?** If yes, ask.

**How:** ask *before* building, one component per question, with the default you'd
otherwise use attached so a "yes, that's fine" is a valid answer. Don't block —
build everything that doesn't depend on the answer first.

**A reference is a source to derive from, not a file to copy.** Extract the
structure and re-express it in Riley's tokens and recipes; pasting one brings
cool greys, a foreign type scale and its own accent, all of which break rules 1
and 2 on contact. Then write the pattern into the skill's "Components" or
"Section patterns" so the next one isn't guessed at either.

Full version: rule 11 and the "Asking for a reference" section in the skill.

---

## Scope: hardcoded frontend only

**No AI work and no backend work happens here, and none should be added.**

- No LLM calls, no API keys, no prompt engineering.
- No database, no route handlers, no server pipeline, no SSE endpoint.
- Every piece of data is a hardcoded fixture.

Any fakes sit behind the *exact interfaces a real backend would satisfy later*,
so a future swap is mechanical. If a task seems to need a real backend or model
call, stop and ask — the answer is almost certainly a fixture.

---

## Styling rules

- **The token file is the only file permitted to contain a colour value, a
  `font-size`, or a `line-height`.** Not in a component, not in a Tailwind
  class, not in `style={{}}`.
- **Tailwind is for layout only** — flex, grid, spacing, sizing. A
  `text-[15px]`-style arbitrary value is the leak that puts an unnamed step into
  the system; use the `.rl-sub` / `.rl-body` / `.rl-sm` / `.rl-xs` recipe
  classes instead.
- **Recipe stylesheets must be imported into `@layer components`.** Unlayered,
  a `.rl-card { margin: 0 }` silently beats every Tailwind spacing utility on
  the same element. It produces no error and the page still looks plausible, so
  it is only ever caught by measuring a computed style. `app/globals.css` gets
  this right — don't "tidy" the `layer(components)` off its import.
- **Desktop only.** Do not add mobile breakpoints. Read at 1440px and 1280px.
- Every interactive element needs hover, `:focus-visible`, active and disabled
  **at build time**, not in a later polish pass.
- **Never render model text as markdown.** Everything renders through typed
  components from validated fields.

---

## Verification

Verify browser behaviour with the **Playwright MCP** against a running dev
server. Screenshot at 1440px and 1280px, drive keyboard flows with real key
presses.

**Two audits must come back empty before any screen is done** — the type-scale
audit in `SKILL.md` §"Closing the scale" and the contrast audit in
`light-surfaces.md` §1. A screenshot proves a thing looks right; on a light
ground it does not prove anyone can read it. Contrast failures photograph
beautifully.

---

## Conventions

- Files `kebab-case.tsx`; components `PascalCase`; hooks `use-kebab-case.ts`
  exporting `useCamelCase`; schemas `PascalCaseSchema`.
- Biome: single quotes, semicolons, trailing commas, 2-space indent, 100-col.
- Ask before adding a dependency rather than installing one.
- This is a recent Next.js with breaking changes from older conventions. Read
  the relevant guide in `node_modules/next/dist/docs/` before writing code that
  touches routing, layouts, or data fetching. Heed deprecation notices.

---

## The product definition

`docs/executive_summary.md` is binding and every screen has to obey it. The four
rules it is easiest to break without noticing:

- **No verdict, no score, no gate.** Not a 0–100, not a go/no-go, not a
  readiness ladder, and nothing that blocks a run. If research surfaces
  something concerning it appears as a finding, and possibly as an open
  question.
- **"I don't know" is always acceptable**, for any question, and is never asked
  twice. It becomes a research question or an open question.
- **Nothing is invented to fill a field.** An unanswered field is `unknown` and
  flows into the open questions.
- **Every quoted excerpt is verified against the page it came from** before it
  can be shown. That mechanical check is the whole trust proposition.

The UX copy in `lib/content/` is original to this app and was written against
that document. Don't port wording in from anywhere else.

---

<!-- Maintainer note: this file is stripped of HTML comments before entering
     context, so notes here cost nothing. Keep the file under 200 lines —
     longer files reduce adherence. As the app takes shape, add its commands
     and directory layout above, and move anything procedural into a skill
     rather than growing this file. -->

## Structure

| Thing | Where |
|---|---|
| Tokens | `styles/tokens.css`, on `:root` |
| Recipes | `styles/riley.css`, imported `layer(components)` from `app/globals.css` |
| Components | `components/{layout,sections,fragments,ui}/` |
| Copy | `lib/content/` |
| Fonts | Geist + Geist Mono in `app/layout.tsx` |
| Media plan | `MEDIA.md` |
| Product definition | `docs/executive_summary.md` |
| Design references | `design_inspiration/` |

`npm install`, then `npm run dev` · `build` · `lint` (Biome — it formats CSS
too) · `format` · `typecheck`. No `test` script: nothing here has logic worth a
unit test yet.

**One gotcha that looks like a bug in your own code:** Turbopack does not watch
`styles/*.css` in dev. They are reached by `@import` from `app/globals.css`, so
editing either one triggers no rebuild and the browser keeps serving the old
stylesheet silently — indistinguishable from a rule that isn't applying. Touch
`app/globals.css` or restart the dev server. `next build` is unaffected. The
full explanation is in the header of `app/globals.css`; read it before you
debug.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
