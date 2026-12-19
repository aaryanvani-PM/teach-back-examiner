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

test("Meera persona consistent + childlike voice across all topics", () => {
  for (const t of Object.values(TOPICS)) {
    assert.strictEqual(t.student.name, "Meera, 12");
    assert.match(t.intro, /Meera/);
    assert.match(t.intro, /teacher/i);
  }
  const doubts = Object.values(TOPICS).flatMap(t => t.doubts.map(d => d.doubt)).join(" ");
  const childlike = (doubts.match(/Wait|Hmm|teacher|why|HOW|na\?|poof|bonk|piggy|Okay|Quick|Easy fix|really|sooo|fishy|tiny|giant|mood/gi) || []).length;
  assert.ok(childlike >= 12, "childlike markers: " + childlike);
  const reactions = Object.values(TOPICS).flatMap(t => t.doubts.flatMap(d => d.options.map(o => o.reaction))).join(" ");
  assert.match(reactions, /Yay|Ooh/);
  assert.match(reactions, /doesn't fit|think again/);
});

test("animated Meera avatar in sample + classroom, all states wired", () => {
  const fs = require("node:fs"), path = require("node:path");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.strictEqual((html.match(/<svg class="meera"/g) || []).length, 2);
  assert.match(html, /id="sampleMeera"/);
  assert.match(html, /id="avatar"/);
  assert.match(html, /@keyframes meera-blink/);
  assert.match(html, /prefers-reduced-motion/);
  for (const st of ["idle","thinking","curious","happy","confused","celebrate"])
    assert.ok(html.includes(`data-state="${st}"`) || html.includes(`"${st}"`), st);
  assert.match(html, /function setAvatar/);
  assert.match(html, /setAvatar\(res\.option\.kind==="correct"\?"happy":"confused"/);
  assert.ok(!/<img[^>]+meera/i.test(html), "avatar must not be a static image");
});

test("Meera polish: sample above modebar, feedback+report avatar, distinct confused face", () => {
  const fs = require("node:fs"), path = require("node:path");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.ok(html.indexOf('class="sample"') < html.indexOf('class="modebar"'), "sample/Meera above modebar for short viewports");
  assert.match(html, /function cloneMeera/);
  assert.match(html, /function feedbackWithMeera/);
  assert.match(html, /feedback-meera/);
  assert.match(html, /report-meera/);
  assert.match(html, /eye-confused/);
  assert.match(html, /@keyframes meera-sweat/);
  assert.match(html, /@keyframes meera-wave\{0%,100%\{transform:rotate\(-140deg\)\}/, "wave keeps raised arm");
  assert.match(html, /@keyframes meera-scratch\{0%,100%\{transform:rotate\(-118deg\)\}/, "scratch keeps hand at head");
  assert.ok(!/DEMO · ZERO API COST|zero api cost/i.test(html), "badge removed");
});

test("custom Live topics UI + positioning + cache-proof endpoint", () => {
  const fs = require("node:fs"), path = require("node:path");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /Teach Meera anything/);
  assert.match(html, /doubts that expose your gaps|asks the <span class="u">doubts<\/span>/);
  assert.match(html, /Demo · 8 topics · tap answers/);
  assert.match(html, /Live · any topic · type your teaching/);
  assert.match(html, /id="customTopicForm"/);
  assert.match(html, /id="customTopicInput" maxlength="60"/);
  assert.match(html, /Teach Meera anything…/);
  for (const t of ["Black Holes","Stock Market","French Revolution","How AI Learns","Cricket LBW Rule","Volcanoes"])
    assert.ok(html.includes(t), t);
  assert.match(html, /Custom topics need Live mode/);
  assert.match(html, /Switch to Live/);
  assert.match(html, /function tryCustomTopic/);
  assert.match(html, /startLive\(null,check\.topic\)/);
  // Cache-proof: versioned config + inline public endpoint fallback.
  assert.match(html, /config\.js\?v=20261219-live-topics/);
  assert.match(html, /window\.TEACHBACK_LIVE_ENDPOINT\|\|"https:\/\/teach-back-live\.aaryanvani\.workers\.dev"/);
  // Fallback reason stays visible in a persistent notice.
  assert.match(html, /id="liveNotice"/);
  assert.match(html, /notice\.textContent="⚠️ "\+reason/);
  assert.ok(!/zero cost|zero api cost|proxy deployed \(README\)/i.test(html));
});
