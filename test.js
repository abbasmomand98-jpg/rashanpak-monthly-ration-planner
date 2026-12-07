// RashanPak tests — run with: node test.js
// Every canonical figure used in the demo is asserted here.
var assert = require("assert");
var fs = require("fs");
var data = require("./data.js");
var L = require("./logic.js");

var n = 0;

function eq(a, b, msg) { assert.strictEqual(a, b, msg); n++; }
function ok(v, msg) { assert.ok(v, msg); n++; }

// 1. Data shape: persona, SPI, 12 PBS items, USC rates,
//    3 baskets, YoY comparison, shop compare, 6 checklist
//    steps, 8 quiz statements, 8 traps, 5 facts.
eq(data.PERSONA.name, "Fatima Bibi", "the persona is Fatima Bibi");
eq(data.PERSONA.age, 45, "Fatima is 45");
eq(data.PERSONA.city, "Peshawar", "Fatima is from Peshawar");
eq(data.PERSONA.household, 6, "Fatima cooks for a family of 6");
eq(data.PERSONA.caption, "Illustrative proto-persona — a design hypothesis, not an interviewed participant.", "the honesty caption is exact");
eq(data.SPI.weekEnded, "3 Dec 2026", "the SPI week ended 3 Dec 2026");
eq(data.SPI.weekChange, -0.26, "SPI -0.26% on the week");
eq(data.SPI.yoyChange, 9.91, "SPI +9.91% year on year");
eq(data.SPI.items, 51, "SPI covers 51 items");
eq(data.SPI.markets, 50, "SPI covers 50 markets");
eq(data.SPI.cities, 17, "SPI covers 17 cities");
eq(data.ITEMS.length, 12, "there are 12 PBS items");
function item(id) {
  for (var i = 0; i < data.ITEMS.length; i++) {
    if (data.ITEMS[i].id === id) return data.ITEMS[i];
  }
  return null;
}
eq(item("atta").pbsPrice, 3271.33, "atta 20kg bag is Rs 3,271.33");
eq(item("atta").yearAgo, 2140.73, "atta was Rs 2,140.73 a year ago");
eq(item("atta").yoyPct, 52.81, "atta is up 52.81% year on year");
eq(item("sugar").pbsPrice, 138.85, "sugar is Rs 138.85/kg");
eq(item("sugar").yearAgo, 183.69, "sugar was Rs 183.69/kg a year ago");
eq(item("sugar").yoyPct, -24.41, "sugar is DOWN 24.41% year on year");
eq(item("oil").pbsPrice, 3131.41, "cooking oil 5L tin is Rs 3,131.41");
eq(item("ghee").pbsPrice, 1602.98, "vegetable ghee 2.5kg tin is Rs 1,602.98");
eq(item("rice-basmati").pbsPrice, 218.24, "rice basmati broken is Rs 218.24/kg");
eq(item("rice-irri").pbsPrice, 154.40, "rice IRRI-6/9 is Rs 154.40/kg");
eq(item("chicken").pbsPrice, 454.07, "live chicken is Rs 454.07/kg");
eq(item("chicken").yearAgo, 342.04, "chicken was Rs 342.04/kg a year ago");
eq(item("chicken").yoyPct, 32.75, "chicken is up 32.75% year on year");
eq(item("eggs").pbsPrice, 329.33, "eggs are Rs 329.33/dozen");
eq(item("onions").pbsPrice, 119.61, "onions are Rs 119.61/kg");
eq(item("tomatoes").pbsPrice, 110.31, "tomatoes are Rs 110.31/kg");
eq(item("potatoes").pbsPrice, 63.25, "potatoes are Rs 63.25/kg");
eq(item("garlic").pbsPrice, 429.42, "garlic is Rs 429.42/kg");
eq(data.USC.notification, "July 2026", "USC rates are the July 2026 notification");
eq(data.USC.general.atta, 64.8, "USC general atta is Rs 64.8/kg");
eq(data.USC.general.sugar, 89, "USC general sugar is Rs 89/kg");
eq(data.USC.general.ghee, 375, "USC general ghee is Rs 375/kg");
eq(data.USC.bisp.atta, 40, "BISP atta is Rs 40/kg");
eq(data.USC.bisp.sugar, 70, "BISP sugar is Rs 70/kg");
eq(data.USC.bisp.ghee, 300, "BISP ghee is Rs 300/kg");
eq(data.USC.caps.atta, 20, "the USC atta cap is 20kg a month");
eq(data.USC.caps.sugar, 3, "the USC sugar cap is 3kg a month");
eq(data.USC.caps.ghee, 3, "the USC ghee cap is 3kg a month");
ok(data.USC.note.indexOf("July 2026 notification") !== -1, "the USC note says July 2026 notification");
eq(data.BASKETS.length, 3, "there are 3 baskets");
eq(data.BASKETS[0].total, 18411, "Basket A totals Rs 18,411");
eq(data.BASKETS[1].total, 15058, "Basket B totals Rs 15,058");
eq(data.BASKETS[2].total, 6085, "Basket C totals Rs 6,085");
eq(data.YOY.length, 3, "there are 3 year-ago comparisons");
eq(data.YOY[0].yearAgo, 4281, "atta 40kg cost Rs 4,281 a year ago");
eq(data.YOY[0].now, 6543, "atta 40kg costs Rs 6,543 now");
eq(data.YOY[0].diff, 2262, "atta is Rs 2,262 more a month");
eq(data.YOY[1].yearAgo, 1368, "chicken 4kg cost Rs 1,368 a year ago");
eq(data.YOY[1].now, 1816, "chicken 4kg costs Rs 1,816 now");
eq(data.YOY[1].diff, 448, "chicken is Rs 448 more a month");
eq(data.YOY[2].yearAgo, 918, "sugar 5kg cost Rs 918 a year ago");
eq(data.YOY[2].now, 694, "sugar 5kg costs Rs 694 now");
eq(data.YOY[2].diff, -224, "sugar is Rs 224 less a month");
eq(data.SHOP_COMPARE.length, 3, "there are 3 shop-compare rows");
eq(data.SHOP_COMPARE[0].uscTotal, 1296, "USC atta 20kg is Rs 1,296");
eq(data.SHOP_COMPARE[0].bispTotal, 800, "BISP atta 20kg is Rs 800");
eq(data.SHOP_COMPARE[0].mandi, 3100, "mandi atta (sample) is Rs 3,100");
eq(data.SHOP_COMPARE[0].kiryana, 3450, "kiryana atta (sample) is Rs 3,450");
eq(data.SHOP_COMPARE[0].uscSaves, 1975, "USC atta saves Rs 1,975 a bag");
eq(data.SHOP_COMPARE[1].uscTotal, 89, "USC sugar is Rs 89/kg");
eq(data.SHOP_COMPARE[1].uscSaves, 49.85, "USC sugar saves Rs 49.85/kg");
eq(data.SHOP_COMPARE[2].uscTotal, 937.50, "USC ghee 2.5kg is Rs 937.50");
eq(data.SHOP_COMPARE[2].uscSaves, 665, "USC ghee saves Rs 665 a tin");
eq(data.CHECKLIST.length, 6, "there are 6 before-you-pay checks");
eq(data.QUIZ.length, 8, "there are 8 quiz statements");
eq(data.RED_FLAGS.length, 8, "there are 8 traps");
eq(data.FACTS.length, 5, "there are 5 facts");
eq(data.TODAY, "2026-12-07", "today is pinned to 2026-12-07");
eq(data.TODAY_LABEL, "7 Dec 2026", "today's label is 7 Dec 2026");

