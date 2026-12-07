// RashanPak — Monthly Ration Price Checker (UX Concept).
// IMPORTANT: every person, value, shop price and date below
// is SAMPLE data invented for this UX concept demo, EXCEPT
// the PBS prices (Sensitive Price Indicator, week ended
// 3 Dec 2026) and the Utility Stores rates (July 2026
// notification), which are stated as real facts. Always
// check the live prices with PBS / the Utility Stores
// Corporation before you act on them.

// PERSONA: Fatima Bibi, 45, Peshawar — cooks for a family
// of 6. Illustrative proto-persona — a design hypothesis,
// not an interviewed participant.
var PERSONA = { name: "Fatima Bibi", age: 45, city: "Peshawar",
  household: 6,
  story: "Cooks for a family of 6 in Peshawar — the atta bag costs more every month and nobody knows the real price before the shop names one.",
  caption: "Illustrative proto-persona — a design hypothesis, not an interviewed participant." };

// PBS — Sensitive Price Indicator, week ended 3 Dec 2026,
// national averages. 51 items, 50 markets, 17 cities.
// SPI overall -0.26% on the week, +9.91% year on year.
// Wheat flour 20kg bag Rs 3,271.33, up 52.81% YoY (was
// Rs 2,140.73 a year ago). Sugar Rs 138.85/kg, DOWN
// 24.41% YoY. Cooking oil 5L tin Rs 3,131.41; vegetable
// ghee 2.5kg tin Rs 1,602.98. Rice basmati broken
// Rs 218.24/kg; IRRI-6/9 Rs 154.40/kg. Live chicken
// Rs 454.07/kg (+32.75% YoY, was Rs 342.04); eggs
// Rs 329.33/dozen; onions Rs 119.61/kg; tomatoes
// Rs 110.31/kg; potatoes Rs 63.25/kg; garlic
// Rs 429.42/kg.
var SPI = { weekEnded: "3 Dec 2026", weekChange: -0.26,
  yoyChange: 9.91, items: 51, markets: 50, cities: 17,
  source: "PBS Sensitive Price Indicator, week ended 3 Dec 2026" };

// ITEMS — the PBS national average is the price per unit
// shown. yearAgo is the same unit a year ago (where the
// brief gives it); yoyPct is the year-on-year change in
// percent (negative means the price fell).
var ITEMS = [
  { id: "atta", name: "Wheat flour", unit: "20kg bag",
    pbsPrice: 3271.33, pbsLabel: "Rs 3,271.33",
    yearAgo: 2140.73, yoyPct: 52.81,
    note: "up 52.81% in a year — was Rs 2,140.73 a year ago" },
  { id: "sugar", name: "Sugar", unit: "kg",
    pbsPrice: 138.85, pbsLabel: "Rs 138.85",
    yearAgo: 183.69, yoyPct: -24.41,
    note: "DOWN 24.41% in a year — shops still charging old high prices is a trap" },
  { id: "oil", name: "Cooking oil", unit: "5L tin",
    pbsPrice: 3131.41, pbsLabel: "Rs 3,131.41",
    yearAgo: null, yoyPct: null,
    note: "5-litre tin — the cooking-oil staple" },
  { id: "ghee", name: "Vegetable ghee", unit: "2.5kg tin",
    pbsPrice: 1602.98, pbsLabel: "Rs 1,602.98",
    yearAgo: null, yoyPct: null,
    note: "2.5 kg tin — the ghee staple" },
  { id: "rice-basmati", name: "Rice, basmati broken", unit: "kg",
    pbsPrice: 218.24, pbsLabel: "Rs 218.24",
    yearAgo: null, yoyPct: null,
    note: "basmati broken — the everyday rice" },
  { id: "rice-irri", name: "Rice, IRRI-6/9", unit: "kg",
    pbsPrice: 154.40, pbsLabel: "Rs 154.40",
    yearAgo: null, yoyPct: null,
    note: "IRRI-6/9 — the cheaper rice" },
  { id: "chicken", name: "Live chicken", unit: "kg",
    pbsPrice: 454.07, pbsLabel: "Rs 454.07",
    yearAgo: 342.04, yoyPct: 32.75,
    note: "up 32.75% in a year — was Rs 342.04 a year ago" },
  { id: "eggs", name: "Eggs", unit: "dozen",
    pbsPrice: 329.33, pbsLabel: "Rs 329.33",
    yearAgo: null, yoyPct: null,
    note: "per dozen" },
  { id: "onions", name: "Onions", unit: "kg",
    pbsPrice: 119.61, pbsLabel: "Rs 119.61",
    yearAgo: null, yoyPct: null,
    note: "per kg" },
  { id: "tomatoes", name: "Tomatoes", unit: "kg",
    pbsPrice: 110.31, pbsLabel: "Rs 110.31",
    yearAgo: null, yoyPct: null,
    note: "per kg" },
  { id: "potatoes", name: "Potatoes", unit: "kg",
    pbsPrice: 63.25, pbsLabel: "Rs 63.25",
    yearAgo: null, yoyPct: null,
    note: "per kg" },
  { id: "garlic", name: "Garlic", unit: "kg",
    pbsPrice: 429.42, pbsLabel: "Rs 429.42",
    yearAgo: null, yoyPct: null,
    note: "per kg" }
];

