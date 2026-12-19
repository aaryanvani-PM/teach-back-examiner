const test = require("node:test");
const assert = require("node:assert");
const { TOPICS, startSession, currentDoubt, answerDoubt, scoreSession, grade, simulate, runEval } = require("../logic.js");

test("eight predefined topics, five doubts each", () => {
  assert.deepStrictEqual(Object.keys(TOPICS).sort(),
    ["compound","gravity","inflation","internet","photosynthesis","sky","upi","vaccines"]);
  for (const t of Object.values(TOPICS)) assert.strictEqual(t.doubts.length, 5);
});

test("every doubt: 1 correct, 1 partial, 1 trap, explanation", () => {
  for (const t of Object.values(TOPICS)) for (const d of t.doubts) {
    assert.strictEqual(d.options.length, 3);
    assert.deepStrictEqual(d.options.map(o=>o.kind).sort(), ["correct","partial","trap"]);
    assert.ok(d.explain.length > 10 && d.doubt.length > 10);
    assert.ok(d.options.every(o => o.reaction.length > 5));
  }
});

test("one-tap flow: session advances doubt by doubt to done", () => {
  let s = startSession("upi");
  assert.strictEqual(currentDoubt(s).concept, "Wallet myth");
  let steps = 0;
  while (!s.done) { s = answerDoubt(s, 0).state; steps++; }
  assert.strictEqual(steps, 5);
  assert.strictEqual(currentDoubt(s), null);
  assert.throws(() => answerDoubt(s, 0));
});

test("stars: correct 2, partial 1, trap 0", () => {
  const d = currentDoubt(startSession("sky"));
  const idx = k => d.options.findIndex(o=>o.kind===k);
  assert.strictEqual(answerDoubt(startSession("sky"), idx("correct")).stars, 2);
  assert.strictEqual(answerDoubt(startSession("sky"), idx("partial")).stars, 1);
  assert.strictEqual(answerDoubt(startSession("sky"), idx("trap")).stars, 0);
});

test("scoring bands separate: correct > partial > trap", () => {
  for (const id of Object.keys(TOPICS)) {
    const c = simulate(id,"correct").scores.overall;
    const p = simulate(id,"partial").scores.overall;
    const tr = simulate(id,"trap").scores.overall;
    assert.ok(c >= 85 && p > tr && p < c && tr <= 30, `${id} ${c}/${p}/${tr}`);
  }
});

test("report names weak and strong concepts", () => {
  let s = startSession("gravity");
  // answer first correct, rest trap
  let first = true;
  while (!s.done) {
    const d = currentDoubt(s);
    const idx = d.options.findIndex(o=>o.kind===(first?"correct":"trap"));
    first = false; s = answerDoubt(s, idx).state;
  }
  const r = scoreSession(s);
  assert.strictEqual(r.strong.length, 1);
  assert.strictEqual(r.weak.length, 4);
  assert.strictEqual(r.traps, 4);
});

test("unknown topic / bad option throw", () => {
  assert.throws(() => startSession("nope"));
  assert.throws(() => answerDoubt(startSession("sky"), 99));
});

test("grade bands", () => {
  assert.strictEqual(grade(100), "Doubt-clearing star");
  assert.strictEqual(grade(0), "Student still confused");
});

test("eval: bank coverage + bands pass all topics", () => {
  const e = runEval();
  assert.strictEqual(e.passed, e.total, JSON.stringify(e.rows));
  assert.strictEqual(e.totalDoubts, 40);
});

test("browser load: logic.js + inline destructure do not collide (19 Dec 2026 bug)", () => {
  const vm = require("node:vm"), fs = require("node:fs"), path = require("node:path");
  const ctx = { window: {}, console };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "logic.js"), "utf8"), ctx);
  // Exact pattern the inline page script uses — must not throw SyntaxError.
  const n = vm.runInContext(
    "const {TOPICS,startSession,currentDoubt,answerDoubt,scoreSession,grade,runEval}=window.TeachBack; Object.keys(TOPICS).length", ctx);
  assert.strictEqual(n, 8);
});
