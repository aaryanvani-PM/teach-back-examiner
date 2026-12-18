// Teach-Back Examiner logic — pure, testable, no network, no API key.
// Demo mode: rule-based "confused student" over a misconception bank.
// Live mode (documented in README) would call a server proxy, never the browser key.

const TOPICS = {
  photosynthesis: {
    title: "Photosynthesis",
    prompt: "Teach me photosynthesis like I'm 12. Where does a plant's food and mass actually come from?",
    concepts: [
      { id: "sunlight", label: "Sunlight as energy source", keys: ["sunlight", "sun light", "light energy", "solar"] },
      { id: "co2", label: "Carbon dioxide from air", keys: ["carbon dioxide", "co2", "from the air", "from air"] },
      { id: "water", label: "Water from roots", keys: ["water", "roots absorb", "absorb water"] },
      { id: "glucose", label: "Glucose/sugar produced", keys: ["glucose", "sugar", "food is made", "makes food", "produces food"] },
      { id: "oxygen", label: "Oxygen released", keys: ["oxygen", "o2"] },
      { id: "chlorophyll", label: "Chlorophyll in leaves", keys: ["chlorophyll", "green pigment", "leaves capture"] },
      { id: "mass", label: "Most plant mass from air, not soil", keys: ["mass from air", "mass comes from", "not from soil", "carbon from", "builds its body"] },
    ],
    misconceptions: [
      { id: "soil-food", label: "Plants eat food from soil", patterns: ["eat food from", "food from the soil", "food from soil", "absorbs food", "soil gives food", "gets food from soil"], probe: "Wait — if plants eat food from the soil, why doesn't the soil level in a pot drop as the plant grows big?" },
      { id: "oxygen-purpose", label: "Plants make oxygen for us", patterns: ["make oxygen for us", "oxygen for humans", "so we can breathe"], probe: "Do plants make oxygen because we need it, or is oxygen just a leftover of something else?" },
      { id: "night-only", label: "Photosynthesis only in daytime confusion", patterns: ["only at night", "breathes only at night"], probe: "Hmm, when exactly does this happen — and does the plant also respire like us?" },
    ],
    probes: {
      sunlight: "Where does the energy to build sugar come from?",
      co2: "What gas does the plant take in, and from where?",
      water: "What do the roots actually absorb?",
      glucose: "What food does the plant end up making?",
      oxygen: "What gas comes out, and why?",
      chlorophyll: "Why are leaves green — what is doing the capturing?",
      mass: "A tree weighs tonnes. Did all that mass come out of the soil?",
    },
  },
  compound: {
    title: "Compound Interest",
    prompt: "Teach me compound interest. Why does everyone say start investing early?",
    concepts: [
      { id: "principal", label: "Principal", keys: ["principal", "initial amount", "starting amount", "original money"] },
      { id: "interest-on-interest", label: "Interest on interest", keys: ["interest on interest", "interest earns interest", "earns on past interest", "growth on growth"] },
      { id: "time", label: "Time is the multiplier", keys: ["time", "years", "early", "longer"] },
      { id: "rate", label: "Rate of return", keys: ["rate", "percent", "return", "%"] },
      { id: "exponential", label: "Exponential, not linear", keys: ["exponential", "snowball", "accelerat", "faster and faster", "curve"] },
      { id: "example", label: "Numeric example", keys: ["for example", "say you", "₹", "rs.", "1000", "10,000", "10000"] },
    ],
    misconceptions: [
      { id: "linear", label: "Growth is linear/adds same amount", patterns: ["same amount every year", "adds the same", "fixed amount each year", "straight line"], probe: "If it adds the same amount every year, why do people call it a snowball?" },
      { id: "guaranteed", label: "Returns are guaranteed", patterns: ["guaranteed", "always grows", "never loses", "risk free", "risk-free"], probe: "Is that growth guaranteed even in the stock market? What could break it?" },
      { id: "double-quick", label: "Money doubles quickly", patterns: ["doubles every year", "double in a year", "rich quickly"], probe: "How long would doubling actually take at, say, 10% a year?" },
    ],
    probes: {
      principal: "What is the starting money called?",
      "interest-on-interest": "What makes compound different from simple interest?",
      time: "Why does starting 10 years early matter so much?",
      rate: "What role does the percentage play?",
      exponential: "Does it grow in a straight line or a curve?",
      example: "Can you show me with actual numbers?",
    },
  },
  upi: {
    title: "How UPI Works",
    prompt: "Teach me how UPI works. When I scan a QR code, where does the money actually go?",
    concepts: [
      { id: "banks", label: "Bank-to-bank transfer", keys: ["bank to bank", "your bank", "bank account", "between banks"] },
      { id: "npci", label: "NPCI / central switch", keys: ["npci", "central switch", "switch routes", "national payments"] },
      { id: "vpa", label: "UPI ID / VPA / QR encodes ID", keys: ["upi id", "vpa", "qr code contains", "qr encodes", "virtual payment"] },
      { id: "pin", label: "PIN authorises debit", keys: ["pin", "authorise", "authorize", "approve with"] },
      { id: "instant", label: "Instant, 24x7 settlement", keys: ["instant", "seconds", "24x7", "real time", "real-time"] },
      { id: "apps", label: "Apps are interfaces, not wallets", keys: ["app is just", "interface", "gpay", "phonepe", "paytm app", "not a wallet"] },
    ],
    misconceptions: [
      { id: "wallet", label: "Money sits in the app wallet", patterns: ["money in gpay", "wallet balance", "stored in the app", "app holds money", "money sits in phonepe"], probe: "Wait, is my money stored inside Google Pay itself, like a wallet?" },
      { id: "qr-money", label: "QR code contains money", patterns: ["qr contains money", "money in the qr", "qr has the amount stored"], probe: "Does the QR code itself contain money, or just information?" },
      { id: "free-forever", label: "UPI is free for everyone always", patterns: ["completely free for everyone", "nobody pays anything", "free forever"], probe: "If it's free for me, who pays for running this system?" },
    ],
    probes: {
      banks: "Whose accounts does money move between?",
      npci: "Who runs the middle switch that routes payments?",
      vpa: "What information is actually inside that QR code?",
      pin: "Why do I enter a PIN — what does it authorise?",
      instant: "How fast does it settle, even at midnight?",
      apps: "Is PhonePe/GPay a wallet, or something else?",
    },
  },
  sky: {
    title: "Why the Sky Is Blue",
    prompt: "Teach me why the sky is blue. And why sunsets are red, if you can.",
    concepts: [
      { id: "sunlight-white", label: "Sunlight is white/mixed colours", keys: ["white light", "all colours", "all colors", "mix of colours", "spectrum"] },
      { id: "scattering", label: "Air molecules scatter light", keys: ["scatter", "molecules", "rayleigh"] },
      { id: "blue-scatters", label: "Blue scatters most (short wavelength)", keys: ["blue scatters", "short wavelength", "scattered more", "scatters the most"] },
      { id: "eyes", label: "Scattered blue reaches eyes from all directions", keys: ["all directions", "reaches your eyes", "from everywhere", "into our eyes"] },
      { id: "sunset", label: "Sunset: longer path, blue scattered away, red remains", keys: ["sunset", "longer path", "red remains", "orange", "more atmosphere"] },
    ],
    misconceptions: [
      { id: "ocean-reflection", label: "Sky reflects the ocean", patterns: ["reflects the ocean", "reflection of the sea", "ocean reflection", "sea reflection"], probe: "If it's the ocean reflecting, why is the sky blue over a desert far from any sea?" },
      { id: "blue-air", label: "Air itself is blue pigment", patterns: ["air is blue", "blue gas", "oxygen is blue"], probe: "Is the air itself coloured blue, like paint?" },
      { id: "sun-blue", label: "Sun emits blue light", patterns: ["sun gives blue", "sunlight is blue", "sun emits blue"], probe: "If sunlight were blue, why does a white shirt look white at noon?" },
    ],
    probes: {
      "sunlight-white": "What colours are inside sunlight?",
      scattering: "What happens when sunlight hits air molecules?",
      "blue-scatters": "Why blue specifically, not green or red?",
      eyes: "Why does the whole sky look blue, not just near the sun?",
      sunset: "Then why is the sunset red?",
    },
  },
  inflation: {
    title: "Inflation",
    prompt: "Teach me inflation. Why does ₹100 buy less than it did when I was a kid?",
    concepts: [
      { id: "purchasing-power", label: "Purchasing power falls", keys: ["purchasing power", "buys less", "buy less", "worth less"] },
      { id: "general-rise", label: "General price level rises", keys: ["prices rise", "price level", "general rise", "most things cost more"] },
      { id: "money-supply-demand", label: "Money supply / demand causes", keys: ["money supply", "more money chasing", "demand", "printing money", "central bank"] },
      { id: "real-vs-nominal", label: "Real vs nominal returns", keys: ["real return", "after inflation", "nominal", "beat inflation"] },
      { id: "basket", label: "Measured via basket/CPI", keys: ["basket", "cpi", "consumer price", "measured"] },
      { id: "example", label: "Concrete example", keys: ["for example", "chai", "₹", "rs.", "used to cost"] },
    ],
    misconceptions: [
      { id: "one-price", label: "One item costlier = inflation", patterns: ["petrol price is inflation", "one thing becomes costly", "tomatoes costly means"], probe: "If only tomatoes get costly one month, is that inflation?" },
      { id: "printing-only", label: "Only money printing causes it", patterns: ["only because government prints", "only printing money", "solely printing"], probe: "Can prices rise even without extra money printing — say, an oil shock?" },
      { id: "salary-fix", label: "Higher salary automatically fixes it", patterns: ["salary hike solves", "just increase salary", "pay everyone more and"], probe: "If everyone's salary doubles overnight, do prices stay the same?" },
    ],
    probes: {
      "purchasing-power": "What exactly is shrinking — money, or what money buys?",
      "general-rise": "Is it one price, or prices in general?",
      "money-supply-demand": "What causes it in the first place?",
      "real-vs-nominal": "My FD gives 7%, inflation is 6%. Am I really 7% richer?",
      basket: "How do we even measure inflation?",
      example: "Give me a chai-stall example?",
    },
  },
};

