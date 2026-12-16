/**
 * Every word on the landing page.
 *
 * Copy lives here rather than inline so the text budget is visible and
 * enforceable in one place: a card gets a title and at most one sentence, a
 * section intro at most two, a step a title and one line. When an entry starts
 * wanting a second sentence, that is the content asking for a component.
 *
 * This is new writing. None of it is ported from the app at the repository
 * root — that wording belongs to a different design.
 */

export const BRAND = {
  name: 'Validator',
  /** The footer's oversized mark. Uppercase; the recipe sizes it to the container. */
  wordmark: 'VALIDATOR',
} as const;

/* ---------------------------------------------------------------------------
   Header
   ------------------------------------------------------------------------ */

export type NavLink = { label: string; href: string };

export const NAV: NavLink[] = [
  { label: 'What you get', href: '#pillars' },
  { label: 'How it works', href: '#how' },
  { label: 'What it refuses', href: '#refuses' },
  { label: 'Questions', href: '#faq' },
];

/* ---------------------------------------------------------------------------
   Hero
   ------------------------------------------------------------------------ */

export const HERO = {
  /* The pill is the page's one accent eyebrow, and it carries the sharpest
     thing we can say: the whole product is defined by what it declines to do. */
  eyebrow: 'No score. No verdict. No gates.',
  headline: 'Arrive with a hunch. Leave with something you can defend.',
  /* Two lines. Any longer and it is restating the headline. */
  subcopy:
    'Describe your idea in one sentence. You get it written down clearly, researched against real pages, and turned into a list of what to go find out next.',
  primaryCta: 'Describe your idea',
  secondaryCta: 'See what a run produces',
  /* Earns its place: it answers the objection the button just raised. */
  hint: 'No account, no card. One link holds the whole run.',
} as const;

/**
 * The hero product panel, drawn in code rather than screenshotted.
 *
 * It is deliberately caught mid-run and deliberately shows a discard: a
 * fragment of a happy path with no tension is decoration, and the one claim
 * this product lives or dies on is that unverifiable findings do not survive.
 */
export const HERO_PANEL = {
  runId: 'run / 7fq2m8x4tb',
  status: 'Verifying',
  idea: 'Software that texts overdue dental patients to rebook',
  dimensions: [
    { name: 'The problem', state: 'done', count: '6 found' },
    { name: 'What exists already', state: 'done', count: '9 found' },
    { name: 'Demand signals', state: 'running', count: '4 so far' },
    { name: 'Money', state: 'queued', count: '' },
    { name: 'Practical realities', state: 'queued', count: '' },
  ],
  findings: [
    {
      source: 'weave.com/pricing',
      claim: 'Plans start at $299 per month per location',
      state: 'verified',
    },
    {
      source: 'reddit.com/r/dentistry',
      claim: 'Front desk has no time to chase lapsed recalls',
      state: 'verified',
    },
    {
      source: 'dentalvendor.io/blog',
      claim: '“Most practices lose 40% of recall patients”',
      state: 'discarded',
    },
    {
      source: 'ada.org/resources',
      claim: 'Patient texting requires prior written consent',
      state: 'verified',
    },
  ],
  footer: { fetched: '18 of 30 pages fetched', discarded: '3 discarded' },
} as const;

/* ---------------------------------------------------------------------------
   The three pillars — bento grid
   ------------------------------------------------------------------------ */

export const PILLARS = {
  eyebrow: 'What you get',
  headline: 'Three things, and nothing else',
  intro:
    'A clear written version of what you are actually building, an evidence-backed picture of what the world already says about it, and a concrete list of what to do next.',
} as const;

/** Pillar 1 — the idea brief. Two fields are UNKNOWN on purpose. */
export const BRIEF_FRAGMENT = {
  title: 'Idea brief',
  status: 'Draft · edit any field',
  fields: [
    { label: 'Product', value: 'AI patient reactivation assistant for dental clinics' },
    { label: 'Customer', value: 'Independent practices, 1–3 locations' },
    { label: 'Who decides', value: 'Practice owner or office manager' },
    { label: 'How it makes money', value: null },
    { label: 'How customers find it', value: null },
  ],
  note: '2 unknowns became open questions',
} as const;

/** Pillar 2 — a competitor card, rendered from fields so numbers cannot drift. */
export const COMPETITOR_FRAGMENT = {
  name: 'Weave',
  chips: ['Direct', 'Cited ×4'],
  rows: [
    { label: 'Sells to', value: 'Dental and vet practices' },
    { label: 'Charges', value: '$299–599 / mo per location' },
    { label: 'Differs', value: 'Whole comms suite, not recall-only' },
  ],
  learn: 'Learn from them: they lead with the phone system, not the outcome.',
  source: 'weave.com/pricing',
} as const;

