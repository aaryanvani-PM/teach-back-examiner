# Teach-Back Examiner — clear the student's doubts

[![Live demo](https://img.shields.io/badge/demo-live-brightgreen)](https://aaryanvani-pm.github.io/teach-back-examiner/) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Pick a topic. A confused student immediately asks you doubts in chat.
Tap the best answer, earn stars, survive 5 doubts, get a Feynman
report card. No typing, no signup, one tap to start.

**Live demo:** https://aaryanvani-pm.github.io/teach-back-examiner/
Runs fully client-side in demo mode — no API key, no data leaves the browser.

## Why this exists

Asking AI to teach you hides your gaps: the model fills them silently.
Teaching exposes them. V1 asked users to type a full explanation —
too much friction, so V2 flips to the interaction people actually
enjoy: a student character asking doubts, you clearing them by tapping
answer chips. The misconception trap in every question is the exam.

Proof Pack project: product thinking (friction removal, guided flow),
AI thinking (misconception bank, scoring rubric, eval), honest limits.

## How it works

1. **Pick a topic card** (8 predefined): Photosynthesis, Compound
   Interest, How UPI Works, Why the Sky Is Blue, Inflation, Gravity,
   How Vaccines Work, How the Internet Works.
2. **Student asks a doubt** in a chat bubble — each topic has its own
   student (Meera, Arjun, Kabir, Sana, Rohan, Ira, Dev, Anaya) with a
   personality. 5 doubts per topic, 40 total.
3. **Tap an answer chip.** Every doubt has 1 correct, 1 partial, and
   1 misconception-trap option. Student reacts, explanation shown,
   stars update (correct ★★, partial ★, trap ☆), progress bar moves.
4. **Report card:** coverage, clarity, misconception-free, strong vs
   revisit concepts named, copyable share summary, replay.

Clear next action at every step: topic card → answer chip → Next
doubt → report card. Minimal typing: none required.

## Scoring rubric (demo mode, deterministic)

- **Coverage (45%)** — correct = full, partial = half, per doubt.
- **Misconception-free (30%)** — traps hit reduce this.
- **Clarity (25%)** — stars earned / max stars.
- Overall 0–100 with grade bands; weak/strong concepts named.

## Eval — question bank & scoring bands

`runEval()` checks every topic: 5 doubts, each with exactly
correct/partial/trap options + explanation, and simulated paths
(all-correct ≥85, all-partial between, all-trap ≤30) separate cleanly.

Results (18 Dec 2026): **8/8 topics pass, 40 doubts**; all-correct
scores 100, all-partial 65, all-trap 0 on every topic.

Honest scope: this measures bank completeness and rubric behaviour,
not LLM quality or learning outcomes. Chips can be guessed (33% by
chance); the trap design and explanations are the teaching value.
Live LLM student would need its own eval before any claim.

## Live AI mode — design and cost guardrails

Demo mode is default, zero cost, no key anywhere in this repo.
Live mode (not wired in this static build) is designed server-side:

- Browser → **server proxy** → OpenAI. Key only in server env var.
- **Per-IP rate limiting** + per-session caps, so no user can abuse
  the key through the project.
- **Daily spend cap + kill switch**; cap hit → demo responses.
  Budget context: $4–5 of credits, so caps are hard requirements.
- Cheapest suitable model, small `max_tokens`, caching, structured
  outputs validated against the doubt schema, demo fallback on failure.

## Design token plan (design-unslop)

1. **Domain metaphor:** Indian classroom chalkboard + notebook-paper
   chat. Student writes doubts; report card is school paper.
2. **Palette:** board green `#1e4d3b`, deep board `#173c2e`, chalk
   `#f7f3e3`, chalk yellow `#ffd94d`, chalk pink `#ffb3c7`, paper
   `#fffdf4`, red pen `#c0392b`.
3. **Type:** Gaegu (chalk display) + Karla (text/chat). Distinct from
   EngageLab (Baloo 2 + Nunito, peach) and BidLab (JetBrains Mono,
   near-black terminal).
4. **Layout:** board hero, topic-card grid (one-tap start), then a
   single chat classroom column with chips — guided, not dashboard.
5. **Signature:** wavy chalk underline, student avatar + star tracker,
   double-rule report card.
6. **Voice:** playful student, plain words. Buttons verb+object:
   "Next doubt", "See my report card", "Copy shareable summary".

## Run / test

```bash
node --test test/logic.test.js   # 9 tests
# open index.html, or serve statically; Pages deploys from main root
```

## LinkedIn post draft

Hook:
> V1 of my Teach-Back Examiner made people type a full explanation.
> Nobody wants homework. So I flipped it: the AI student asks YOU
> doubts in chat, you tap answers, misconception traps catch you.
>
> 8 topics, 40 doubts, stars, report card. One tap to start, zero
> typing. Photosynthesis trap: "plants eat food from soil" — did
> you fall for it?
>
> Demo runs at zero API cost; live mode is designed with per-IP
> limits + daily spend cap because my OpenAI budget is $4–5.
>
> Clear Meera's doubts: [live link]. What topic would expose you?

30-second demo script:
1. (0–4s) Tap Photosynthesis card. Student Meera appears instantly.
2. (4–12s) Doubt 1: "Plants eat food from soil, right?" Tap trap.
   ☆ Misconception trap + explanation.
3. (12–24s) Clear next doubts correctly, stars fill, progress moves.
4. (24–30s) Report card: score, revisit concepts named. "My gaps, graded."

## Honesty notes

Prototype. Demo student is rule-based over a hand-built doubt bank,
labelled in UI. No users/usage figures, no learning-outcome claims.
Live LLM mode is documented design, not shipped in this static build.