function norm(s) { return " " + String(s || "").toLowerCase().replace(/\s+/g, " ") + " "; }

function analyse(topicId, text) {
  const topic = TOPICS[topicId];
  if (!topic) throw new Error("unknown topic " + topicId);
  const t = norm(text);
  const covered = [], missing = [];
  for (const c of topic.concepts) {
    (c.keys.some(k => t.includes(k)) ? covered : missing).push(c.id);
  }
  const misconceptions = topic.misconceptions.filter(m => m.patterns.some(p => t.includes(p))).map(m => m.id);
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  const sentences = Math.max(1, (String(text).match(/[.!?]/g) || []).length);
  const avgSentence = words / sentences;
  const hasExample = /(for example|like when|imagine|say you|e\.g\.|example)/i.test(text) || /₹|\d+\s*(%|percent|rs)/i.test(text);
  const jargon = (t.match(/\b(utilize|leverage|paradigm|synergy|aforementioned|henceforth)\b/g) || []).length;
  // Rubric 0-100 each, deterministic and explainable.
  const coverage = Math.round(100 * covered.length / topic.concepts.length);
  const clarity = Math.max(0, Math.min(100, Math.round(
    (words >= 40 ? 45 : words * 1.1) +
    (avgSentence >= 6 && avgSentence <= 22 ? 35 : avgSentence < 6 ? 15 : 10) +
    (hasExample ? 20 : 0) - jargon * 5
  )));
  const misconceptionScore = Math.max(0, 100 - misconceptions.length * 40);
  const examples = hasExample ? 100 : 25;
  const overall = Math.round(coverage * 0.4 + clarity * 0.25 + misconceptionScore * 0.25 + examples * 0.1);
  return { topicId, covered, missing, misconceptions, words, avgSentence: Math.round(avgSentence * 10) / 10,
           hasExample, scores: { coverage, clarity, misconceptions: misconceptionScore, examples, overall } };
}