// USC — Utility Stores Corporation rates, July 2026
// notification. General consumers: atta Rs 64.8/kg,
// sugar Rs 89/kg, ghee Rs 375/kg. BISP families keep the
// old rates: Rs 40/70/300 per kg. Monthly caps for general
// consumers: 20kg atta, 3kg sugar, 3kg ghee. Present these
// as "July 2026 notification — check the current board in
// store" — do NOT present as December-verified.
var USC = { notification: "July 2026",
  note: "July 2026 notification — check the current board in store",
  general: { atta: 64.8, sugar: 89, ghee: 375 },
  bisp: { atta: 40, sugar: 70, ghee: 300 },
  caps: { atta: 20, sugar: 3, ghee: 3 },
  capNote: "Monthly caps for general consumers: 20kg atta, 3kg sugar, 3kg ghee. USC rates apply only at Utility Stores, with CNIC caps." };

// BASKETS — the three SAMPLE monthly baskets. Every line
// is qty x unitPrice, rounded to whole rupees; the totals
// are the canonical figures asserted in test.js.
//   Basket A (Fatima, family of 6, Peshawar): atta 40kg =
//   2 x Rs 3,271.33 = Rs 6,543; rice basmati broken 10kg
//   x Rs 218.24 = Rs 2,182; cooking oil 5L Rs 3,131;
//   ghee 2.5kg Rs 1,603; sugar 5kg x Rs 138.85 = Rs 694;
//   chicken 4kg x Rs 454.07 = Rs 1,816; eggs 2 dozen x
//   Rs 329.33 = Rs 659; onions 5kg x Rs 119.61 = Rs 598;
//   tomatoes 5kg x Rs 110.31 = Rs 552; potatoes 10kg x
//   Rs 63.25 = Rs 633. TOTAL Rs 18,411/month.
//   Basket B (family of 4, Karachi): atta 30kg = 1.5 x
//   3,271.33 = Rs 4,907; rice 8kg x 218.24 = Rs 1,746;
//   oil 5L Rs 3,131; ghee 2.5kg Rs 1,603; sugar 4kg x
//   138.85 = Rs 555; chicken 3kg x 454.07 = Rs 1,362;
//   eggs 1 dozen Rs 329; onions 4kg x 119.61 = Rs 478;
//   tomatoes 4kg x 110.31 = Rs 441; potatoes 8kg x
//   63.25 = Rs 506. TOTAL Rs 15,058.
//   Basket C (Bilal, 28, Rawalpindi, single): atta 10kg
//   = Rs 1,636; rice 3kg x 218.24 = Rs 655; oil 5L tin
//   shared over 2 months = Rs 1,566/month; sugar 2kg x
//   138.85 = Rs 278; chicken 2kg x 454.07 = Rs 908; eggs
//   1 dozen Rs 329; onions 2kg x 119.61 = Rs 239;
//   tomatoes 2kg x 110.31 = Rs 221; potatoes 4kg x
//   63.25 = Rs 253. TOTAL Rs 6,085.
var BASKETS = [
  { id: "A", name: "Fatima — family of 6", city: "Peshawar",
    total: 18411,
    lines: [
      { itemId: "atta", label: "Wheat flour", qty: 2, unit: "20kg bag", unitPrice: 3271.33 },
      { itemId: "rice-basmati", label: "Rice, basmati broken", qty: 10, unit: "kg", unitPrice: 218.24 },
      { itemId: "oil", label: "Cooking oil", qty: 1, unit: "5L tin", unitPrice: 3131.41 },
      { itemId: "ghee", label: "Vegetable ghee", qty: 1, unit: "2.5kg tin", unitPrice: 1602.98 },
      { itemId: "sugar", label: "Sugar", qty: 5, unit: "kg", unitPrice: 138.85 },
      { itemId: "chicken", label: "Live chicken", qty: 4, unit: "kg", unitPrice: 454.07 },
      { itemId: "eggs", label: "Eggs", qty: 2, unit: "dozen", unitPrice: 329.33 },
      { itemId: "onions", label: "Onions", qty: 5, unit: "kg", unitPrice: 119.61 },
      { itemId: "tomatoes", label: "Tomatoes", qty: 5, unit: "kg", unitPrice: 110.31 },
      { itemId: "potatoes", label: "Potatoes", qty: 10, unit: "kg", unitPrice: 63.25 }
    ] },
  { id: "B", name: "Family of 4", city: "Karachi",
    total: 15058,
    lines: [
      { itemId: "atta", label: "Wheat flour", qty: 1.5, unit: "20kg bag", unitPrice: 3271.33 },
      { itemId: "rice-basmati", label: "Rice, basmati broken", qty: 8, unit: "kg", unitPrice: 218.24 },
      { itemId: "oil", label: "Cooking oil", qty: 1, unit: "5L tin", unitPrice: 3131.41 },
      { itemId: "ghee", label: "Vegetable ghee", qty: 1, unit: "2.5kg tin", unitPrice: 1602.98 },
      { itemId: "sugar", label: "Sugar", qty: 4, unit: "kg", unitPrice: 138.85 },
      { itemId: "chicken", label: "Live chicken", qty: 3, unit: "kg", unitPrice: 454.07 },
      { itemId: "eggs", label: "Eggs", qty: 1, unit: "dozen", unitPrice: 329.33 },
      { itemId: "onions", label: "Onions", qty: 4, unit: "kg", unitPrice: 119.61 },
      { itemId: "tomatoes", label: "Tomatoes", qty: 4, unit: "kg", unitPrice: 110.31 },
      { itemId: "potatoes", label: "Potatoes", qty: 8, unit: "kg", unitPrice: 63.25 }
    ] },
  { id: "C", name: "Bilal, 28 — single", city: "Rawalpindi",
    total: 6085,
    lines: [
      { itemId: "atta", label: "Wheat flour", qty: 10, unit: "kg", unitPrice: 3271.33 / 20 },
      { itemId: "rice-basmati", label: "Rice, basmati broken", qty: 3, unit: "kg", unitPrice: 218.24 },
      { itemId: "oil", label: "Cooking oil", qty: 0.5, unit: "5L tin", unitPrice: 3131.41 },
      { itemId: "sugar", label: "Sugar", qty: 2, unit: "kg", unitPrice: 138.85 },
      { itemId: "chicken", label: "Live chicken", qty: 2, unit: "kg", unitPrice: 454.07 },
      { itemId: "eggs", label: "Eggs", qty: 1, unit: "dozen", unitPrice: 329.33 },
      { itemId: "onions", label: "Onions", qty: 2, unit: "kg", unitPrice: 119.61 },
      { itemId: "tomatoes", label: "Tomatoes", qty: 2, unit: "kg", unitPrice: 110.31 },
      { itemId: "potatoes", label: "Potatoes", qty: 4, unit: "kg", unitPrice: 63.25 }
    ] }
];

