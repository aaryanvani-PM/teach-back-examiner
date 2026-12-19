# Teach-Back Examiner — Teach Meera anything

Teach Meera anything — she asks the doubts that expose your gaps.
Meera, 12, is an animated, curious child student. In **Demo**, clear
her doubts across 8 curated topics by tapping answers. In **Live**,
teach her any age-appropriate topic in your own words: she asks
dynamic doubts, spots misconceptions, adapts, and grades your
teaching. Survive 5 doubts, earn stars, get a Feynman report card.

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

1. **Pick how to teach.** Demo: 8 curated topic cards
   (Photosynthesis, Compound Interest, How UPI Works, Why the Sky Is
   Blue, Inflation, Gravity, How Vaccines Work, How the Internet
   Works), tap answers. Live: any topic — type your own (up to 60
   characters, safety-checked) or tap a suggestion like Black Holes,
   Stock Market, French Revolution, How AI Learns, Cricket LBW Rule,
   or Volcanoes — then type your teaching.
2. **Student asks a doubt** in a chat bubble — each topic has its own
   student — Meera, 12, one consistent curious child persona across all topics, with an animated inline-SVG avatar (blinks; thinking/curious/happy/confused/celebrating states, reduced-motion respected) and a
   personality. 5 doubts per topic, 40 total.
3. **Clear the doubt.** Demo: tap an answer chip (1 correct, 1
   partial, 1 misconception trap per doubt). Live: explain in your
   own words; Meera judges correct / partial / trap, names any
   misconception, and asks an adaptive follow-up. Stars update
   (correct ★★, partial ★, trap ☆), progress bar moves.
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

## Live AI mode — shipped, opt-in, demo default

Demo mode is default, no key anywhere in this repo, and
works fully without live. Live mode (toggle in UI) adds: **any-topic teaching** (custom topic
input + suggested chips, sanitized and safety-checked server-side),
dynamic LLM student doubts, free-text teaching, misconception
detection, adaptive follow-ups, AI Feynman report card. Demo stays
the 8 curated topics; asking for a custom topic in Demo prompts a
switch to Live instead of breaking.

Architecture: GitHub Pages (static) -> Cloudflare Worker proxy
(`worker/`) -> OpenAI. The key exists ONLY as a Worker secret.
Frontend endpoint is set in `config.js` to
`https://teach-back-live.aaryanvani.workers.dev` (public URL, not a
secret; also inlined as a fallback in `index.html` with a versioned
`config.js?v=…` script tag so a stale cached config cannot silently
disable Live). Demo is still the default. Any live
failure/cap/timeout falls back to Demo **with the reason shown** in a
persistent notice.

Guardrails in `worker/src/index.js` (tested, mocked fetch):
kill switch `LIVE_ENABLED`, daily estimated spend cap
(`DAILY_SPEND_USD`, default $0.25), per-IP 30/hr, per-session
8 calls, input max 1200 chars, history capped, `max_tokens` 350,
12s timeout, custom-topic validation (≤60 chars, plain subject-label
charset, blocked unsafe/injection patterns; topic treated as an
untrusted label in the prompt), prompt-injection-resistant system
prompt, first-doubt caching, JSON validation/clamping.
In-memory counters are per-isolate; bind KV `RATE_KV` for hard
global caps (see `worker/wrangler.toml`).

Cost: default model `gpt-4o-mini` ($0.15 in / $0.60 out per 1M,
Dec 2026). A 5-doubt live session is ~6 calls, roughly
4-5k input + 1.5k output tokens = **~$0.001-0.002/session**.
$4-5 of credits = roughly 2,000+ sessions before caps; the
$0.25/day cap bounds worst-case burn regardless.

### Deploy live (Aryan's steps, ~10 min)

1. OpenAI: platform.openai.com -> API keys -> create a restricted
   key for this project; set a hard monthly budget alert/limit
   (e.g. $5) in Billing -> Limits. Copy the key once.
2. Cloudflare (free account): `cd worker && npx wrangler login`
3. `npx wrangler secret put OPENAI_API_KEY` -> paste key when
   prompted. It is stored only in Cloudflare, never in git.
4. Optional hard caps: `npx wrangler kv namespace create RATE_KV`,
   uncomment the KV block in `wrangler.toml`, paste the id.
5. `npx wrangler deploy` -> copy the `*.workers.dev` URL.
6. Done: `config.js` points at
   `https://teach-back-live.aaryanvani.workers.dev`.
7. Kill switch anytime: set `LIVE_ENABLED="false"` in
   `wrangler.toml`, redeploy. Demo keeps working regardless.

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
node --test test/logic.test.js worker/test/worker.test.mjs
# open index.html, or serve statically; Pages deploys from main root
```

## LinkedIn post draft

Hook:
> V1 of my Teach-Back Examiner made people type a full explanation.
> Nobody wants homework. So I flipped it: the AI student asks YOU
> doubts in chat, you tap answers, misconception traps catch you.
>
> Demo: 8 curated topics, 40 doubts, tap answers. Live: teach her
> any topic in your own words. Photosynthesis trap: "plants eat
> food from soil" — did you fall for it?
>
> Demo is rule-based; live mode is designed with per-IP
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
Live LLM mode is shipped behind an opt-in toggle + server proxy
(Worker deployed, secret saved in Cloudflare only). Custom Live
topics are safety-checked; Meera is 12, so topics must stay
age-appropriate and educational.