// 2. The canonical basket maths, line by line.
// Basket A (Fatima, family of 6, Peshawar).
eq(Math.round(2 * 3271.33), 6543, "A: 2 x Rs 3,271.33 is Rs 6,543");
eq(Math.round(10 * 218.24), 2182, "A: 10kg rice x Rs 218.24 is Rs 2,182");
eq(Math.round(3131.41), 3131, "A: cooking oil 5L is Rs 3,131");
eq(Math.round(1602.98), 1603, "A: ghee 2.5kg is Rs 1,603");
eq(Math.round(5 * 138.85), 694, "A: 5kg sugar x Rs 138.85 is Rs 694");
eq(Math.round(4 * 454.07), 1816, "A: 4kg chicken x Rs 454.07 is Rs 1,816");
eq(Math.round(2 * 329.33), 659, "A: 2 dozen eggs x Rs 329.33 is Rs 659");
eq(Math.round(5 * 119.61), 598, "A: 5kg onions x Rs 119.61 is Rs 598");
eq(Math.round(5 * 110.31), 552, "A: 5kg tomatoes x Rs 110.31 is Rs 552");
eq(Math.round(10 * 63.25), 633, "A: 10kg potatoes x Rs 63.25 is Rs 633");
eq(6543 + 2182 + 3131 + 1603 + 694 + 1816 + 659 + 598 + 552 + 633, 18411,
   "A: the lines add to Rs 18,411");