// YOY — the year-ago comparison for the three items the
// brief gives year-ago prices for, at Fatima's quantities.
//   Atta 40kg: Rs 4,281 a year ago (2 x 2,140.73) vs
//   Rs 6,543 now = Rs 2,262 MORE per month on atta alone.
//   Chicken 4kg: Rs 1,368 a year ago vs Rs 1,816 now =
//   Rs 448 more. Sugar 5kg: Rs 918 a year ago vs Rs 694
//   now = Rs 224 LESS (sugar fell).
var YOY = [
  { itemId: "atta", label: "Wheat flour, 40kg", qtyLabel: "40kg",
    yearAgo: 4281, now: 6543, diff: 2262,
    note: "Rs 2,262 MORE per month on atta alone" },
  { itemId: "chicken", label: "Live chicken, 4kg", qtyLabel: "4kg",
    yearAgo: 1368, now: 1816, diff: 448,
    note: "Rs 448 more a month on chicken" },
  { itemId: "sugar", label: "Sugar, 5kg", qtyLabel: "5kg",
    yearAgo: 918, now: 694, diff: -224,
    note: "Rs 224 LESS a month — sugar fell 24.41% in a year" }
];

// SHOP_COMPARE — mandi vs kiryana vs Utility Store for
// atta, sugar and ghee. USC rates are July 2026
// notification; shop prices are SAMPLE. Per-kg and
// per-bag figures are computed from the same numbers.
//   Atta 20kg: USC general Rs 64.8/kg = Rs 1,296 a bag
//   (saves ~Rs 1,975 vs the PBS average Rs 3,271.33);
//   BISP Rs 40/kg = Rs 800 a bag. Mandi SAMPLE Rs 3,100;
//   kiryana SAMPLE Rs 3,450.
//   Sugar 1kg: USC Rs 89 (saves Rs 49.85/kg vs Rs 138.85);
//   BISP Rs 70. Mandi SAMPLE Rs 132; kiryana SAMPLE Rs 148.
//   Ghee 2.5kg tin: USC Rs 375/kg = Rs 937.50 a tin
//   (saves ~Rs 665 vs Rs 1,602.98); BISP Rs 300/kg =
//   Rs 750. Mandi SAMPLE Rs 1,540; kiryana SAMPLE Rs 1,680.
var SHOP_COMPARE = [
  { itemId: "atta", label: "Wheat flour, 20kg bag", pbs: 3271.33,
    uscPerKg: 64.8, uscTotal: 1296, bispPerKg: 40, bispTotal: 800,
    mandi: 3100, kiryana: 3450, cap: "20kg / month",
    uscSaves: 1975 },
  { itemId: "sugar", label: "Sugar, per kg", pbs: 138.85,
    uscPerKg: 89, uscTotal: 89, bispPerKg: 70, bispTotal: 70,
    mandi: 132, kiryana: 148, cap: "3kg / month",
    uscSaves: 49.85 },
  { itemId: "ghee", label: "Vegetable ghee, 2.5kg tin", pbs: 1602.98,
    uscPerKg: 375, uscTotal: 937.50, bispPerKg: 300, bispTotal: 750,
    mandi: 1540, kiryana: 1680, cap: "3kg / month",
    uscSaves: 665 }
];