/** Pillar 3 — the journey chart. Bars anchor to each other, never to dates. */
export const JOURNEY_FRAGMENT = {
  caption: 'No axis, no scale, no gridline — drawing “month 4” promises a date nobody can keep.',
  /* The three clocked bars sum to 9–13 weeks, which is the figure the card's
     sentence and the header chip both quote. If you add, remove or re-range a
     clocked bar, change all three together — a chart that contradicts its own
     caption is worse than no chart. */
  tracks: [
    {
      label: 'Talk',
      bars: [{ kind: 'open', start: 0, width: 34 }],
    },
    {
      label: 'Prove',
      bars: [{ kind: 'open', start: 14, width: 32 }],
    },
    {
      label: 'Build',
      bars: [{ kind: 'open', start: 30, width: 46 }],
    },
    {
      label: 'Get found',
      bars: [{ kind: 'clocked', start: 50, width: 22, weeks: '3–4 WK' }],
    },
    {
      label: 'Admin',
      bars: [
        { kind: 'clocked', start: 8, width: 22, weeks: '2–3 WK' },
        { kind: 'clocked', start: 36, width: 30, weeks: '4–6 WK' },
      ],
    },
    {
      label: 'Sell',
      bars: [{ kind: 'open', start: 62, width: 38 }],
    },
  ],
  /* Positions are spaced so the two labels never collide at 1280px. They are
     ordinal, not temporal — there is no axis for them to be measured against. */
  milestones: [
    { label: 'Carrier approval', at: 38 },
    { label: 'First paid pilot', at: 80 },
  ],
} as const;

export type PillarCard = {
  id: string;
  index: string;
  title: string;
  sentence: string;
  /** Which drawn fragment fills the visual area. */
  fragment: 'brief' | 'competitor' | 'journey';
  wide?: boolean;
};

export const PILLAR_CARDS: PillarCard[] = [
  {
    id: 'define',
    index: 'Pillar 01 — Define',
    title: 'It asks until the idea is clear',
    sentence:
      'A conversation, not a form — and “I don’t know” is a real answer that becomes a question later, not a blocker.',
    fragment: 'brief',
  },
  {
    id: 'validate',
    index: 'Pillar 02 — Validate',
    title: 'Who is already doing this, and for how much',
    sentence:
      'Competitors render from fields rather than prose, so the numbers cannot drift on the way to the page.',
    fragment: 'competitor',
  },
  {
    id: 'roadmap',
    index: 'Pillar 03 — Roadmap',
    title: 'The whole road, not just the build',
    sentence:
      'Nine to thirteen of these weeks are not yours — and they only run alongside your build if you start them early.',
    fragment: 'journey',
    wide: true,
  },
];

/* ---------------------------------------------------------------------------
   Verification — the two-up explanation
   ------------------------------------------------------------------------ */

export const VERIFY = {
  eyebrow: 'The part that is not a chat prompt',
  headline: 'Every excerpt is checked against the page it came from',
  /* Two sentences. The third one was a component — it is the fragment beside it. */
  body: 'Before a finding can appear in your report, the quoted text has to actually be found in the page that was fetched. It is a string match, so no model gets a vote, and anything that does not match is discarded rather than softened.',
  points: [
    'Runs on the fetched page text, not on a summary',
    'Costs milliseconds and needs no model',
    'A discard is shown to you, not hidden',
  ],
  linkLabel: 'What a discarded finding looks like',
} as const;

export const VERIFY_FRAGMENT = {
  pass: {
    finding: 'Weave charges $299–599 per month per location',
    excerpt: 'Plans start at $299 per month per location, billed annually…',
    url: 'weave.com/pricing',
    result: 'Found in page text',
  },
  fail: {
    finding: 'Most practices lose 40% of their recall patients',
    excerpt: 'practices lose up to 40% of recall patients',
    url: 'dentalvendor.io/blog',
    result: 'Not in page text — discarded',
  },
} as const;

/* ---------------------------------------------------------------------------
   How it works — connector-linked steps
   ------------------------------------------------------------------------ */

export type Step = {
  index: string;
  title: string;
  line: string;
  /** Exactly one step is accent-marked: the one the product is actually built on. */
  active?: boolean;
};

export const HOW = {
  eyebrow: 'How it works',
  headline: 'One box to a shareable run',
  intro: 'The same five steps for every idea. No routing, no specialisation, no forms.',
} as const;