// Basket B (family of 4, Karachi).
eq(Math.round(1.5 * 3271.33), 4907, "B: 1.5 x Rs 3,271.33 is Rs 4,907");
eq(Math.round(8 * 218.24), 1746, "B: 8kg rice x Rs 218.24 is Rs 1,746");
eq(Math.round(4 * 138.85), 555, "B: 4kg sugar x Rs 138.85 is Rs 555");
eq(Math.round(3 * 454.07), 1362, "B: 3kg chicken x Rs 454.07 is Rs 1,362");
eq(Math.round(329.33), 329, "B: 1 dozen eggs is Rs 329");
eq(Math.round(4 * 119.61), 478, "B: 4kg onions x Rs 119.61 is Rs 478");
eq(Math.round(4 * 110.31), 441, "B: 4kg tomatoes x Rs 110.31 is Rs 441");
eq(Math.round(8 * 63.25), 506, "B: 8kg potatoes x Rs 63.25 is Rs 506");
eq(4907 + 1746 + 3131 + 1603 + 555 + 1362 + 329 + 478 + 441 + 506, 15058,
   "B: the lines add to Rs 15,058");
// Basket C (Bilal, 28, Rawalpindi, single).
eq(Math.round(10 * 3271.33 / 20), 1636, "C: 10kg atta is Rs 1,636");
eq(Math.round(3 * 218.24), 655, "C: 3kg rice x Rs 218.24 is Rs 655");
eq(Math.round(3131.41 / 2), 1566, "C: oil 5L shared over 2 months is Rs 1,566/month");
eq(Math.round(2 * 138.85), 278, "C: 2kg sugar x Rs 138.85 is Rs 278");
eq(Math.round(2 * 454.07), 908, "C: 2kg chicken x Rs 454.07 is Rs 908");
eq(Math.round(2 * 119.61), 239, "C: 2kg onions x Rs 119.61 is Rs 239");
eq(Math.round(2 * 110.31), 221, "C: 2kg tomatoes x Rs 110.31 is Rs 221");
eq(Math.round(4 * 63.25), 253, "C: 4kg potatoes x Rs 63.25 is Rs 253");
eq(1636 + 655 + 1566 + 278 + 908 + 329 + 239 + 221 + 253, 6085,
   "C: the lines add to Rs 6,085");

// 3. basketTotal computes the canonical totals from the data.
eq(L.basketTotal(data.BASKETS[0].lines), 18411, "basketTotal A is Rs 18,411");
eq(L.basketTotal(data.BASKETS[1].lines), 15058, "basketTotal B is Rs 15,058");
eq(L.basketTotal(data.BASKETS[2].lines), 6085, "basketTotal C is Rs 6,085");
var bwA = L.basketWithLines(data.BASKETS[0]);
eq(bwA.total, 18411, "basketWithLines A totals Rs 18,411");
eq(bwA.lines[0].total, 6543, "basketWithLines A atta line is Rs 6,543");
eq(bwA.lines[9].total, 633, "basketWithLines A potatoes line is Rs 633");
var bwC = L.basketWithLines(data.BASKETS[2]);
eq(bwC.total, 6085, "basketWithLines C totals Rs 6,085");
eq(bwC.lines[2].total, 1566, "basketWithLines C oil line is Rs 1,566");
eq(L.lineTotal({ qty: 2, unitPrice: 3271.33 }), 6543, "lineTotal 2 x 3271.33 is 6543");
eq(L.lineTotal({ qty: 0.5, unitPrice: 3131.41 }), 1566, "lineTotal 0.5 x 3131.41 is 1566");
eq(L.lineTotal({ qty: -1, unitPrice: 100 }), null, "a negative qty gives no line total");
eq(L.basketTotal(null), null, "no lines give no total");