// BEFORE-YOU-PAY CHECKLIST — the 6 checks before you pay,
// saved in localStorage.
var CHECKLIST = [
  { id: "check-pbs", text: "Checked the PBS average before shopping", note: "atta 20kg bag Rs 3,271.33; sugar Rs 138.85/kg — week ended 3 Dec 2026" },
  { id: "weigh-atta", text: "Weighed the atta bag", note: "a \u201c20kg\u201d bag that weighs 18kg on the scale is a trap" },
  { id: "ask-per-kg", text: "Asked the per-kg price, not per-bag", note: "per-bag prices hide the real rate — divide by the weight" },
  { id: "compare-sugar", text: "Compared sugar against Rs 138.85", note: "sugar fell 24% in a year — Rs 180+/kg is last year's price" },
  { id: "usc-first", text: "Bought staples at the Utility Store within the CNIC cap first", note: "20kg atta, 3kg sugar, 3kg ghee a month — July 2026 rates, check the board in store" },
  { id: "keep-receipt", text: "Kept the receipt", note: "no receipt, no proof — keep it if the bag is short" }
];

// SPOTTER QUIZ — eight statements. The user calls each one
// true or false. Seven are traps that are false; one is a
// real fact that is true.
var QUIZ = [
  { id: "atta-3800", text: "A 20kg atta bag at Rs 3,800 is a fair price.",
    answer: "false", why: "FALSE \u2014 the PBS average is Rs 3,271.33. Rs 3,800 is Rs 529 over — 16.2% over." },
  { id: "sugar-180", text: "Sugar still costs Rs 180+/kg \u2014 it went up this year.",
    answer: "false", why: "FALSE \u2014 sugar FELL 24.41% in a year. The average is now Rs 138.85/kg. Rs 180 is last year's price." },
  { id: "kiryana-usc", text: "A kiryana can sell you atta at the Utility Store rate.",
    answer: "false", why: "FALSE \u2014 USC rates apply only at Utility Stores, with CNIC caps. A kiryana claiming the \u201cUtility Store rate\u201d is inventing one." },
  { id: "bag-weight", text: "A \u201c20kg\u201d atta bag always weighs 20kg.",
    answer: "false", why: "FALSE \u2014 underweight bags are a real trap. Weigh the bag on the scale before you pay." },
  { id: "mandi-retail", text: "The mandi wholesale rate applies to a 2kg retail buy.",
    answer: "false", why: "FALSE \u2014 mandi rates are for bulk quantities. A shop quoting the \u201cmandi rate\u201d for 2kg is dressing up a retail price." },
  { id: "wet-chicken", text: "Chicken weighed wet costs the same as chicken weighed dry.",
    answer: "false", why: "FALSE \u2014 water and ice add weight you pay for. Ask for the chicken drained before it goes on the scale." },
  { id: "loose-ghee", text: "Loose ghee poured into a branded tin is the same as a sealed tin.",
    answer: "false", why: "FALSE \u2014 loose ghee in a branded tin is not the brand. Buy sealed, or buy loose and pay the loose price." },
  { id: "pbs-atta", text: "The PBS national average for a 20kg wheat flour bag is Rs 3,271.33 \u2014 week ended 3 Dec 2026.",
    answer: "true", why: "TRUE \u2014 Rs 3,271.33, up 52.81% in a year. Source: PBS Sensitive Price Indicator, week ended 3 Dec 2026." }
];

