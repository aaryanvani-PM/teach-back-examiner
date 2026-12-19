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
   "personality": "asks 'but why?' five times"
  },
  "intro": "Hi! I'm Meera. I have doubts about plants. Clear them one by one — tap the best answer.",
  "doubts": [
   {
    "id": "photosynthesis-1",
    "concept": "Food source",
    "doubt": "Wait — plants eat food from the soil through roots, right?",
    "explain": "Plants make glucose in leaves. Roots absorb water and minerals, not ready-made food.",
    "options": [
     {
      "text": "Yes, roots absorb ready-made food from soil",
      "kind": "trap",
      "reaction": "But then why doesn't the soil in a pot shrink as the plant grows?"
     },
     {
      "text": "No — leaves make food; roots absorb water and minerals",
      "kind": "correct",
      "reaction": "Oh! So soil is not the food. That changes everything."
     },
     {
      "text": "Half from soil, half from leaves",
      "kind": "partial",
      "reaction": "Close, but the food-making part is only in the leaves."
     }
    ]
   },
   {
    "id": "photosynthesis-2",
    "concept": "Mass from air",
    "doubt": "A huge tree weighs tonnes. Did all that mass come out of the ground?",
    "explain": "Most plant dry mass is carbon captured from CO2 in air.",
    "options": [
     {
      "text": "Yes, from soil and water only",
      "kind": "trap",
      "reaction": "Hmm, a famous experiment showed soil weight barely changed while the tree gained kilos."
     },
     {
      "text": "Mostly from carbon dioxide in the air",
      "kind": "correct",
      "reaction": "The tree is built from air?! Mind blown."
     },
     {
      "text": "From sunlight turning into wood",
      "kind": "partial",
      "reaction": "Sunlight gives energy, but the building material is carbon from CO2."
     }
    ]
   },
   {
    "id": "photosynthesis-3",
    "concept": "Energy",
    "doubt": "What powers the food-making?",
    "explain": "Chlorophyll captures light energy to build glucose from CO2 and water.",
    "options": [
     {
      "text": "Sunlight captured by chlorophyll",
      "kind": "correct",
      "reaction": "So chlorophyll is like a solar panel. Got it."
     },
     {
      "text": "Heat from the sun cooks the leaves",
      "kind": "trap",
      "reaction": "Cooking? Then a hot dark room would work — it doesn't."
     },
     {
      "text": "Water alone powers it",
      "kind": "partial",
      "reaction": "Water is an ingredient, sunlight is the energy."
     }
    ]
   },
   {
    "id": "photosynthesis-4",
    "concept": "Oxygen",
    "doubt": "Why do plants release oxygen — for us to breathe?",
    "explain": "Oxygen released in photosynthesis comes from water, as a by-product.",
    "options": [
     {
      "text": "Yes, plants make oxygen for humans",
      "kind": "trap",
      "reaction": "Plants existed long before humans. It must be a leftover."
     },
     {
      "text": "Oxygen is a by-product of splitting water",
      "kind": "correct",
      "reaction": "A waste product for them, life for us. Nice."
     },
     {
      "text": "Oxygen comes from the soil",
      "kind": "partial",
      "reaction": "No — it comes from water molecules split in the leaf."
     }
    ]
   },
   {
    "id": "photosynthesis-5",
    "concept": "Night",
    "doubt": "At night, does photosynthesis continue?",
    "explain": "Photosynthesis needs light. Respiration happens day and night.",
    "options": [
     {
      "text": "Yes, leaves store sunlight and continue",
      "kind": "trap",
      "reaction": "Stored energy is used for growth, but photosynthesis needs light."
     },
     {
      "text": "No — it stops without light; plant respires day and night",
      "kind": "correct",
      "reaction": "So plants also breathe like us, all the time."
     },
     {
      "text": "Plants sleep and do nothing at night",
      "kind": "partial",
      "reaction": "They still respire and grow at night."
     }
    ]
   }
  ]
 },
 "compound": {
  "title": "Compound Interest",
  "tagline": "Why starting early beats starting big",
  "student": {
   "name": "Arjun, 16",
   "personality": "saving pocket money, impatient"
  },
  "intro": "I'm Arjun. Everyone says 'start early'. I have doubts. Clear them?",
  "doubts": [
   {
    "id": "compound-1",
    "concept": "Meaning",
    "doubt": "Compound interest means…?",
    "explain": "Compound interest earns returns on principal plus past returns.",
    "options": [
     {
      "text": "Interest only on my original money",
      "kind": "trap",
      "reaction": "That's simple interest. Compound must be different."
     },
     {
      "text": "Interest on interest — growth earns growth",
      "kind": "correct",
      "reaction": "Snowball! Now the word makes sense."
     },
     {
      "text": "Interest the bank compounds daily only",
      "kind": "partial",
      "reaction": "Frequency matters, but the core is interest on interest."
     }
    ]
   },
   {
    "id": "compound-2",
    "concept": "Shape",
    "doubt": "Does money grow in a straight line?",
    "explain": "Compounding is exponential, not linear.",
    "options": [
     {
      "text": "Yes, same amount every year",
      "kind": "trap",
      "reaction": "Then why does the graph curve up so steeply later?"
     },
     {
      "text": "No — it curves up, faster over time",
      "kind": "correct",
      "reaction": "Exponential. The later years do the heavy lifting."
     },
     {
      "text": "It grows fast first, then slows",
      "kind": "partial",
      "reaction": "Reverse: slow start, faster later."
     }
    ]
   },
   {
    "id": "compound-3",
    "concept": "Early start",
    "doubt": "Why does starting 10 years early matter so much?",
    "explain": "Extra years add compounding cycles that later money cannot easily buy back.",
    "options": [
     {
      "text": "More years for the snowball to roll",
      "kind": "correct",
      "reaction": "Time is the multiplier, not just amount."
     },
     {
      "text": "Banks reward young customers",
      "kind": "trap",
      "reaction": "No special reward — it's just more compounding cycles."
     },
     {
      "text": "Inflation is lower when young",
      "kind": "partial",
      "reaction": "Inflation hits everyone; time is the edge."
     }
    ]
   },
   {
    "id": "compound-4",
    "concept": "Guarantee",
    "doubt": "Is compound growth guaranteed in stocks?",
    "explain": "Compounding is math; market returns are not guaranteed.",
    "options": [
     {
      "text": "Yes, markets always compound up",
      "kind": "trap",
      "reaction": "Markets fall too. Guaranteed is a red flag word."
     },
     {
      "text": "No — returns vary; compounding works on whatever returns come",
      "kind": "correct",
      "reaction": "So the math compounds, the market doesn't promise."
     },
     {
      "text": "Guaranteed if you wait 1 year",
      "kind": "partial",
      "reaction": "No time period guarantees market returns."
     }
    ]
   },
   {
    "id": "compound-5",
    "concept": "Example",
    "doubt": "₹10,000 at 10% for 2 years compound = ?",
    "explain": "10,000 → 11,000 → 12,100. The extra ₹100 is interest on interest.",
    "options": [
     {
      "text": "₹12,000",
      "kind": "trap",
      "reaction": "That's simple interest: 1,000 + 1,000."
     },
     {
      "text": "₹12,100",
      "kind": "correct",
      "reaction": "Year 2 earns 10% on 11,000. That extra 100 is the point."
     },
     {
      "text": "₹12,500",
      "kind": "partial",
      "reaction": "Too high — check: 10,000 → 11,000 → 12,100."
     }
    ]
   }
  ]
 },
 "upi": {
  "title": "How UPI Works",
  "tagline": "Where does QR money actually go?",
  "student": {
   "name": "Kabir, 14",
   "personality": "scans every QR he sees"
  },
  "intro": "I'm Kabir. I scan QR codes daily but have no idea where money goes. Doubts?",
  "doubts": [
   {
    "id": "upi-1",
    "concept": "Wallet myth",
    "doubt": "Is my money stored inside GPay/PhonePe like a wallet?",
    "explain": "UPI apps are interfaces. Money moves directly between bank accounts.",
    "options": [
     {
      "text": "Yes, balance sits in the app",
      "kind": "trap",
      "reaction": "But my bank balance changes instantly…"
     },
     {
      "text": "No — apps are interfaces; money moves bank to bank",
      "kind": "correct",
      "reaction": "So the app is a remote control for my bank."
     },
     {
      "text": "Half in app, half in bank",
      "kind": "partial",
      "reaction": "No storage in the app for UPI payments."
     }
    ]
   },
   {
    "id": "upi-2",
    "concept": "QR code",
    "doubt": "What's inside a shop's QR code?",
    "explain": "QR encodes a UPI ID (VPA), sometimes amount/note.",
    "options": [
     {
      "text": "Money stored in the code",
      "kind": "trap",
      "reaction": "A printed sticker can't hold money."
     },
     {
      "text": "The receiver's UPI ID / payment address",
      "kind": "correct",
      "reaction": "Just information — like a name tag for the account."
     },
     {
      "text": "The shop's bank password",
      "kind": "partial",
      "reaction": "Never passwords — just a payment address."
     }
    ]
   },
   {
    "id": "upi-3",
    "concept": "Middle switch",
    "doubt": "Who routes the payment between banks?",
    "explain": "NPCI operates the UPI switch connecting payer and payee banks.",
    "options": [
     {
      "text": "The phone company",
      "kind": "trap",
      "reaction": "Telecom carries data, doesn't settle money."
     },
     {
      "text": "NPCI's central switch",
      "kind": "correct",
      "reaction": "One switch for all banks — that's the magic."
     },
     {
      "text": "Google/Meta servers settle it",
      "kind": "partial",
      "reaction": "Apps initiate; NPCI switch routes between banks."
     }
    ]
   },
   {
    "id": "upi-4",
    "concept": "PIN",
    "doubt": "Why enter a PIN? What does it do?",
    "explain": "UPI PIN authorises your bank to debit your account.",
    "options": [
     {
      "text": "It unlocks the app only",
      "kind": "partial",
      "reaction": "App lock is separate; PIN authorises the debit."
     },
     {
      "text": "It authorises my bank to debit my account",
      "kind": "correct",
      "reaction": "PIN = my signature to my bank."
     },
     {
      "text": "It tells the shop the amount",
      "kind": "trap",
      "reaction": "Amount is already on screen before PIN."
     }
    ]
   },
   {
    "id": "upi-5",
    "concept": "Speed/cost",
    "doubt": "How fast, and is it free forever for everyone?",
    "explain": "UPI settles in seconds, 24×7. User-free ≠ cost-free system.",
    "options": [
     {
      "text": "Instant 24×7; free for users, system costs exist",
      "kind": "correct",
      "reaction": "Fast for me, someone still runs the rails."
     },
     {
      "text": "Next working day like cheques",
      "kind": "trap",
      "reaction": "It settles in seconds, even midnight."
     },
     {
      "text": "Completely free, nobody pays anything",
      "kind": "partial",
      "reaction": "Users pay ~nothing; banks/NPCI bear costs."
     }
    ]
   }
  ]
 },
 "sky": {
  "title": "Why the Sky Is Blue",
  "tagline": "And why sunsets turn red",
  "student": {
   "name": "Sana, 11",
   "personality": "stares out of train windows"
  },
  "intro": "I'm Sana. The sky confuses me daily. Clear my doubts?",
  "doubts": [
   {
    "id": "sky-1",
    "concept": "Ocean myth",
    "doubt": "Sky is blue because it reflects the ocean, right?",
    "explain": "Rayleigh scattering by air molecules makes the sky blue.",
    "options": [
     {
      "text": "Yes, ocean reflection",
      "kind": "trap",
      "reaction": "Then why is sky blue over a desert?"
     },
     {
      "text": "No — air molecules scatter blue sunlight",
      "kind": "correct",
      "reaction": "Scattering! Not reflection."
     },
     {
      "text": "Blue paint-like gas in air",
      "kind": "partial",
      "reaction": "Air isn't coloured; it scatters light."
     }
    ]
   },
   {
    "id": "sky-2",
    "concept": "Sunlight",
    "doubt": "What colour is sunlight really?",
    "explain": "Sunlight is white light containing all visible colours.",
    "options": [
     {
      "text": "Blue",
      "kind": "trap",
      "reaction": "Then white shirts would look blue at noon."
     },
     {
      "text": "White — a mix of all colours",
      "kind": "correct",
      "reaction": "All colours mixed look white."
     },
     {
      "text": "Yellow only",
      "kind": "partial",
      "reaction": "Sun looks yellowish; light contains full spectrum."
     }
    ]
   },
   {
    "id": "sky-3",
    "concept": "Why blue",
    "doubt": "Why blue, not green or red?",
    "explain": "Shorter blue wavelengths scatter far more than red.",
    "options": [
     {
      "text": "Blue has short wavelength, scatters most",
      "kind": "correct",
      "reaction": "Short waves scatter more. Physics, not preference."
     },
     {
      "text": "Our eyes prefer blue",
      "kind": "partial",
      "reaction": "Eyes detect it; scattering causes it."
     },
     {
      "text": "Oxygen is blue",
      "kind": "trap",
      "reaction": "Oxygen gas is colourless."
     }
    ]
   },
   {
    "id": "sky-4",
    "concept": "Whole sky",
    "doubt": "Why is the whole sky blue, not just near sun?",
    "explain": "Scattered blue arrives from every direction.",
    "options": [
     {
      "text": "Scattered blue reaches eyes from all directions",
      "kind": "correct",
      "reaction": "Blue light bounces everywhere overhead."
     },
     {
      "text": "Sky is a blue dome",
      "kind": "trap",
      "reaction": "No dome — it's scattered light."
     },
     {
      "text": "Clouds spread blue colour",
      "kind": "partial",
      "reaction": "Clear sky is blue without clouds."
     }
    ]
   },
   {
    "id": "sky-5",
    "concept": "Sunset",
    "doubt": "Then why are sunsets red?",
    "explain": "At sunset light travels more atmosphere; blue is scattered out, red/orange remain.",
    "options": [
     {
      "text": "Sun cools down in evening",
      "kind": "trap",
      "reaction": "Sun doesn't cool daily."
     },
     {
      "text": "Longer path: blue scattered away, red remains",
      "kind": "correct",
      "reaction": "Same physics, longer journey."
     },
     {
      "text": "Dust turns red at sunset",
      "kind": "partial",
      "reaction": "Dust can deepen colour; path length is main cause."
     }
    ]
   }
  ]
 },
 "inflation": {
  "title": "Inflation",
  "tagline": "Why ₹100 buys less every year",
  "student": {
   "name": "Rohan, 17",
   "personality": "noticed chai prices rising"
  },
  "intro": "I'm Rohan. Chai was ₹10, now ₹20. I have inflation doubts.",
  "doubts": [
   {
    "id": "inflation-1",
    "concept": "Meaning",
    "doubt": "Inflation means…?",
    "explain": "Inflation is a general rise in prices, eroding purchasing power.",
    "options": [
     {
      "text": "One item, like petrol, got costly",
      "kind": "trap",
      "reaction": "One price ≠ general price level."
     },
     {
      "text": "General prices rise; purchasing power falls",
      "kind": "correct",
      "reaction": "Money buys less overall. That's it."
     },
     {
      "text": "Money becomes physically smaller",
      "kind": "partial",
      "reaction": "Value shrinks, notes don't."
     }
    ]
   },
   {
    "id": "inflation-2",
    "concept": "Cause",
    "doubt": "Only money printing causes inflation?",
    "explain": "Causes include money supply, demand, supply shocks and costs.",
    "options": [
     {
      "text": "Yes, only printing",
      "kind": "trap",
      "reaction": "Oil shock or supply shortage can also push prices."
     },
     {
      "text": "No — demand, supply shocks, costs also matter",
      "kind": "correct",
      "reaction": "Many causes, one result: prices up."
     },
     {
      "text": "Only greedy shopkeepers",
      "kind": "partial",
      "reaction": "Individual pricing isn't macro inflation."
     }
    ]
   },
   {
    "id": "inflation-3",
    "concept": "Measure",
    "doubt": "How is inflation measured?",
    "explain": "CPI tracks a basket of consumer goods and services.",
    "options": [
     {
      "text": "By chai price alone",
      "kind": "trap",
      "reaction": "One item is too narrow."
     },
     {
      "text": "Basket of goods/services — CPI",
      "kind": "correct",
      "reaction": "A basket, tracked over time."
     },
     {
      "text": "By gold price",
      "kind": "partial",
      "reaction": "Gold is one asset, not consumer basket."
     }
    ]
   },
   {
    "id": "inflation-4",
    "concept": "Real return",
    "doubt": "FD 7%, inflation 6%. Real gain?",
    "explain": "Real return ≈ nominal return − inflation.",
    "options": [
     {
      "text": "7% richer",
      "kind": "trap",
      "reaction": "Prices ate most of it."
     },
     {
      "text": "About 1% in purchasing power",
      "kind": "correct",
      "reaction": "Real return = nominal minus inflation, roughly."
     },
     {
      "text": "13% total",
      "kind": "partial",
      "reaction": "Add? No — subtract inflation."
     }
    ]
   },
   {
    "id": "inflation-5",
    "concept": "Salary fix",
    "doubt": "Double everyone's salary overnight — inflation solved?",
    "explain": "Nominal income up ≠ real purchasing power up if prices follow.",
    "options": [
     {
      "text": "Yes, everyone richer",
      "kind": "trap",
      "reaction": "If demand doubles, prices chase it up."
     },
     {
      "text": "No — prices would likely rise too",
      "kind": "correct",
      "reaction": "More money chasing same goods."
     },
     {
      "text": "Only shopkeepers benefit",
      "kind": "partial",
      "reaction": "Broader: purchasing power doesn't double."
     }
    ]
   }
  ]
 },
 "gravity": {
  "title": "Gravity",
  "tagline": "Why we fall, why Moon doesn't",
  "student": {
   "name": "Ira, 13",
   "personality": "drops things to test them"
  },
  "intro": "I'm Ira. Gravity doubts — and I will drop a pen to verify.",
  "doubts": [
   {
    "id": "gravity-1",
    "concept": "What it is",
    "doubt": "Gravity is…?",
    "explain": "Gravity is attraction between masses.",
    "options": [
     {
      "text": "Earth's magnetism pulling us",
      "kind": "trap",
      "reaction": "Magnets don't pull wooden pens like that."
     },
     {
      "text": "Mass attracting mass; Earth pulls us toward centre",
      "kind": "correct",
      "reaction": "Everything with mass attracts."
     },
     {
      "text": "Air pressure pushing us down",
      "kind": "partial",
      "reaction": "Air pressure is real but not gravity."
     }
    ]
   },
   {
    "id": "gravity-2",
    "concept": "Moon",
    "doubt": "Why doesn't Moon fall into Earth?",
    "explain": "Orbit is continuous free-fall with sideways velocity.",
    "options": [
     {
      "text": "No gravity in space",
      "kind": "trap",
      "reaction": "There is gravity — Moon is held by it."
     },
     {
      "text": "It falls toward Earth but moves sideways fast — orbit",
      "kind": "correct",
      "reaction": "Falling around Earth forever. Beautiful."
     },
     {
      "text": "Moon is too light to fall",
      "kind": "partial",
      "reaction": "Mass affects force, orbit is about velocity."
     }
    ]
   },
   {
    "id": "gravity-3",
    "concept": "Weightlessness",
    "doubt": "Astronauts float because…?",
    "explain": "Weightlessness in orbit is free-fall, not no gravity.",
    "options": [
     {
      "text": "Zero gravity in orbit",
      "kind": "trap",
      "reaction": "Gravity at ISS is ~90% of surface."
     },
     {
      "text": "They're in continuous free-fall around Earth",
      "kind": "correct",
      "reaction": "Falling together with their station."
     },
     {
      "text": "No air to hold them down",
      "kind": "partial",
      "reaction": "Air isn't what holds us down."
     }
    ]
   },
   {
    "id": "gravity-4",
    "concept": "Heavy vs light",
    "doubt": "Heavy ball falls faster than light ball (no air)?",
    "explain": "Without air resistance, objects fall with same acceleration.",
    "options": [
     {
      "text": "Heavy falls much faster",
      "kind": "trap",
      "reaction": "Galileo/Apollo hammer-feather says no."
     },
     {
      "text": "Same acceleration without air resistance",
      "kind": "correct",
      "reaction": "Mass cancels out in free-fall."
     },
     {
      "text": "Light falls faster",
      "kind": "partial",
      "reaction": "In air, shape/resistance matters."
     }
    ]
   },
   {
    "id": "gravity-5",
    "concept": "Tides",
    "doubt": "What mainly causes ocean tides?",
    "explain": "Tides are mainly Moon's gravitational pull on oceans.",
    "options": [
     {
      "text": "Wind pushing water daily",
      "kind": "trap",
      "reaction": "Wind makes waves, not regular tides."
     },
     {
      "text": "Moon's gravity pulling oceans",
      "kind": "correct",
      "reaction": "Moon's pull, plus Earth's rotation."
     },
     {
      "text": "Earth spinning sloshing water",
      "kind": "partial",
      "reaction": "Rotation moves coasts through tidal bulges."
     }
    ]
   }
  ]
 },
 "vaccines": {
  "title": "How Vaccines Work",
  "tagline": "Training, not magic shield",
  "student": {
   "name": "Dev, 15",
   "personality": "hates injections, loves logic"
  },
  "intro": "I'm Dev. If vaccines work, why do people still get sick? Doubts:",
  "doubts": [
   {
    "id": "vaccines-1",
    "concept": "Mechanism",
    "doubt": "A vaccine mainly…?",
    "explain": "Vaccines train immune memory safely before real infection.",
    "options": [
     {
      "text": "Kills germs already in body like antibiotic",
      "kind": "trap",
      "reaction": "That's treatment; vaccine is training before."
     },
     {
      "text": "Trains immune system to recognise a germ",
      "kind": "correct",
      "reaction": "Practice drill before real match."
     },
     {
      "text": "Adds vitamins to fight disease",
      "kind": "partial",
      "reaction": "Not nutrition — immune memory."
     }
    ]
   },
   {
    "id": "vaccines-2",
    "concept": "Still sick",
    "doubt": "Vaccinated person got flu. Vaccine failed?",
    "explain": "Vaccines reduce probability and severity; none is absolute.",
    "options": [
     {
      "text": "Yes, totally useless",
      "kind": "trap",
      "reaction": "Severity and risk matter, not only infection."
     },
     {
      "text": "Protection reduces risk/severity, not 100% forcefield",
      "kind": "correct",
      "reaction": "Seatbelt logic: reduces harm."
     },
     {
      "text": "They got sick because of vaccine germs always",
      "kind": "partial",
      "reaction": "Most vaccines can't cause the disease."
     }
    ]
   },
   {
    "id": "vaccines-3",
    "concept": "Herd",
    "doubt": "Why vaccinate if I'm healthy?",
    "explain": "High coverage slows transmission and protects vulnerable people.",
    "options": [
     {
      "text": "Only personal benefit matters",
      "kind": "partial",
      "reaction": "Also protects those who can't be vaccinated."
     },
     {
      "text": "Slows spread, protects vulnerable people",
      "kind": "correct",
      "reaction": "Community shield effect."
     },
     {
      "text": "No reason at all",
      "kind": "trap",
      "reaction": "Outbreaks return when coverage drops."
     }
    ]
   },
   {
    "id": "vaccines-4",
    "concept": "Side effects",
    "doubt": "Fever after vaccine means…?",
    "explain": "Mild fever/soreness often signals immune activation.",
    "options": [
     {
      "text": "Vaccine gave me the disease",
      "kind": "trap",
      "reaction": "Fever can be immune response, not disease."
     },
     {
      "text": "Immune system responding; usually mild/short",
      "kind": "correct",
      "reaction": "Training soreness, like after workout."
     },
     {
      "text": "Allergy in everyone",
      "kind": "partial",
      "reaction": "Serious allergy is rare; mild fever common."
     }
    ]
   },
   {
    "id": "vaccines-5",
    "concept": "Antibiotics",
    "doubt": "Antibiotics cure viral flu?",
    "explain": "Antibiotics treat bacterial infections, not viral ones.",
    "options": [
     {
      "text": "Yes, stronger is better",
      "kind": "trap",
      "reaction": "Antibiotics target bacteria, not viruses."
     },
     {
      "text": "No — antibiotics work on bacteria",
      "kind": "correct",
      "reaction": "Wrong tool for viruses; misuse breeds resistance."
     },
     {
      "text": "Only injectable ones",
      "kind": "partial",
      "reaction": "Route doesn't change target."
     }
    ]
   }
  ]
 },
 "internet": {
  "title": "How the Internet Works",
  "tagline": "What happens when you tap a link?",
  "student": {
   "name": "Anaya, 14",
   "personality": "lives on Wi-Fi, curious"
  },
  "intro": "I'm Anaya. I tap a link and a page appears. How? Doubts:",
  "doubts": [
   {
    "id": "internet-1",
    "concept": "DNS",
    "doubt": "First, phone needs website's…?",
    "explain": "DNS translates domain names to IP addresses.",
    "options": [
     {
      "text": "Owner's phone number",
      "kind": "trap",
      "reaction": "No calls involved."
     },
     {
      "text": "IP address, found via DNS lookup",
      "kind": "correct",
      "reaction": "DNS is internet's phonebook."
     },
     {
      "text": "Wi-Fi password of website",
      "kind": "partial",
      "reaction": "Your Wi-Fi is local hop only."
     }
    ]
   },
   {
    "id": "internet-2",
    "concept": "Packets",
    "doubt": "Page travels as…?",
    "explain": "Data splits into packets routed independently and reassembled.",
    "options": [
     {
      "text": "One single file in a straight line",
      "kind": "trap",
      "reaction": "Data is chopped and routed."
     },
     {
      "text": "Packets routed across networks, reassembled",
      "kind": "correct",
      "reaction": "Chopped, routed, rebuilt. Robust."
     },
     {
      "text": "Radio waves directly from website",
      "kind": "partial",
      "reaction": "Many hops: Wi-Fi, ISP, backbone…"
     }
    ]
   },
   {
    "id": "internet-3",
    "concept": "Server",
    "doubt": "Website lives…?",
    "explain": "Websites are served by servers; cloud is rented computers.",
    "options": [
     {
      "text": "Inside my phone app",
      "kind": "partial",
      "reaction": "App displays; content served from servers."
     },
     {
      "text": "On servers that respond to requests",
      "kind": "correct",
      "reaction": "Client asks, server responds."
     },
     {
      "text": "In the cloud, literally sky",
      "kind": "trap",
      "reaction": "Cloud = someone else's computers in data centres."
     }
    ]
   },
   {
    "id": "internet-4",
    "concept": "HTTPS",
    "doubt": "HTTPS padlock means…?",
    "explain": "HTTPS encrypts connection; it doesn't vouch for honesty.",
    "options": [
     {
      "text": "Website is honest/trustworthy",
      "kind": "trap",
      "reaction": "Scam sites can have HTTPS too."
     },
     {
      "text": "Connection encrypted between you and site",
      "kind": "correct",
      "reaction": "Privacy of pipe, not virtue of site."
     },
     {
      "text": "No viruses possible",
      "kind": "partial",
      "reaction": "Encryption ≠ safety of content."
     }
    ]
   },
   {
    "id": "internet-5",
    "concept": "Wi-Fi vs internet",
    "doubt": "Wi-Fi connected but no internet. Possible?",
    "explain": "Wi-Fi is local link; internet is connectivity beyond your router/ISP.",
    "options": [
     {
      "text": "Impossible, same thing",
      "kind": "trap",
      "reaction": "Happens all the time!"
     },
     {
      "text": "Yes — local network up, upstream link down",
      "kind": "correct",
      "reaction": "Wi-Fi is local; internet is beyond router."
     },
     {
      "text": "Phone is lying",
      "kind": "partial",
      "reaction": "Icons show different layers."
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