export const STEPS: Step[] = [
  {
    index: '01',
    title: 'Describe it',
    line: 'One box. A sentence, or “something in fitness, I don’t know what yet.”',
  },
  {
    index: '02',
    title: 'Talk it through',
    line: 'It clarifies, pushes back, and proposes the two-week version of a six-month scope.',
  },
  {
    index: '03',
    title: 'Approve the brief',
    line: 'A written version of your idea. Edit any field inline, then approve it.',
  },
  {
    index: '04',
    title: 'Research and verify',
    line: 'Around twenty queries, thirty pages, and every excerpt matched to its source.',
    active: true,
  },
  {
    index: '05',
    title: 'Read and share',
    line: 'Report and roadmap at one URL. Bookmark it, send it, come back to it.',
  },
];

/* ---------------------------------------------------------------------------
   What it refuses to do — the dark band
   ------------------------------------------------------------------------ */

export type Swap = { refused: string; instead: string };

export const REFUSES = {
  eyebrow: 'What it refuses to do',
  headline: 'The list of things it will not tell you',
  intro:
    'A person with an idea does not need to be told which rung of a ladder they are on. Every line on the left was removed on purpose, and the right-hand column is what replaced it.',
} as const;

export const SWAPS: Swap[] = [
  { refused: 'A 0–100 score', instead: 'Three sentences you could say out loud and defend' },
  { refused: 'A go / no-go verdict', instead: 'What is still unknown, and exactly who to go ask' },
  { refused: 'A gate that stops your run', instead: 'A finding, and sometimes an open question' },
  {
    refused: 'Invented answers for blank fields',
    instead: 'The word “unknown”, carried forward as a question',
  },
  {
    refused: 'A generic lean-startup checklist',
    instead: 'A plan instantiated against your idea’s numbers',
  },
];

/* ---------------------------------------------------------------------------
   Stat row — a figure without a source is a claim without a receipt
   ------------------------------------------------------------------------ */

export type Stat = { value: string; label: string; source: string };

/* Each label is kept short enough to sit on one line in a 250px column, so the
   four source lines align. `.rl-stat__label` also carries a two-line min-height
   as a backstop — copy that wraps at a different font metric should not break
   the row. */
export const STATS: Stat[] = [
  { value: '5', label: 'dimensions researched per idea', source: 'Per run' },
  { value: '~30', label: 'pages fetched, read and quoted', source: 'Per run' },
  { value: '0', label: 'scores, verdicts or gates', source: 'By design' },
  { value: '1', label: 'link holds the entire run', source: 'No account needed' },
];

/* ---------------------------------------------------------------------------
   FAQ
   ------------------------------------------------------------------------ */

export type Faq = { q: string; a: string };

export const FAQ = {
  eyebrow: 'Questions',
  headline: 'Before you start',
} as const;

export const FAQS: Faq[] = [
  {
    q: 'What if my idea is still vague?',
    a: 'That is the expected starting point. “I want to do something in fitness” is a valid first message — the conversation exists to turn it into something specific enough to research, and it will suggest a direction rather than wait for you to supply one.',
  },
  {
    q: 'What happens when the web has nothing on my idea?',
    a: 'The report says so plainly, and says that finding little is not evidence against your idea. For a genuinely novel or very local idea, the open questions and the roadmap become the whole output — which is the honest result, not a degraded one.',
  },
  {
    q: 'Does it tell me whether my idea is good?',
    a: 'No, and it is built so that it cannot. The most useful thing a research run can produce is not “this is a 6 out of 10” — it is “three companies already do this and charge $300, and here is what none of them do.”',
  },
  {
    q: 'Can I change what it writes about my idea?',
    a: 'Every field of the brief is editable inline before you approve it, and nothing is researched until you do. If a field is wrong, the research built on it would be wrong too.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. A run lives at its own long random URL and that URL is the key — bookmark it, or send it to someone. There is no sign-up, no password and nothing to cancel.',
  },
  {
    q: 'How long does a run take?',
    a: 'Under five minutes from first message to an approved brief, and under five more for the report. Findings appear on screen as they are verified rather than behind a progress bar, so you can watch queries run and evidence land.',
  },
];

/* ---------------------------------------------------------------------------
   Closing CTA and footer
   ------------------------------------------------------------------------ */

export const CLOSING = {
  /* The references are unanimous that the closing CTA carries almost no text.
     One line, one button, no subcopy. */
  headline: 'Start with one sentence.',
  cta: 'Describe your idea',
} as const;

export const FOOTER = {
  links: NAV,
  status: 'No account needed',
  year: '2026',
  note: 'An idea, made clear. Cheaply and quickly.',
} as const;
