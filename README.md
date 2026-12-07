# RashanPak — Monthly Ration Price Checker (UX Concept)

A working demo of the RashanPak concept: check a shop's price against
the PBS national average, plan a family's monthly ration, compare
where to buy staples, and spot the 8 traps before paying.

## How it works

Open `index.html` in a browser. Four tabs:

1. **Price Checker** — pick an item, enter what your shop charged,
   and see the PBS national average (week ended 3 Dec 2026), the
   difference in rupees and percent, and the verdict: OVER / UNDER /
   AT THE PBS AVERAGE. A shop charging Rs 3,800 for a 20kg atta bag
   against the average of Rs 3,271.33 is Rs 529 over — 16.2% over.
   All 12 PBS prices are listed, with year-on-year changes. SPI:
   -0.26% on the week, +9.91% on the year; 51 items, 50 markets,
   17 cities.
2. **Monthly Planner** — three sample baskets at PBS prices: Fatima,
   family of 6, Peshawar — Rs 18,411 a month; a family of 4 in
   Karachi — Rs 15,058; Bilal, 28, single, Rawalpindi — Rs 6,085.
   Change any quantity and the total updates live. The year-ago
   comparison: the same 40kg of atta cost Rs 4,281 last year vs
   Rs 6,543 now — Rs 2,262 more a month on atta alone. Chicken is
   Rs 448 more; sugar is Rs 224 LESS, because sugar fell 24.41%.
3. **Where to Buy** — mandi vs kiryana vs Utility Store for atta,
   sugar and ghee. Utility Stores (July 2026 notification): general
   consumers pay atta Rs 64.8/kg, sugar Rs 89/kg, ghee Rs 375/kg;
   BISP families keep the old rates (Rs 40/70/300 per kg). Monthly
   caps for general consumers: 20kg atta, 3kg sugar, 3kg ghee. A
   20kg atta bag at the Utility Store is Rs 1,296 — Rs 1,975 under
   the PBS average. Mandi and kiryana prices shown are SAMPLE.
4. **Spotter** — an 8-statement true-or-false quiz, the 8 traps,
   5 facts to know, and a 6-check before-you-pay checklist (saved
   in localStorage).

The sample story: Fatima Bibi, 45, Peshawar — cooks for a family of
6. Her month's ration costs Rs 18,411 at PBS prices. Atta alone is
Rs 2,262 more than last year; sugar is the one thing that fell.

## What you can learn from this project

- **One rounding rule, exact totals.** Every basket line is
  qty x unit price, rounded to whole rupees first, and the total is
  the sum of the rounded lines — so the canonical Rs 18,411 /
  Rs 15,058 / Rs 6,085 come out exact in the demo, the mockups, the
  slides and the copy. (Watch out: Python's `round()` rounds halves
  to even — Rs 632.50 becomes Rs 632 — while JavaScript's
  `Math.round()` rounds halves up, Rs 633, which is the figure the
  brief gives. The demo's rule is JavaScript's.)
- **A price checker is a comparison, not a lookup.** The checker
  takes any item and any shop price and returns the difference in
  rupees and percent plus a three-way verdict — OVER / AT / UNDER
  the PBS average. The same function drives the atta, sugar and
  chicken examples in the tests.
- **Pure logic, tested logic.** Every rule in `logic.js` is a plain
  function with no DOM in it, so `test.js` can assert the canonical
  figures in Node (Rs 18,411, Rs 15,058, Rs 6,085, Rs 2,262, Rs 529,
  16.2%...) without a browser. `dom-smoke.js` then runs the real
  `app.js` in a tiny fake DOM and checks the page renders those
  same figures — including editing a basket quantity and watching
  the total move.
- **localStorage as a tiny database.** Quiz answers and checklist
  ticks are saved under `rashanpak-*` keys, so a refresh keeps your
  progress. The reset button clears both stores at once.
- **Sample data, stated honestly.** Every person, shop price and
  date here is invented for the concept; the PBS prices (week ended
  3 Dec 2026) and the Utility Stores rates (July 2026 notification)
  are real facts. The demo says so on the page — a habit worth
  copying in any project that mixes real rules with made-up examples.

## Fork it and make it yours

Fork this repo and adapt the pattern to your own local problem: a
different city's ration prices, a school-fee checker, a medicine
price checker — swap the tables in `data.js`, keep the checker,
planner, shop compare and spotter, and the demo still works. The PBS
prices are real (week ended 3 Dec 2026); check the live prices with
PBS or the Utility Stores Corporation before you rely on them.

## Run the tests

```bash
node --check data.js && node --check logic.js && node --check app.js && node --check test.js && node --check dom-smoke.js
node test.js       # unit assertions
node dom-smoke.js  # DOM smoke test (fake DOM, no browser needed)
```

## Honesty note

All people, shop prices and dates are sample data invented for this
UX concept demo — not real payments. The PBS prices (Sensitive Price
Indicator, week ended 3 Dec 2026: wheat flour 20kg bag Rs 3,271.33,
sugar Rs 138.85/kg, cooking oil 5L tin Rs 3,131.41, vegetable ghee
2.5kg tin Rs 1,602.98, rice basmati broken Rs 218.24/kg, IRRI-6/9
Rs 154.40/kg, live chicken Rs 454.07/kg, eggs Rs 329.33/dozen,
onions Rs 119.61/kg, tomatoes Rs 110.31/kg, potatoes Rs 63.25/kg,
garlic Rs 429.42/kg; SPI -0.26% on the week, +9.91% year on year)
and the Utility Stores rates (July 2026 notification: general
consumers atta Rs 64.8/kg, sugar Rs 89/kg, ghee Rs 375/kg; BISP
families Rs 40/70/300 per kg; monthly caps 20kg atta, 3kg sugar,
3kg ghee) are real facts. RashanPak is an unofficial UX concept by
Muhammad Abbas Khan — not PBS or the Utility Stores Corporation,
and not affiliated with any body named here.