// SPOTTER TRAPS — the eight traps every ration buyer should know.
var RED_FLAGS = [
  { title: "Shop charging Rs 3,800+ for a 20kg atta bag", detail: "the PBS average is Rs 3,271.33 \u2014 Rs 3,800 is Rs 529 over" },
  { title: "Underweight bag \u2014 a \u201c20kg\u201d bag that weighs 18kg", detail: "weigh the bag on the scale before you pay" },
  { title: "Loose ghee / oil poured into a branded tin", detail: "loose is not the brand \u2014 buy sealed, or pay the loose price" },
  { title: "A kiryana claiming the \u201cUtility Store rate\u201d", detail: "USC rates apply only at Utility Stores, with CNIC caps" },
  { title: "Sugar still priced at last year's Rs 180+/kg", detail: "the average is now Rs 138.85 \u2014 sugar fell 24% in a year" },
  { title: "Old / broken rice mixed into basmati", detail: "check the bag before it is weighed \u2014 broken rice is cheaper" },
  { title: "\u201cMandi wholesale rate\u201d for small retail quantities", detail: "mandi rates are for bulk \u2014 a 2kg buy is retail" },
  { title: "Chicken weighed wet", detail: "water and ice add weight you pay for \u2014 ask for it drained" }
];

// FACTS — the strip every ration buyer should know.
var FACTS = [
  "Atta 20kg bag: Rs 3,271.33 \u2014 up 52.81% in a year (PBS, week ended 3 Dec 2026)",
  "Sugar fell 24.41% in a year \u2014 Rs 138.85/kg now, not Rs 180",
  "SPI: -0.26% on the week, +9.91% on the year \u2014 51 items, 50 markets, 17 cities",
  "Utility Store (July 2026): atta Rs 64.8/kg, sugar Rs 89/kg, ghee Rs 375/kg \u2014 within CNIC caps",
  "Fatima's basket: Rs 18,411 a month \u2014 atta alone costs Rs 2,262 more than last year"
];

var TODAY = "2026-12-07";
var TODAY_LABEL = "7 Dec 2026";

if (typeof module !== "undefined") {
  module.exports = { PERSONA: PERSONA, SPI: SPI, ITEMS: ITEMS,
    USC: USC, BASKETS: BASKETS, YOY: YOY,
    SHOP_COMPARE: SHOP_COMPARE, CHECKLIST: CHECKLIST,
    QUIZ: QUIZ, RED_FLAGS: RED_FLAGS, FACTS: FACTS,
    TODAY: TODAY, TODAY_LABEL: TODAY_LABEL };
}
