# Teach-Back Examiner — Teach Meera anything. She asks the doubts.

**Live:** https://aaryanvani-pm.github.io/teach-back-examiner/

Meera is a curious 12-year-old student. You are the teacher. Clear
five of her doubts, earn stars, and get a report card that names
what you actually understand — and what you only thought you did.

The first screen shows the idea in action: Meera, a sample doubt
("Wait wait — plants eat food from the soil through their roots,
right?"), and the topic picker. No setup, no login, no API key
needed to see the value.

## The Feynman technique, as a product

This project is built on the **Feynman technique for learning**:
if you cannot explain something simply, you do not understand it
well enough. The technique has four moves, and each one is a
product mechanic here:

1. **Pick a concept.** A curated topic card in Demo, or any topic
   you type in Live.
2. **Teach it to a child.** Meera is 12, asks childlike questions,
   and holds common misconceptions. Jargon and hand-waving do not
   survive her follow-ups.
3. **Find the gaps.** Every doubt contains a misconception trap.
   Falling for one, or explaining around it, is the signal that
   your understanding has a hole exactly there.
4. **Simplify and repeat.** Adaptive follow-ups make you re-teach
   the weak spot in plainer words, and the report card names the
   concepts to revisit before you try again.

Asking an AI to teach you hides your gaps — the model fills them
silently. Teaching exposes them. That inversion is the product.

## Two ways to teach

### Demo — 8 curated topics, tap answers

Rule-based and fully client-side; nothing leaves the browser.
Eight topics, five doubts each, 40 doubts total:

Photosynthesis · Compound Interest · How UPI Works · Why the Sky
Is Blue · Inflation · Gravity · How Vaccines Work · How the
Internet Works

Each doubt offers three answer chips: one correct, one partial,
one misconception trap. Stars update per answer (correct ★★,
partial ★, trap ☆), with an explanation after every pick.

### Live — any topic, type your teaching

Opt-in toggle. Type any age-appropriate topic (up to 60
characters, safety-checked server-side) or tap a suggestion:
Black Holes, Stock Market, French Revolution, How AI Learns,
Cricket LBW Rule, Volcanoes.

Meera then asks dynamic doubts generated for that topic. You teach
in your own words (up to 1,200 characters per explanation). She
judges each explanation correct / partial / trap, names any
misconception she detects, reacts in character, and asks an
adaptive follow-up that probes the weakest part of what you said.

Asking for a custom topic while in Demo prompts a switch to Live
instead of failing. If Live is unavailable for any reason — cap
reached, timeout, upstream error — the app falls back to Demo and
shows the reason in a persistent notice.

## Meera

One consistent persona across every topic: curious, literal,
easily delighted, and prone to the exact misconceptions real
students hold. Her avatar is an animated inline SVG (no image
assets) with distinct states wired to the session: idle blink and
bob, thinking, curious, happy, confused, and celebrating on the
report card. `prefers-reduced-motion` is respected.

## Report card

After five doubts: an overall score with grade band, coverage /
clarity / misconception-free breakdown, strong concepts and
concepts to revisit named explicitly, Meera's verdict, and a
copyable share summary.

Demo scoring is deterministic: coverage 45% (correct = full,
partial = half), misconception-free 30%, clarity 25% (stars
earned / max stars). Live scoring comes from the model's
per-doubt verdicts, validated and clamped server-side.

## Architecture

```
GitHub Pages (static: index.html, logic.js, config.js)
        │  Live mode only, opt-in
        ▼
Cloudflare Worker proxy (worker/src/index.js)
        │  secret held only in Cloudflare
        ▼
OpenAI gpt-4o-mini
```

- **Demo** needs no backend at all: the doubt bank, scoring, and
  eval live in `logic.js`.
- **Live** sends the topic and your typed explanations to the
  Worker. The OpenAI key exists only as a Worker secret — never
  in this repo, the frontend, or the browser. The endpoint in
  `config.js` is a public URL, not a credential; it is also
  inlined as a fallback in `index.html` with a versioned script
  tag so a stale cached config cannot silently disable Live.

### Guardrails (Live)

Live is designed to run on a few dollars of credit without
surprises:

- Kill switch (`LIVE_ENABLED`) — Demo keeps working regardless
- Daily estimated spend cap, default **$0.25/day**
- Per-IP limit 30 calls/hour, per-session limit 8 calls
- `max_tokens` 350, 12-second upstream timeout, history capped
- Topic validation: ≤60 chars, plain subject-label charset,
  blocked unsafe/injection patterns; the topic is treated as an
  untrusted label in the prompt, and topics must stay
  age-appropriate because Meera is 12
- Prompt-injection-resistant system prompt, JSON response
  validation and clamping, first-doubt caching per topic
- Estimated cost ≈ $0.001–0.002 per five-doubt session on
  `gpt-4o-mini`; in-memory counters are per-isolate, with an
  optional KV binding (`RATE_KV`) for hard global caps

## Eval

`runEval()` in `logic.js` checks the Demo bank: every topic has
five doubts, each with exactly correct / partial / trap options
plus an explanation, and simulated all-correct / all-partial /
all-trap paths separate cleanly (100 / 65 / 0 on every topic).

Honest scope: this measures bank completeness and rubric
behaviour, not LLM quality or learning outcomes. Answer chips can
be guessed; the trap design and explanations carry the teaching
value.

## Run and test

```bash
# tests (24, all passing)
node --test test/logic.test.js worker/test/worker.test.mjs

# run locally: open index.html, or serve the folder statically
npx serve .
```

## Deployment

- **Site:** GitHub Pages from `main` root —
  https://aaryanvani-pm.github.io/teach-back-examiner/
- **Live proxy:** Cloudflare Worker `teach-back-live`
  (`worker/wrangler.toml`). Deploy with `npx wrangler deploy`
  from `worker/`; set the key once with
  `npx wrangler secret put OPENAI_API_KEY`. Non-secret settings
  (model, caps, allowed origin, kill switch) live in
  `wrangler.toml`. To disable Live instantly, set
  `LIVE_ENABLED="false"` and redeploy.

## Honesty notes

Prototype, built as a portfolio piece. Demo content is synthetic
and labelled as such in the UI; the Demo student is rule-based
over a hand-built doubt bank, not an LLM. Live mode is a real LLM
behind the guardrails above. No user or usage figures are
claimed, and no learning-outcome claims are made.
