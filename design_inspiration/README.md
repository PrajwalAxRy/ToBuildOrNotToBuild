# Design references

The reference implementations the Riley design system was **derived from**, and
the ones it gets extended by when a component's shape isn't specified yet.

## These are not app source

They are excluded from `tsconfig.json` and from Biome on purpose:

- They import packages this app does not have (`motion/react`), so typechecking
  them fails with `TS2307` on files nobody ships.
- They are full of the exact things Riley bans — `#f5f5f5` and other cool greys,
  `style={{}}` colours, a foreign type scale, `text-lg`-style utilities. Letting
  the formatter or the linter treat them as ours would either rewrite them
  (destroying the reference) or bury the app's real findings under theirs.

Don't "fix" the exclusions. If a `TS2307` from this folder ever reaches you,
something has re-included it.

## How to use one

**A reference is a source to derive from, not a file to copy.** Extract the
structure — the tiers, the grid, the hierarchy, what's a chip versus a row — and
re-express it in Riley's tokens and recipes. Pasting one in brings cool greys, a
foreign type scale and its own accent, all of which break the system's first two
rules on contact.

Then write down what you learned: add the pattern to "Components" or "Section
patterns" in `.claude/skills/riley-design/SKILL.md`, so the next one doesn't get
guessed at either.

## What's here

| Folder | Contributed |
|---|---|
| `LightThemeReference1` | Loops.so — the alternating warm bands, the eyebrow-over-headline rhythm, the black CTA with an accent text link beside it |
| `LightThemeReference2` | Sonarly — the bento unit: a code-drawn UI fragment on a tinted panel with text below on white |
| `LightThemeReference3` | Trackit — the diagram vocabulary: concentric rings, connector lines, orbiting tiles. Also the one thing *not* to copy: it rotates its eyebrow pill's hue per section, which turns the accent into decoration |
| `RandomLightThemeElements` | Assorted hero and feature fragments |

Where a reference contradicts a rule in the skill, the skill wins — those
disagreements were resolved deliberately, and the skill records which ones.
