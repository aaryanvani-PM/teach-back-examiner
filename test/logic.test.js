const test = require("node:test");
const assert = require("node:assert");
const { TOPICS, analyse, probingQuestions, grade, runEval } = require("../logic.js");

test("five preset topics exist", () => {
  assert.deepStrictEqual(Object.keys(TOPICS).sort(),
    ["compound", "inflation", "photosynthesis", "sky", "upi"]);
});

test("good explanation scores higher than flawed", () => {
  const good = analyse("photosynthesis",
    "Chlorophyll captures sunlight, roots absorb water, carbon dioxide from the air becomes glucose and oxygen is released. For example mass comes from air, not from soil, over many years of growth in a big tree in a garden.");
  const flawed = analyse("photosynthesis", "Plants eat food from the soil.");
  assert.ok(good.scores.overall > flawed.scores.overall);
  assert.ok(good.covered.includes("co2"));
});

test("misconception detected and probed first", () => {
  const a = analyse("sky", "The sky reflects the ocean, that is why it is blue.");
  assert.ok(a.misconceptions.includes("ocean-reflection"));
  const qs = probingQuestions("sky", a);
  assert.strictEqual(qs[0].kind, "misconception");
  assert.ok(qs.length <= 3);
});

test("missing concepts become gap questions", () => {
  const a = analyse("upi", "UPI is fast.");
  const qs = probingQuestions("upi", a);
  assert.ok(qs.every(q => q.kind === "gap"));
  assert.ok(qs[0].question.length > 10);
});

test("empty explanation scores low, does not crash", () => {
  const a = analyse("inflation", "");
  assert.strictEqual(a.words, 0);
  assert.ok(a.scores.overall < 40);
});

test("unknown topic throws", () => assert.throws(() => analyse("nope", "x")));

test("grade bands", () => {
  assert.strictEqual(grade(90), "Feynman-ready");
  assert.strictEqual(grade(10), "Start again, simpler");
});

test("golden eval: all bands pass, misconceptions detected", () => {
  const e = runEval();
  assert.strictEqual(e.passed, e.total, JSON.stringify(e.rows, null, 2));
  assert.strictEqual(e.misconceptionDetection, "5/5");
});