// 4. The year-on-year maths.
eq(Math.round(2 * 2140.73), 4281, "atta 40kg a year ago was Rs 4,281");
eq(6543 - 4281, 2262, "atta is Rs 2,262 more a month");
eq(Math.round(4 * 342.04), 1368, "chicken 4kg a year ago was Rs 1,368");
eq(1816 - 1368, 448, "chicken is Rs 448 more a month");
eq(Math.round(5 * 138.85 / (1 - 0.2441)), 918, "sugar 5kg a year ago was Rs 918");
eq(918 - 694, 224, "sugar is Rs 224 less a month");
eq(Math.round(2140.73 * 1.5281), 3271, "Rs 2,140.73 x 1.5281 is ~Rs 3,271");
eq(Math.round(342.04 * 1.3275), 454, "Rs 342.04 x 1.3275 is ~Rs 454");
var yA = L.yoyDiff(4281, 6543);
eq(yA.diff, 2262, "yoyDiff atta is +2262");
eq(yA.more, true, "yoyDiff atta is more");
eq(yA.text, "Rs 2,262 MORE a month than last year", "yoyDiff atta text is exact");
var yS = L.yoyDiff(918, 694);
eq(yS.diff, -224, "yoyDiff sugar is -224");
eq(yS.less, true, "yoyDiff sugar is less");
eq(yS.text, "Rs 224 LESS a month than last year", "yoyDiff sugar text is exact");
eq(L.yoyDiff("x", 100), null, "a bad year-ago figure gives no comparison");

// 5. The price checker — Rs 3,800 atta is Rs 529 over, 16.2% over.
eq(Math.round(3800 - 3271.33), 529, "Rs 3,800 minus Rs 3,271.33 is Rs 529");
eq(Math.round((3800 - 3271.33) / 3271.33 * 1000) / 10, 16.2, "Rs 529 over Rs 3,271.33 is 16.2%");
eq(Math.round(180 - 138.85), 41, "Rs 180 minus Rs 138.85 is Rs 41");
eq(Math.round((180 - 138.85) / 138.85 * 1000) / 10, 29.6, "Rs 41 over Rs 138.85 is 29.6%");
var cA = L.priceCheck(item("atta"), 3800);
eq(cA.diff, 529, "the checker says Rs 529 over for Rs 3,800 atta");
eq(cA.pct, 16.2, "the checker says 16.2% over for Rs 3,800 atta");
eq(cA.verdict, "OVER THE PBS AVERAGE", "Rs 3,800 atta is OVER THE PBS AVERAGE");
var cAt = L.priceCheck(item("atta"), 3271.33);
eq(cAt.diff, 0, "Rs 3,271.33 is exactly the average — Rs 0 over");
eq(cAt.pct, 0, "Rs 3,271.33 is 0% over");
eq(cAt.verdict, "AT THE PBS AVERAGE", "Rs 3,271.33 is AT THE PBS AVERAGE");
var cLow = L.priceCheck(item("sugar"), 120);
eq(cLow.diff, -19, "Rs 120 sugar is Rs 19 under the average");
eq(cLow.verdict, "UNDER THE PBS AVERAGE", "Rs 120 sugar is UNDER THE PBS AVERAGE");
var cS = L.priceCheck(item("sugar"), 180);
eq(cS.diff, 41, "the checker says Rs 41 over for Rs 180 sugar");
eq(cS.pct, 29.6, "the checker says 29.6% over for Rs 180 sugar");
var cC = L.priceCheck(item("chicken"), 500);
eq(cC.diff, 46, "Rs 500 chicken is Rs 46 over");
eq(cC.pct, 10.1, "Rs 500 chicken is 10.1% over");
eq(L.priceCheck(item("atta"), 0), null, "Rs 0 gives no check");
eq(L.priceCheck(item("atta"), -100), null, "a negative price gives no check");
eq(L.priceCheck(null, 3800), null, "no item gives no check");