// Student asks up to 3 probing questions: misconceptions first, then missing concepts.
function probingQuestions(topicId, analysis, limit = 3) {
  const topic = TOPICS[topicId];
  const qs = [];
  for (const id of analysis.misconceptions) {
    const m = topic.misconceptions.find(x => x.id === id);
    qs.push({ kind: "misconception", id, label: m.label, question: m.probe });
  }
  for (const id of analysis.missing) {
    if (qs.length >= limit) break;
    const c = topic.concepts.find(x => x.id === id);
    qs.push({ kind: "gap", id, label: c.label, question: topic.probes[id] });
  }
  return qs.slice(0, limit);
}

function grade(overall) {
  if (overall >= 85) return "Feynman-ready";
  if (overall >= 70) return "Solid — small gaps";
  if (overall >= 50) return "Getting there";
  if (overall >= 30) return "Shaky foundations";
  return "Start again, simpler";
}

// Golden eval set: seeded good/flawed explanations with expected bands.
// Honest scope: rule-based demo scorer; eval measures this scorer, not an LLM.
const GOLDEN = [
  { topic: "photosynthesis", label: "good", band: [70, 100], text: "Photosynthesis is how plants make their own food. Chlorophyll in leaves captures sunlight, roots absorb water, and the plant takes carbon dioxide from the air. Using light energy it produces glucose, a sugar, and releases oxygen as a leftover. For example, most of a tree's mass comes from carbon in the air, not from soil." },
  { topic: "photosynthesis", label: "flawed-soil", band: [0, 65], text: "Plants eat food from the soil through their roots and sunlight helps them grow. They make oxygen for us so we can breathe." },
  { topic: "compound", label: "good", band: [70, 100], text: "Compound interest means interest on interest: your principal earns a return, then that return also earns. For example ₹10,000 at 10 percent grows faster and faster, like a snowball, because growth builds on growth. Time is the multiplier, which is why starting early over many years matters more than starting big." },
  { topic: "compound", label: "flawed-linear", band: [0, 65], text: "Compound interest adds the same amount every year and your money doubles every year, guaranteed, so you get rich quickly." },
  { topic: "upi", label: "good", band: [70, 100], text: "UPI moves money bank to bank in seconds, 24x7. The QR code contains the receiver's UPI ID, NPCI runs the central switch that routes it, and your PIN authorises the debit from your bank account. For example GPay is just an interface, not a wallet — money never sits in the app." },
  { topic: "upi", label: "flawed-wallet", band: [0, 65], text: "UPI money sits in PhonePe as wallet balance and the QR has the amount stored inside it. It is completely free for everyone, nobody pays anything." },
  { topic: "sky", label: "good", band: [70, 100], text: "Sunlight is white light, a mix of all colours. Air molecules scatter light, and blue scatters the most because of its short wavelength, so scattered blue reaches your eyes from all directions. For example at sunset light travels a longer path through more atmosphere, blue is scattered away and red remains." },
  { topic: "sky", label: "flawed-ocean", band: [0, 65], text: "The sky is blue because it reflects the ocean. The air is blue and sunlight is blue too." },
  { topic: "inflation", label: "good", band: [70, 100], text: "Inflation is a general rise in the price level, so purchasing power falls and ₹100 buys less. It is measured with a basket of goods, the CPI. Causes include money supply growing faster than goods and strong demand. For example chai used to cost ₹5, now ₹15; an FD at 7 percent with 6 percent inflation gives only about 1 percent real return after inflation." },
  { topic: "inflation", label: "flawed", band: [0, 65], text: "Inflation is only because government prints money. Just increase salary for everyone and it is solved. Petrol price is inflation." },
];

function runEval() {
  const rows = GOLDEN.map(g => {
    const a = analyse(g.topic, g.text);
    const pass = a.scores.overall >= g.band[0] && a.scores.overall <= g.band[1];
    return { topic: g.topic, label: g.label, overall: a.scores.overall, band: g.band, pass,
             misconceptions: a.misconceptions, coverage: a.scores.coverage };
  });
  const flawed = rows.filter(r => r.label.startsWith("flawed"));
  const detected = flawed.filter(r => r.misconceptions.length > 0).length;
  return { rows, passed: rows.filter(r => r.pass).length, total: rows.length,
           misconceptionDetection: flawed.length ? detected + "/" + flawed.length : "n/a" };
}

const api = { TOPICS, analyse, probingQuestions, grade, GOLDEN, runEval };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.TeachBack = api;
