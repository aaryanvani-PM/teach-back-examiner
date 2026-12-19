// Teach-Back Examiner logic — pure, testable, no network, no API key.
// Interactive doubt-clearing: pick topic -> student asks doubts -> tap answer chips.
// Demo mode is rule-based over a hand-built question bank. Live mode (README)
// would call a server proxy, never a browser key.
// IIFE: keep TOPICS/functions out of global scope — the inline page script
// destructures window.TeachBack, and global const/function declarations
// would collide with it (SyntaxError killed first-load rendering, 19 Dec 2026).
(function () {
const TOPICS = {
 "photosynthesis": {
  "title": "Photosynthesis",
  "tagline": "Where does a tree's mass come from?",
  "student": {
   "name": "Meera, 12",
   "personality": "asks 'but why?' five times, loves plants"
  },
  "intro": "Hi teacher! I'm Meera, I'm 12, and plants are confusing me. I have 5 doubts — clear them one by one, please? Tap the best answer!",
  "doubts": [
   {
    "id": "photosynthesis-1",
    "concept": "Food source",
    "doubt": "Wait wait — plants eat food from the soil through their roots, right?",
    "explain": "Plants make glucose in leaves. Roots absorb water and minerals, not ready-made food.",
    "options": [
     {
      "text": "Yes, roots absorb ready-made food from soil",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. But then why doesn't the soil in a pot shrink as the plant grows?"
     },
     {
      "text": "No — leaves make food; roots absorb water and minerals",
      "kind": "correct",
      "reaction": "Oh! So soil is not the food. That changes everything."
     },
     {
      "text": "Half from soil, half from leaves",
      "kind": "partial",
      "reaction": "Almost, almost! Close, but the food-making part is only in the leaves."
     }
    ]
   },
   {
    "id": "photosynthesis-2",
    "concept": "Mass from air",
    "doubt": "But a huge tree weighs sooo much! Did all that come out of the ground?",
    "explain": "Most plant dry mass is carbon captured from CO2 in air.",
    "options": [
     {
      "text": "Yes, from soil and water only",
      "kind": "trap",
      "reaction": "But teacher, think again: Hmm, a famous experiment showed soil weight barely changed while the tree gained kilos."
     },
     {
      "text": "Mostly from carbon dioxide in the air",
      "kind": "correct",
      "reaction": "Ooh, I get it now! the tree is built from air?! Mind blown."
     },
     {
      "text": "From sunlight turning into wood",
      "kind": "partial",
      "reaction": "Hmm, half-right… Sunlight gives energy, but the building material is carbon from CO2."
     }
    ]
   },
   {
    "id": "photosynthesis-3",
    "concept": "Energy",
    "doubt": "Okay, but what powers the food-making? Like, who presses the start button?",
    "explain": "Chlorophyll captures light energy to build glucose from CO2 and water.",
    "options": [
     {
      "text": "Sunlight captured by chlorophyll",
      "kind": "correct",
      "reaction": "Yes yes yes! so chlorophyll is like a solar panel. Got it."
     },
     {
      "text": "Heat from the sun cooks the leaves",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. Cooking? Then a hot dark room would work — it doesn't."
     },
     {
      "text": "Water alone powers it",
      "kind": "partial",
      "reaction": "Close, but not full marks. Water is an ingredient, sunlight is the energy."
     }
    ]
   },
   {
    "id": "photosynthesis-4",
    "concept": "Oxygen",
    "doubt": "Why do plants give out oxygen? Is it a gift for us to breathe?",
    "explain": "Oxygen released in photosynthesis comes from water, as a by-product.",
    "options": [
     {
      "text": "Yes, plants make oxygen for humans",
      "kind": "trap",
      "reaction": "Hold on, hold on. Plants existed long before humans. It must be a leftover."
     },
     {
      "text": "Oxygen is a by-product of splitting water",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! a waste product for them, life for us. Nice."
     },
     {
      "text": "Oxygen comes from the soil",
      "kind": "partial",
      "reaction": "Sort of? Let me think. No — it comes from water molecules split in the leaf."
     }
    ]
   },
   {
    "id": "photosynthesis-5",
    "concept": "Night",
    "doubt": "At night, when it's dark… does the food-making stop?",
    "explain": "Photosynthesis needs light. Respiration happens day and night.",
    "options": [
     {
      "text": "Yes, leaves store sunlight and continue",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. Stored energy is used for growth, but photosynthesis needs light."
     },
     {
      "text": "No — it stops without light; plant respires day and night",
      "kind": "correct",
      "reaction": "Got it, teacher! so plants also breathe like us, all the time."
     },
     {
      "text": "Plants sleep and do nothing at night",
      "kind": "partial",
      "reaction": "Almost, almost! They still respire and grow at night."
     }
    ]
   }
  ]
 },
 "compound": {
  "title": "Compound Interest",
  "tagline": "Why starting early beats starting big",
  "student": {
   "name": "Meera, 12",
   "personality": "saving pocket money, very impatient"
  },
  "intro": "Hi teacher! I'm Meera. Grown-ups keep saying 'start saving early!' — but whyyy? I have 5 doubts. Tap the best answer!",
  "doubts": [
   {
    "id": "compound-1",
    "concept": "Meaning",
    "doubt": "Compound interest means… what exactly? The word itself is confusing me.",
    "explain": "Compound interest earns returns on principal plus past returns.",
    "options": [
     {
      "text": "Interest only on my original money",
      "kind": "trap",
      "reaction": "But teacher, think again: That's simple interest. Compound must be different."
     },
     {
      "text": "Interest on interest — growth earns growth",
      "kind": "correct",
      "reaction": "Yay, that clicks! snowball! Now the word makes sense."
     },
     {
      "text": "Interest the bank compounds daily only",
      "kind": "partial",
      "reaction": "Hmm, half-right… Frequency matters, but the core is interest on interest."
     }
    ]
   },
   {
    "id": "compound-2",
    "concept": "Shape",
    "doubt": "Does my money grow in a straight line, same-same every year?",
    "explain": "Compounding is exponential, not linear.",
    "options": [
     {
      "text": "Yes, same amount every year",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. Then why does the graph curve up so steeply later?"
     },
     {
      "text": "No — it curves up, faster over time",
      "kind": "correct",
      "reaction": "Ooh, I get it now! exponential. The later years do the heavy lifting."
     },
     {
      "text": "It grows fast first, then slows",
      "kind": "partial",
      "reaction": "Close, but not full marks. Reverse: slow start, faster later."
     }
    ]
   },
   {
    "id": "compound-3",
    "concept": "Early start",
    "doubt": "Why does starting 10 years early matter so much? It's the same money!",
    "explain": "Extra years add compounding cycles that later money cannot easily buy back.",
    "options": [
     {
      "text": "More years for the snowball to roll",
      "kind": "correct",
      "reaction": "Yes yes yes! time is the multiplier, not just amount."
     },
     {
      "text": "Banks reward young customers",
      "kind": "trap",
      "reaction": "Hold on, hold on. No special reward — it's just more compounding cycles."
     },
     {
      "text": "Inflation is lower when young",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Inflation hits everyone; time is the edge."
     }
    ]
   },
   {
    "id": "compound-4",
    "concept": "Guarantee",
    "doubt": "If I put money in stocks, is the growth guaranteed? Promise?",
    "explain": "Compounding is math; market returns are not guaranteed.",
    "options": [
     {
      "text": "Yes, markets always compound up",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. Markets fall too. Guaranteed is a red flag word."
     },
     {
      "text": "No — returns vary; compounding works on whatever returns come",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! so the math compounds, the market doesn't promise."
     },
     {
      "text": "Guaranteed if you wait 1 year",
      "kind": "partial",
      "reaction": "Almost, almost! No time period guarantees market returns."
     }
    ]
   },
   {
    "id": "compound-5",
    "concept": "Example",
    "doubt": "Quick maths, teacher: ₹10,000 at 10% for 2 years, compound = ?",
    "explain": "10,000 → 11,000 → 12,100. The extra ₹100 is interest on interest.",
    "options": [
     {
      "text": "₹12,000",
      "kind": "trap",
      "reaction": "But teacher, think again: That's simple interest: 1,000 + 1,000."
     },
     {
      "text": "₹12,100",
      "kind": "correct",
      "reaction": "Got it, teacher! year 2 earns 10% on 11,000. That extra 100 is the point."
     },
     {
      "text": "₹12,500",
      "kind": "partial",
      "reaction": "Hmm, half-right… Too high — check: 10,000 → 11,000 → 12,100."
     }
    ]
   }
  ]
 },
 "upi": {
  "title": "How UPI Works",
  "tagline": "Where does QR money actually go?",
  "student": {
   "name": "Meera, 12",
   "personality": "scans every QR code she sees"
  },
  "intro": "Hi teacher! I'm Meera. I scan QR codes all the time, but where does the money actually GO? 5 doubts — help!",
  "doubts": [
   {
    "id": "upi-1",
    "concept": "Wallet myth",
    "doubt": "Is my money sitting inside GPay/PhonePe, like coins in a piggy bank?",
    "explain": "UPI apps are interfaces. Money moves directly between bank accounts.",
    "options": [
     {
      "text": "Yes, balance sits in the app",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. But my bank balance changes instantly…"
     },
     {
      "text": "No — apps are interfaces; money moves bank to bank",
      "kind": "correct",
      "reaction": "Yay, that clicks! so the app is a remote control for my bank."
     },
     {
      "text": "Half in app, half in bank",
      "kind": "partial",
      "reaction": "Close, but not full marks. No storage in the app for UPI payments."
     }
    ]
   },
   {
    "id": "upi-2",
    "concept": "QR code",
    "doubt": "What's actually hiding inside a shop's QR code?",
    "explain": "QR encodes a UPI ID (VPA), sometimes amount/note.",
    "options": [
     {
      "text": "Money stored in the code",
      "kind": "trap",
      "reaction": "Hold on, hold on. A printed sticker can't hold money."
     },
     {
      "text": "The receiver's UPI ID / payment address",
      "kind": "correct",
      "reaction": "Ooh, I get it now! just information — like a name tag for the account."
     },
     {
      "text": "The shop's bank password",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Never passwords — just a payment address."
     }
    ]
   },
   {
    "id": "upi-3",
    "concept": "Middle switch",
    "doubt": "Who carries my payment from my bank to their bank? A tiny postman?",
    "explain": "NPCI operates the UPI switch connecting payer and payee banks.",
    "options": [
     {
      "text": "The phone company",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. Telecom carries data, doesn't settle money."
     },
     {
      "text": "NPCI's central switch",
      "kind": "correct",
      "reaction": "Yes yes yes! one switch for all banks — that's the magic."
     },
     {
      "text": "Google/Meta servers settle it",
      "kind": "partial",
      "reaction": "Almost, almost! Apps initiate; NPCI switch routes between banks."
     }
    ]
   },
   {
    "id": "upi-4",
    "concept": "PIN",
    "doubt": "Why do I enter a PIN? What does it actually do?",
    "explain": "UPI PIN authorises your bank to debit your account.",
    "options": [
     {
      "text": "It unlocks the app only",
      "kind": "partial",
      "reaction": "Hmm, half-right… App lock is separate; PIN authorises the debit."
     },
     {
      "text": "It authorises my bank to debit my account",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! pIN = my signature to my bank."
     },
     {
      "text": "It tells the shop the amount",
      "kind": "trap",
      "reaction": "But teacher, think again: Amount is already on screen before PIN."
     }
    ]
   },
   {
    "id": "upi-5",
    "concept": "Speed/cost",
    "doubt": "It reaches in seconds! And is it free forever, for everyone?",
    "explain": "UPI settles in seconds, 24×7. User-free ≠ cost-free system.",
    "options": [
     {
      "text": "Instant 24×7; free for users, system costs exist",
      "kind": "correct",
      "reaction": "Got it, teacher! fast for me, someone still runs the rails."
     },
     {
      "text": "Next working day like cheques",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. It settles in seconds, even midnight."
     },
     {
      "text": "Completely free, nobody pays anything",
      "kind": "partial",
      "reaction": "Close, but not full marks. Users pay ~nothing; banks/NPCI bear costs."
     }
    ]
   }
  ]
 },
 "sky": {
  "title": "Why the Sky Is Blue",
  "tagline": "And why sunsets turn red",
  "student": {
   "name": "Meera, 12",
   "personality": "stares out of train windows asking questions"
  },
  "intro": "Hi teacher! I'm Meera. I look at the sky every day and it still confuses me. 5 doubts, please clear them!",
  "doubts": [
   {
    "id": "sky-1",
    "concept": "Ocean myth",
    "doubt": "The sky is blue because it reflects the ocean… right? Right?",
    "explain": "Rayleigh scattering by air molecules makes the sky blue.",
    "options": [
     {
      "text": "Yes, ocean reflection",
      "kind": "trap",
      "reaction": "Hold on, hold on. Then why is sky blue over a desert?"
     },
     {
      "text": "No — air molecules scatter blue sunlight",
      "kind": "correct",
      "reaction": "Yay, that clicks! scattering! Not reflection."
     },
     {
      "text": "Blue paint-like gas in air",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Air isn't coloured; it scatters light."
     }
    ]
   },
   {
    "id": "sky-2",
    "concept": "Sunlight",
    "doubt": "Wait — what colour is sunlight, really-really?",
    "explain": "Sunlight is white light containing all visible colours.",
    "options": [
     {
      "text": "Blue",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. Then white shirts would look blue at noon."
     },
     {
      "text": "White — a mix of all colours",
      "kind": "correct",
      "reaction": "Ooh, I get it now! all colours mixed look white."
     },
     {
      "text": "Yellow only",
      "kind": "partial",
      "reaction": "Almost, almost! Sun looks yellowish; light contains full spectrum."
     }
    ]
   },
   {
    "id": "sky-3",
    "concept": "Why blue",
    "doubt": "But why blue? Why not green, or pink, or red?",
    "explain": "Shorter blue wavelengths scatter far more than red.",
    "options": [
     {
      "text": "Blue has short wavelength, scatters most",
      "kind": "correct",
      "reaction": "Yes yes yes! short waves scatter more. Physics, not preference."
     },
     {
      "text": "Our eyes prefer blue",
      "kind": "partial",
      "reaction": "Hmm, half-right… Eyes detect it; scattering causes it."
     },
     {
      "text": "Oxygen is blue",
      "kind": "trap",
      "reaction": "But teacher, think again: Oxygen gas is colourless."
     }
    ]
   },
   {
    "id": "sky-4",
    "concept": "Whole sky",
    "doubt": "Why is the WHOLE sky blue, not just the part near the sun?",
    "explain": "Scattered blue arrives from every direction.",
    "options": [
     {
      "text": "Scattered blue reaches eyes from all directions",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! blue light bounces everywhere overhead."
     },
     {
      "text": "Sky is a blue dome",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. No dome — it's scattered light."
     },
     {
      "text": "Clouds spread blue colour",
      "kind": "partial",
      "reaction": "Close, but not full marks. Clear sky is blue without clouds."
     }
    ]
   },
   {
    "id": "sky-5",
    "concept": "Sunset",
    "doubt": "Then why does the sky turn red-orange at sunset? Mood change?",
    "explain": "At sunset light travels more atmosphere; blue is scattered out, red/orange remain.",
    "options": [
     {
      "text": "Sun cools down in evening",
      "kind": "trap",
      "reaction": "Hold on, hold on. Sun doesn't cool daily."
     },
     {
      "text": "Longer path: blue scattered away, red remains",
      "kind": "correct",
      "reaction": "Got it, teacher! same physics, longer journey."
     },
     {
      "text": "Dust turns red at sunset",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Dust can deepen colour; path length is main cause."
     }
    ]
   }
  ]
 },
 "inflation": {
  "title": "Inflation",
  "tagline": "Why ₹100 buys less every year",
  "student": {
   "name": "Meera, 12",
   "personality": "noticed her chai and chocolate getting costlier"
  },
  "intro": "Hi teacher! I'm Meera. My chocolate used to cost less, now it costs more. Something fishy is going on — 5 doubts!",
  "doubts": [
   {
    "id": "inflation-1",
    "concept": "Meaning",
    "doubt": "Inflation means… what? Everyone says it like it's a villain.",
    "explain": "Inflation is a general rise in prices, eroding purchasing power.",
    "options": [
     {
      "text": "One item, like petrol, got costly",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. One price ≠ general price level."
     },
     {
      "text": "General prices rise; purchasing power falls",
      "kind": "correct",
      "reaction": "Yay, that clicks! money buys less overall. That's it."
     },
     {
      "text": "Money becomes physically smaller",
      "kind": "partial",
      "reaction": "Almost, almost! Value shrinks, notes don't."
     }
    ]
   },
   {
    "id": "inflation-2",
    "concept": "Cause",
    "doubt": "Is printing more money the only reason prices go up?",
    "explain": "Causes include money supply, demand, supply shocks and costs.",
    "options": [
     {
      "text": "Yes, only printing",
      "kind": "trap",
      "reaction": "But teacher, think again: Oil shock or supply shortage can also push prices."
     },
     {
      "text": "No — demand, supply shocks, costs also matter",
      "kind": "correct",
      "reaction": "Ooh, I get it now! many causes, one result: prices up."
     },
     {
      "text": "Only greedy shopkeepers",
      "kind": "partial",
      "reaction": "Hmm, half-right… Individual pricing isn't macro inflation."
     }
    ]
   },
   {
    "id": "inflation-3",
    "concept": "Measure",
    "doubt": "How do grown-ups even measure inflation? A giant thermometer?",
    "explain": "CPI tracks a basket of consumer goods and services.",
    "options": [
     {
      "text": "By chai price alone",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. One item is too narrow."
     },
     {
      "text": "Basket of goods/services — CPI",
      "kind": "correct",
      "reaction": "Yes yes yes! a basket, tracked over time."
     },
     {
      "text": "By gold price",
      "kind": "partial",
      "reaction": "Close, but not full marks. Gold is one asset, not consumer basket."
     }
    ]
   },
   {
    "id": "inflation-4",
    "concept": "Real return",
    "doubt": "My FD gives 7%, inflation is 6%. So am I 7% richer?",
    "explain": "Real return ≈ nominal return − inflation.",
    "options": [
     {
      "text": "7% richer",
      "kind": "trap",
      "reaction": "Hold on, hold on. Prices ate most of it."
     },
     {
      "text": "About 1% in purchasing power",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! real return = nominal minus inflation, roughly."
     },
     {
      "text": "13% total",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Add? No — subtract inflation."
     }
    ]
   },
   {
    "id": "inflation-5",
    "concept": "Salary fix",
    "doubt": "Easy fix: double everyone's salary overnight! Inflation solved?",
    "explain": "Nominal income up ≠ real purchasing power up if prices follow.",
    "options": [
     {
      "text": "Yes, everyone richer",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. If demand doubles, prices chase it up."
     },
     {
      "text": "No — prices would likely rise too",
      "kind": "correct",
      "reaction": "Got it, teacher! more money chasing same goods."
     },
     {
      "text": "Only shopkeepers benefit",
      "kind": "partial",
      "reaction": "Almost, almost! Broader: purchasing power doesn't double."
     }
    ]
   }
  ]
 },
 "gravity": {
  "title": "Gravity",
  "tagline": "Why we fall, why Moon doesn't",
  "student": {
   "name": "Meera, 12",
   "personality": "drops pens and erasers to test them"
  },
  "intro": "Hi teacher! I'm Meera. I keep dropping my pen to test gravity. I have 5 doubts — and yes, I will verify your answers.",
  "doubts": [
   {
    "id": "gravity-1",
    "concept": "What it is",
    "doubt": "Gravity is… what, exactly? An invisible hand pulling me?",
    "explain": "Gravity is attraction between masses.",
    "options": [
     {
      "text": "Earth's magnetism pulling us",
      "kind": "trap",
      "reaction": "But teacher, think again: Magnets don't pull wooden pens like that."
     },
     {
      "text": "Mass attracting mass; Earth pulls us toward centre",
      "kind": "correct",
      "reaction": "Yay, that clicks! everything with mass attracts."
     },
     {
      "text": "Air pressure pushing us down",
      "kind": "partial",
      "reaction": "Hmm, half-right… Air pressure is real but not gravity."
     }
    ]
   },
   {
    "id": "gravity-2",
    "concept": "Moon",
    "doubt": "Why doesn't the Moon fall down and bonk into Earth?",
    "explain": "Orbit is continuous free-fall with sideways velocity.",
    "options": [
     {
      "text": "No gravity in space",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. There is gravity — Moon is held by it."
     },
     {
      "text": "It falls toward Earth but moves sideways fast — orbit",
      "kind": "correct",
      "reaction": "Ooh, I get it now! falling around Earth forever. Beautiful."
     },
     {
      "text": "Moon is too light to fall",
      "kind": "partial",
      "reaction": "Close, but not full marks. Mass affects force, orbit is about velocity."
     }
    ]
   },
   {
    "id": "gravity-3",
    "concept": "Weightlessness",
    "doubt": "Astronauts float and float — because there's no gravity up there?",
    "explain": "Weightlessness in orbit is free-fall, not no gravity.",
    "options": [
     {
      "text": "Zero gravity in orbit",
      "kind": "trap",
      "reaction": "Hold on, hold on. Gravity at ISS is ~90% of surface."
     },
     {
      "text": "They're in continuous free-fall around Earth",
      "kind": "correct",
      "reaction": "Yes yes yes! falling together with their station."
     },
     {
      "text": "No air to hold them down",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Air isn't what holds us down."
     }
    ]
   },
   {
    "id": "gravity-4",
    "concept": "Heavy vs light",
    "doubt": "A heavy ball falls faster than a light ball, no? It feels obvious!",
    "explain": "Without air resistance, objects fall with same acceleration.",
    "options": [
     {
      "text": "Heavy falls much faster",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. Galileo/Apollo hammer-feather says no."
     },
     {
      "text": "Same acceleration without air resistance",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! mass cancels out in free-fall."
     },
     {
      "text": "Light falls faster",
      "kind": "partial",
      "reaction": "Almost, almost! In air, shape/resistance matters."
     }
    ]
   },
   {
    "id": "gravity-5",
    "concept": "Tides",
    "doubt": "What makes the ocean go in and out — the tides?",
    "explain": "Tides are mainly Moon's gravitational pull on oceans.",
    "options": [
     {
      "text": "Wind pushing water daily",
      "kind": "trap",
      "reaction": "But teacher, think again: Wind makes waves, not regular tides."
     },
     {
      "text": "Moon's gravity pulling oceans",
      "kind": "correct",
      "reaction": "Got it, teacher! moon's pull, plus Earth's rotation."
     },
     {
      "text": "Earth spinning sloshing water",
      "kind": "partial",
      "reaction": "Hmm, half-right… Rotation moves coasts through tidal bulges."
     }
    ]
   }
  ]
 },
 "vaccines": {
  "title": "How Vaccines Work",
  "tagline": "Training, not magic shield",
  "student": {
   "name": "Meera, 12",
   "personality": "hates injections, loves asking why"
  },
  "intro": "Hi teacher! I'm Meera. Injections are scary, but I still want to know how they work. 5 doubts — no needle required!",
  "doubts": [
   {
    "id": "vaccines-1",
    "concept": "Mechanism",
    "doubt": "A vaccine mainly does what inside me? Explain like I'm 12. I am 12.",
    "explain": "Vaccines train immune memory safely before real infection.",
    "options": [
     {
      "text": "Kills germs already in body like antibiotic",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. That's treatment; vaccine is training before."
     },
     {
      "text": "Trains immune system to recognise a germ",
      "kind": "correct",
      "reaction": "Yay, that clicks! practice drill before real match."
     },
     {
      "text": "Adds vitamins to fight disease",
      "kind": "partial",
      "reaction": "Close, but not full marks. Not nutrition — immune memory."
     }
    ]
   },
   {
    "id": "vaccines-2",
    "concept": "Still sick",
    "doubt": "My cousin got vaccinated and still got flu. So it failed, na?",
    "explain": "Vaccines reduce probability and severity; none is absolute.",
    "options": [
     {
      "text": "Yes, totally useless",
      "kind": "trap",
      "reaction": "Hold on, hold on. Severity and risk matter, not only infection."
     },
     {
      "text": "Protection reduces risk/severity, not 100% forcefield",
      "kind": "correct",
      "reaction": "Ooh, I get it now! seatbelt logic: reduces harm."
     },
     {
      "text": "They got sick because of vaccine germs always",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Most vaccines can't cause the disease."
     }
    ]
   },
   {
    "id": "vaccines-3",
    "concept": "Herd",
    "doubt": "I'm healthy! Why should I get vaccinated at all?",
    "explain": "High coverage slows transmission and protects vulnerable people.",
    "options": [
     {
      "text": "Only personal benefit matters",
      "kind": "partial",
      "reaction": "Almost, almost! Also protects those who can't be vaccinated."
     },
     {
      "text": "Slows spread, protects vulnerable people",
      "kind": "correct",
      "reaction": "Yes yes yes! community shield effect."
     },
     {
      "text": "No reason at all",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. Outbreaks return when coverage drops."
     }
    ]
   },
   {
    "id": "vaccines-4",
    "concept": "Side effects",
    "doubt": "I got a small fever after my vaccine. Did it give me the disease?!",
    "explain": "Mild fever/soreness often signals immune activation.",
    "options": [
     {
      "text": "Vaccine gave me the disease",
      "kind": "trap",
      "reaction": "But teacher, think again: Fever can be immune response, not disease."
     },
     {
      "text": "Immune system responding; usually mild/short",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! training soreness, like after workout."
     },
     {
      "text": "Allergy in everyone",
      "kind": "partial",
      "reaction": "Hmm, half-right… Serious allergy is rare; mild fever common."
     }
    ]
   },
   {
    "id": "vaccines-5",
    "concept": "Antibiotics",
    "doubt": "Antibiotics can cure viral flu, right? Stronger medicine, faster cure?",
    "explain": "Antibiotics treat bacterial infections, not viral ones.",
    "options": [
     {
      "text": "Yes, stronger is better",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. Antibiotics target bacteria, not viruses."
     },
     {
      "text": "No — antibiotics work on bacteria",
      "kind": "correct",
      "reaction": "Got it, teacher! wrong tool for viruses; misuse breeds resistance."
     },
     {
      "text": "Only injectable ones",
      "kind": "partial",
      "reaction": "Close, but not full marks. Route doesn't change target."
     }
    ]
   }
  ]
 },
 "internet": {
  "title": "How the Internet Works",
  "tagline": "What happens when you tap a link?",
  "student": {
   "name": "Meera, 12",
   "personality": "lives on Wi-Fi, endlessly curious"
  },
  "intro": "Hi teacher! I'm Meera. I tap a link and poof — a page appears. HOW? I have 5 doubts!",
  "doubts": [
   {
    "id": "internet-1",
    "concept": "DNS",
    "doubt": "When I tap a link, first my phone needs the website's… what?",
    "explain": "DNS translates domain names to IP addresses.",
    "options": [
     {
      "text": "Owner's phone number",
      "kind": "trap",
      "reaction": "Hold on, hold on. No calls involved."
     },
     {
      "text": "IP address, found via DNS lookup",
      "kind": "correct",
      "reaction": "Yay, that clicks! dNS is internet's phonebook."
     },
     {
      "text": "Wi-Fi password of website",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Your Wi-Fi is local hop only."
     }
    ]
   },
   {
    "id": "internet-2",
    "concept": "Packets",
    "doubt": "Does the page travel to me as one big parcel?",
    "explain": "Data splits into packets routed independently and reassembled.",
    "options": [
     {
      "text": "One single file in a straight line",
      "kind": "trap",
      "reaction": "Hmm, wait — that doesn't fit. Data is chopped and routed."
     },
     {
      "text": "Packets routed across networks, reassembled",
      "kind": "correct",
      "reaction": "Ooh, I get it now! chopped, routed, rebuilt. Robust."
     },
     {
      "text": "Radio waves directly from website",
      "kind": "partial",
      "reaction": "Almost, almost! Many hops: Wi-Fi, ISP, backbone…"
     }
    ]
   },
   {
    "id": "internet-3",
    "concept": "Server",
    "doubt": "Where does a website actually live? In the sky-cloud?",
    "explain": "Websites are served by servers; cloud is rented computers.",
    "options": [
     {
      "text": "Inside my phone app",
      "kind": "partial",
      "reaction": "Hmm, half-right… App displays; content served from servers."
     },
     {
      "text": "On servers that respond to requests",
      "kind": "correct",
      "reaction": "Yes yes yes! client asks, server responds."
     },
     {
      "text": "In the cloud, literally sky",
      "kind": "trap",
      "reaction": "But teacher, think again: Cloud = someone else's computers in data centres."
     }
    ]
   },
   {
    "id": "internet-4",
    "concept": "HTTPS",
    "doubt": "That little padlock, HTTPS — it means the site is honest, right?",
    "explain": "HTTPS encrypts connection; it doesn't vouch for honesty.",
    "options": [
     {
      "text": "Website is honest/trustworthy",
      "kind": "trap",
      "reaction": "Nooo, that can't be right. Scam sites can have HTTPS too."
     },
     {
      "text": "Connection encrypted between you and site",
      "kind": "correct",
      "reaction": "Ohhh, that makes sense! privacy of pipe, not virtue of site."
     },
     {
      "text": "No viruses possible",
      "kind": "partial",
      "reaction": "Close, but not full marks. Encryption ≠ safety of content."
     }
    ]
   },
   {
    "id": "internet-5",
    "concept": "Wi-Fi vs internet",
    "doubt": "Wi-Fi says connected, but nothing loads. Is my phone lying to me?",
    "explain": "Wi-Fi is local link; internet is connectivity beyond your router/ISP.",
    "options": [
     {
      "text": "Impossible, same thing",
      "kind": "trap",
      "reaction": "Hold on, hold on. Happens all the time!"
     },
     {
      "text": "Yes — local network up, upstream link down",
      "kind": "correct",
      "reaction": "Got it, teacher! wi-Fi is local; internet is beyond router."
     },
     {
      "text": "Phone is lying",
      "kind": "partial",
      "reaction": "Sort of? Let me think. Icons show different layers."
     }
    ]
   }
  ]
 }
};

function startSession(topicId) {
  const topic = TOPICS[topicId];
  if (!topic) throw new Error("unknown topic " + topicId);
  return { topicId, index: 0, answers: [], done: false };
}
function currentDoubt(state) {
  const topic = TOPICS[state.topicId];
  return state.index < topic.doubts.length ? topic.doubts[state.index] : null;
}
// Answer current doubt by option index. Returns reaction + updated state (immutable-ish).
function answerDoubt(state, optionIndex) {
  const topic = TOPICS[state.topicId];
  const doubt = currentDoubt(state);
  if (!doubt) throw new Error("session already done");
  const option = doubt.options[optionIndex];
  if (!option) throw new Error("bad option " + optionIndex);
  const stars = option.kind === "correct" ? 2 : option.kind === "partial" ? 1 : 0;
  const record = { doubtId: doubt.id, concept: doubt.concept, kind: option.kind, stars,
                   misconception: option.kind === "trap" };
  const answers = state.answers.concat([record]);
  const nextIndex = state.index + 1;
  return { state: { topicId: state.topicId, index: nextIndex, answers, done: nextIndex >= topic.doubts.length },
           doubt, option, stars, reaction: option.reaction, explain: doubt.explain };
}
function scoreSession(state) {
  const topic = TOPICS[state.topicId];
  const total = topic.doubts.length;
  const stars = state.answers.reduce((s,a)=>s+a.stars,0);
  const maxStars = total*2;
  const correct = state.answers.filter(a=>a.kind==="correct").length;
  const partial = state.answers.filter(a=>a.kind==="partial").length;
  const traps = state.answers.filter(a=>a.kind==="trap").length;
  const coverage = Math.round(100*(correct + 0.5*partial)/total);
  const misconceptionScore = Math.round(100*(1 - traps/total));
  const clarity = Math.round(100*stars/maxStars);
  const overall = Math.round(coverage*0.45 + misconceptionScore*0.3 + clarity*0.25);
  const weak = state.answers.filter(a=>a.kind!=="correct").map(a=>a.concept);
  const strong = state.answers.filter(a=>a.kind==="correct").map(a=>a.concept);
  return { total, answered: state.answers.length, stars, maxStars, correct, partial, traps,
           scores:{coverage, clarity, misconceptions:misconceptionScore, overall}, weak, strong };
}
function grade(overall){
  if(overall>=85) return "Doubt-clearing star";
  if(overall>=70) return "Solid teacher";
  if(overall>=50) return "Getting there";
  if(overall>=30) return "Shaky — reteach the weak spots";
  return "Student still confused";
}
// Eval: question-bank coverage + scoring bands via simulated answer paths.
// Honest scope: measures bank completeness and rubric behaviour, not LLM quality.
function simulate(topicId, pickKind){
  let s = startSession(topicId);
  while(!s.done){
    const d = currentDoubt(s);
    let idx = d.options.findIndex(o=>o.kind===pickKind);
    if(idx<0) idx = 0;
    s = answerDoubt(s, idx).state;
  }
  return scoreSession(s);
}
function runEval(){
  const rows = Object.keys(TOPICS).map(id=>{
    const t = TOPICS[id];
    const bankOk = t.doubts.length>=4 && t.doubts.every(d=>
      d.options.length===3 && d.options.filter(o=>o.kind==="correct").length===1 &&
      d.options.some(o=>o.kind==="trap") && d.explain.length>10 && d.doubt.length>10);
    const allCorrect = simulate(id,"correct").scores.overall;
    const allTrap = simulate(id,"trap").scores.overall;
    const allPartial = simulate(id,"partial").scores.overall;
    const pass = bankOk && allCorrect>=85 && allTrap<=30 && allPartial>allTrap && allPartial<allCorrect;
    return {topic:id, doubts:t.doubts.length, bankOk, allCorrect, allPartial, allTrap, pass};
  });
  return {rows, passed:rows.filter(r=>r.pass).length, total:rows.length,
          totalDoubts: rows.reduce((s,r)=>s+r.doubts,0)};
}
const api = { TOPICS, startSession, currentDoubt, answerDoubt, scoreSession, grade, simulate, runEval };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.TeachBack = api;
})();