// 6. Where to buy — the Utility Store saves real money.
eq(Math.round(64.8 * 20), 1296, "USC atta 20kg is Rs 1,296");
eq(Math.round(3271.33 - 1296), 1975, "USC atta saves Rs 1,975 a bag");
eq(Math.round((138.85 - 89) * 100) / 100, 49.85, "USC sugar saves Rs 49.85/kg");
eq(Math.round(375 * 2.5 * 100) / 100, 937.50, "USC ghee 2.5kg is Rs 937.50");
eq(Math.round(1602.98 - 937.50), 665, "USC ghee saves Rs 665 a tin");
var sA = L.shopCompare(data.SHOP_COMPARE[0]);
eq(sA.uscSaves, 1975, "shopCompare atta USC saves Rs 1,975");
eq(sA.cheapest, 1296, "shopCompare atta cheapest is the Utility Store Rs 1,296");
var sS = L.shopCompare(data.SHOP_COMPARE[1]);
eq(sS.uscSaves, 50, "shopCompare sugar USC saves Rs 50 (rounded)");
var sG = L.shopCompare(data.SHOP_COMPARE[2]);
eq(sG.uscSaves, 665, "shopCompare ghee USC saves Rs 665");
eq(L.shopCompare(null), null, "no row gives no comparison");

// 7. Pakistani rupee grouping — never the Western grouping.
eq(L.formatRs(2262), "Rs 2,262", "Rs 2,262 formats with commas");
eq(L.formatRs(18411), "Rs 18,411", "Rs 18,411 formats with commas");
eq(L.formatRs(15058), "Rs 15,058", "Rs 15,058 formats with commas");
eq(L.formatRs(6085), "Rs 6,085", "Rs 6,085 formats with commas");
eq(L.formatRs(0), "Rs 0", "Rs 0 formats as Rs 0");
eq(L.formatRsDec(3271.33), "Rs 3,271.33", "Rs 3,271.33 formats with two decimals and grouping");
eq(L.formatRsDec(138.85), "Rs 138.85", "Rs 138.85 formats with two decimals");
eq(L.formatRsDec(49.85), "Rs 49.85", "Rs 49.85 formats with two decimals");

// 8. Spotter quiz scoring — 7 false traps, 1 true fact.
var allRight = { "atta-3800": "false", "sugar-180": "false",
  "kiryana-usc": "false", "bag-weight": "false", "mandi-retail": "false",
  "wet-chicken": "false", "loose-ghee": "false", "pbs-atta": "true" };
var s1 = L.quizScore(data.QUIZ, allRight);
eq(s1.correct, 8, "all eight answers right scores 8");
eq(s1.text, "8 of 8 right", "the score text is '8 of 8 right'");
ok(s1.allRight, "all right is true when all eight are right");
var s2 = L.quizScore(data.QUIZ, { "atta-3800": "false", "pbs-atta": "false" });
eq(s2.correct, 1, "one right answer scores 1");
eq(s2.answered, 2, "two answers were given");
ok(!s2.allRight, "all right is false with answers missing");
var s3 = L.quizScore(data.QUIZ, {});
eq(s3.correct, 0, "no answers scores 0");
eq(s3.answered, 0, "no answers were given");
var falses = data.QUIZ.filter(function (q) { return q.answer === "false"; });
eq(falses.length, 7, "7 quiz statements are false traps");
var trues = data.QUIZ.filter(function (q) { return q.answer === "true"; });
eq(trues.length, 1, "1 quiz statement is a true fact");
eq(data.QUIZ[7].answer, "true", "the PBS atta fact is the true one");
ok(data.QUIZ[7].text.indexOf("3,271.33") !== -1, "quiz statement 8 names Rs 3,271.33");
ok(data.QUIZ[7].why.indexOf("TRUE") !== -1, "quiz reason 8 says TRUE");
ok(data.QUIZ[0].why.indexOf("FALSE") !== -1, "quiz reason 1 says FALSE");
ok(data.QUIZ[1].why.indexOf("138.85") !== -1, "quiz reason 2 names Rs 138.85");

