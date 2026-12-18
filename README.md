# Teach-Back Examiner — the AI is the student

Teach a topic to a deliberately confused AI junior. It asks probing
questions, catches misconceptions, and hands you a Feynman report card.

**Live demo:** pending GitHub repo creation + Pages (see below). Runs fully
client-side in demo mode — no API key, no data leaves the browser.

## Why this exists

Asking AI to teach you hides your gaps: the model fills them silently and
you leave feeling fluent. The Feynman technique says the opposite — teach
it simply, and the places you stumble are the places you don't understand.
This prototype flips the roles: AI as confused student, human as teacher,
with a misconception bank and scoring rubric doing the examining.

It is also a Proof Pack project: PRD thinking (below), working prototype,
eval harness with a golden set, and honest failure notes — built to show
product + AI thinking, not just a chat wrapper.

## How it works

1. Pick a topic: Photosynthesis, Compound Interest, How UPI Works,
   Why the Sky Is Blue, Inflation. Each has key concepts, a misconception
   bank (3 seeded misconceptions per topic), and probing questions.
2. Teach in your own words. A flawed explanation is preloaded so the first
   run immediately shows the student catching something.
3. The student asks up to 3 probing questions — misconceptions first,
   coverage gaps second. That ordering is deliberate: wrong ideas block
   learning more than absent facts.
4. Answer, then get a report card: coverage, clarity, misconception-free,
   examples — each 0–100, with covered/missing concepts named and a
   copyable share summary.

## Scoring rubric (demo mode, deterministic)

- **Coverage (40%)** — share of the topic's key concepts present.
- **Clarity (25%)** — length, sentence length in a readable band, example
  present, jargon penalised.
- **Misconception-free (25%)** — 100 minus 40 per seeded misconception hit.
- **Examples (10%)** — concrete example / numbers present.

All logic is pure functions in `logic.js`, unit-tested, no network.

## Eval harness — golden set

10 seeded explanations (5 good, 5 flawed, one pair per topic) with expected
score bands, run by `runEval()` and shown in the app under "Eval harness".

Results at build time (18 Dec 2026): **10/10 in band; seeded misconception
detection 5/5** (every flawed explanation flagged at least one
misconception; good explanations scored 100, flawed 16–34).

Honest scope: this is a small hand-built smoke test of a rule-based rubric,
not a benchmark. It does not measure LLM quality. Known failure modes:
keyword matching can be gamed by stuffing terms; paraphrased misconceptions
outside the bank are missed; clarity heuristics reward length. The eval
exists so rubric changes are caught, and so the limits are visible.

## Live AI mode — design and cost guardrails

Demo mode is the default and needs nothing. Live mode (not wired in this
static build) is designed as:

- Browser → **server proxy** → OpenAI. The API key lives only in a server
  environment variable. It never ships in frontend code or this repo.
- **Per-IP rate limiting** and **per-session caps** on the proxy, so no
  single user can abuse the key through the project.
- **Daily spend cap + kill switch**: when the cap hits, the proxy returns
  demo-mode responses instead of calling the model. Budget context: only
  $4–5 of credits, so the cap is a hard product requirement, not polish.
- Cheapest suitable model, small `max_tokens`, response caching for common
  topics, structured outputs validated against the rubric schema.
- Fallback: any proxy/model failure degrades to the rule-based student.
  The demo never breaks because credits ran out.

## Design token plan (design-unslop)

1. **Domain metaphor:** Indian classroom chalkboard + ruled notebook paper.
   The student writes on the board; your report card is on paper.
2. **Palette:** board green `#1e4d3b`, deep board `#173c2e`, chalk
   `#f7f3e3`, chalk yellow `#ffd94d`, chalk pink `#ffb3c7`, paper
   `#fffdf4`, red pen `#c0392b`, wood trim `#8a5a33`.
3. **Type:** Gaegu (handwritten chalk display) + Karla (text). Distinct
   from EngageLab (Baloo 2 + Nunito Sans, peach) and BidLab (JetBrains
   Mono, near-black terminal).
4. **Layout:** saturated green board hero with dashed chalk step boxes,
   then paper panels over the board; lesson left, report card right.
5. **Signature element:** wavy chalk underline + rotated "DEMO MODE"
   stamp; report card with double-rule border like a school report.
6. **Voice:** warm teacher, plain words. Buttons are verb+object:
   "Teach the student", "Get my report card", "Copy shareable summary".

Sibling-difference check vs EngageLab/BidLab: saturated mid-green field
(not peach, not near-black), handwritten display type (not rounded
geometric, not mono), classroom layout archetype, small radius, medium
density, report-card score treatment, teacher voice. Passes logo-swap test.

## Run / test

```bash
node --test test/logic.test.js   # 8 tests
# open index.html in a browser, or serve the folder statically
```

## Deploy (GitHub Pages)

Repo creation cannot be done via the GitHub connector — Aryan to create
public repo `teach-back-examiner` (browser, empty, no README), then push
`index.html`, `logic.js`, `README.md`, `test/` to `main`, then
Settings → Pages → Deploy from branch `main`, root.
Expected URL: https://aaryanvani-pm.github.io/teach-back-examiner/

## LinkedIn post draft

Hook:
> I stopped asking AI to teach me. I made AI the student — it found gaps
> in my understanding in 4 questions.
>
> Teach-Back Examiner: you explain a topic, a deliberately confused AI
> junior probes your misconceptions first, gaps second, then grades you
> like a Feynman report card.
>
> Built it as a Proof Pack: misconception bank, scoring rubric, and a
> 10-case golden eval (10/10 in band, 5/5 seeded misconceptions caught —
> small set, limits documented in the README).
>
> Demo mode runs with zero API cost. Live mode is designed with per-IP
> limits and a daily spend cap, because my OpenAI budget is $4–5 and I
> intend to keep it.
>
> Try teaching it photosynthesis. The preloaded explanation is wrong in
> two places — see if the student catches both.
>
> What topic would expose you fastest?

30-second demo script:
1. (0–5s) "The AI is the student. I'm the teacher." Show board + topic picker.
2. (5–12s) Teach the preloaded flawed photosynthesis explanation as-is.
3. (12–22s) Student probes: "If plants eat food from soil, why doesn't
   the pot's soil level drop?" — misconception caught on camera.
4. (22–30s) Report card: score, missing concepts named. "My gaps, graded."

## Honesty notes

Prototype. Demo student is rule-based over a hand-built bank, labelled as
such in the UI. No users, no usage figures, no accuracy claims beyond the
documented golden set. Live LLM mode is a documented design, not shipped
in this static build.