// 9. The eight traps, word for word.
ok(data.RED_FLAGS[0].title.indexOf("Rs 3,800") !== -1, "trap 1 names Rs 3,800");
ok(data.RED_FLAGS[0].detail.indexOf("Rs 3,271.33") !== -1, "trap 1 names Rs 3,271.33");
ok(data.RED_FLAGS[1].title.indexOf("Underweight") !== -1, "trap 2 names the underweight bag");
ok(data.RED_FLAGS[1].title.indexOf("18kg") !== -1, "trap 2 names 18kg");
ok(data.RED_FLAGS[2].title.indexOf("branded tin") !== -1, "trap 3 names the branded tin");
ok(data.RED_FLAGS[3].title.indexOf("Utility Store rate") !== -1, "trap 4 names the Utility Store rate");
ok(data.RED_FLAGS[3].detail.indexOf("CNIC") !== -1, "trap 4 names CNIC caps");
ok(data.RED_FLAGS[4].title.indexOf("Rs 180") !== -1, "trap 5 names Rs 180");
ok(data.RED_FLAGS[4].detail.indexOf("138.85") !== -1, "trap 5 names Rs 138.85");
ok(data.RED_FLAGS[5].title.indexOf("basmati") !== -1, "trap 6 names basmati");
ok(data.RED_FLAGS[6].title.indexOf("Mandi wholesale rate") !== -1, "trap 7 names the mandi wholesale rate");
ok(data.RED_FLAGS[7].title.indexOf("wet") !== -1, "trap 8 names wet chicken");
ok(data.RED_FLAGS[7].detail.indexOf("drained") !== -1, "trap 8 names drained");
ok(data.FACTS[0].indexOf("3,271.33") !== -1, "fact 1 names Rs 3,271.33");
ok(data.FACTS[1].indexOf("24.41%") !== -1, "fact 2 names 24.41%");
ok(data.FACTS[2].indexOf("51 items") !== -1, "fact 3 names 51 items");
ok(data.FACTS[3].indexOf("64.8") !== -1, "fact 4 names Rs 64.8/kg");
ok(data.FACTS[4].indexOf("18,411") !== -1, "fact 5 names Rs 18,411");

// 10. The before-you-pay checklist, word for word.
eq(data.CHECKLIST[0].text, "Checked the PBS average before shopping", "check 1 is the PBS average");
eq(data.CHECKLIST[1].text, "Weighed the atta bag", "check 2 is weighing the atta bag");
eq(data.CHECKLIST[2].text, "Asked the per-kg price, not per-bag", "check 3 is the per-kg price");
eq(data.CHECKLIST[3].text, "Compared sugar against Rs 138.85", "check 4 is the sugar comparison");
eq(data.CHECKLIST[4].text, "Bought staples at the Utility Store within the CNIC cap first", "check 5 is the Utility Store first");
eq(data.CHECKLIST[5].text, "Kept the receipt", "check 6 is the receipt");
ok(data.CHECKLIST[0].note.indexOf("3,271.33") !== -1, "check 1 names Rs 3,271.33");
ok(data.CHECKLIST[4].note.indexOf("20kg atta") !== -1, "check 5 names the 20kg cap");
var k0 = L.checklistProgress(data.CHECKLIST, {});
eq(k0.done, 0, "no checks ticked is 0 of 6");
eq(k0.text, "0 of 6 checked", "the checklist text is '0 of 6 checked'");
ok(!k0.allDone, "0 of 6 is not all done");
var k2 = L.checklistProgress(data.CHECKLIST, { "check-pbs": true, "weigh-atta": true });
eq(k2.done, 2, "two checks ticked is 2 of 6");
var k6 = L.checklistProgress(data.CHECKLIST, { "check-pbs": true, "weigh-atta": true, "ask-per-kg": true, "compare-sugar": true, "usc-first": true, "keep-receipt": true });
eq(k6.done, 6, "six checks ticked is 6 of 6");
ok(k6.allDone, "6 of 6 is all done");

// 11. The demo's source files all exist.
["index.html", "style.css", "data.js", "logic.js", "app.js"].forEach(function (f) {
  ok(fs.existsSync(f), f + " exists");
});

console.log("\n" + n + " unit assertions passed.");
