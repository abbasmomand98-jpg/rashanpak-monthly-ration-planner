// RashanPak — pure logic, no DOM here, so it can be unit-tested in Node.
(function (root) {
  // ---- Formatting ----
  function formatRs(n) {
    // Pakistani grouping: Rs 2,262, Rs 18,411, Rs 45,00,000.
    return "Rs " + Number(n).toLocaleString("en-IN");
  }
  function formatRsDec(n, dp) {
    // For per-kg prices with decimals: Rs 138.85, Rs 3,271.33.
    // Pakistani grouping on the whole part, decimals kept.
    var d = dp === undefined ? 2 : dp;
    return "Rs " + Number(n).toLocaleString("en-IN",
      { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  // ---- Price checker ----
  // Compare the shop's price for one unit of an item with
  // the PBS national average for the same unit.
  //   Canonical: a shop charging Rs 3,800 for a 20kg atta
  //   bag against a PBS average of Rs 3,271.33 is Rs 529
  //   over — 16.2% over. A shop charging Rs 180/kg for
  //   sugar against Rs 138.85 is Rs 41 over — 29.6% over.
  //   A shop charging exactly the average is AT THE PBS
  //   AVERAGE; below it is UNDER THE PBS AVERAGE.
  function priceCheck(item, shopPrice) {
    var p = Number(shopPrice);
    if (isNaN(p) || p <= 0 || !item || isNaN(Number(item.pbsPrice))) return null;
    var diff = Math.round(p - item.pbsPrice);
    var pct = Math.round((p - item.pbsPrice) / item.pbsPrice * 1000) / 10;
    var verdict = diff > 0 ? "OVER THE PBS AVERAGE"
      : (diff === 0 ? "AT THE PBS AVERAGE"
                    : "UNDER THE PBS AVERAGE");
    return { item: item, shopPrice: p,
             pbsPrice: item.pbsPrice, diff: diff, pct: pct,
             verdict: verdict,
             text: verdict + " \u2014 " + formatRs(Math.abs(diff)) +
               (diff > 0 ? " over" : diff < 0 ? " under" : " at") +
               " the PBS average " + formatRsDec(item.pbsPrice) +
               " (" + Math.abs(pct) + "% " + (diff > 0 ? "over" : diff < 0 ? "under" : "") + ")" };
  }

  // ---- Monthly basket ----
  // A basket line is qty x unitPrice, rounded to whole
  // rupees; the total is the sum of the rounded lines —
  // so the canonical totals come out exact.
  //   Canonical: Basket A (Fatima, family of 6) totals
  //   Rs 18,411. Basket B (family of 4) totals Rs 15,058.
  //   Basket C (Bilal, single) totals Rs 6,085.
  function lineTotal(line) {
    var q = Number(line.qty), u = Number(line.unitPrice);
    if (isNaN(q) || isNaN(u) || q < 0 || u < 0) return null;
    return Math.round(q * u);
  }
  function basketTotal(lines) {
    if (!lines) return null;
    var total = 0;
    for (var i = 0; i < lines.length; i++) {
      var lt = lineTotal(lines[i]);
      if (lt === null) return null;
      total += lt;
    }
    return total;
  }
  function basketWithLines(basket) {
    if (!basket || !basket.lines) return null;
    var lines = basket.lines.map(function (l) {
      return { itemId: l.itemId, label: l.label, qty: l.qty,
               unit: l.unit, unitPrice: l.unitPrice,
               total: lineTotal(l) };
    });
    return { id: basket.id, name: basket.name, city: basket.city,
             lines: lines, total: basketTotal(basket.lines) };
  }

  // ---- Year-on-year comparison ----
  //   Canonical, Fatima's quantities: atta 40kg Rs 4,281 a
  //   year ago vs Rs 6,543 now = Rs 2,262 MORE. Chicken
  //   4kg Rs 1,368 vs Rs 1,816 = Rs 448 more. Sugar 5kg
  //   Rs 918 vs Rs 694 = Rs 224 LESS.
  function yoyDiff(yearAgo, now) {
    var a = Number(yearAgo), b = Number(now);
    if (isNaN(a) || isNaN(b)) return null;
    var d = Math.round(b - a);
    return { yearAgo: Math.round(a), now: Math.round(b), diff: d,
             more: d > 0, less: d < 0, same: d === 0,
             text: d > 0 ? formatRs(d) + " MORE a month than last year"
               : d < 0 ? formatRs(Math.abs(d)) + " LESS a month than last year"
                       : "the same as last year" };
  }

  // ---- Where to buy ----
  // Compare one item across the Utility Store (July 2026
  // notification), the mandi and the kiryana. Shop prices
  // are SAMPLE; the USC rate is the July 2026 notification.
  //   Canonical: atta 20kg at the Utility Store is
  //   Rs 1,296 (Rs 64.8/kg) — Rs 1,975 under the PBS
  //   average Rs 3,271.33. Sugar at Rs 89/kg is Rs 49.85
  //   under Rs 138.85. Ghee 2.5kg at Rs 937.50 is ~Rs 665
  //   under Rs 1,602.98.
  function shopCompare(row) {
    if (!row) return null;
    var uscDiff = Math.round(row.pbs - row.uscTotal);
    var mandiDiff = Math.round(row.pbs - row.mandi);
    var kiryanaDiff = Math.round(row.pbs - row.kiryana);
    return { itemId: row.itemId, label: row.label, pbs: row.pbs,
             uscTotal: row.uscTotal, bispTotal: row.bispTotal,
             mandi: row.mandi, kiryana: row.kiryana,
             cap: row.cap, uscSaves: uscDiff,
             mandiSaves: mandiDiff, kiryanaSaves: kiryanaDiff,
             cheapest: row.uscTotal,
             text: "Utility Store " + formatRsDec(row.uscTotal) +
               " \u2014 " + formatRs(uscDiff) + " under the PBS average " +
               formatRsDec(row.pbs) + ". Mandi (sample) " + formatRs(row.mandi) +
               ", kiryana (sample) " + formatRs(row.kiryana) + "." };
  }

  // ---- Spotter quiz ----
  function quizScore(quiz, answers) {
    var correct = 0, answered = 0;
    quiz.forEach(function (q) {
      var a = answers[q.id];
      if (a === "true" || a === "false") {
        answered++;
        if (a === q.answer) correct++;
      }
    });
    return { correct: correct, answered: answered, total: quiz.length,
             text: correct + " of " + quiz.length + " right",
             allRight: correct === quiz.length && answered === quiz.length };
  }

  // ---- Before-you-pay checklist ----
  function checklistProgress(steps, checked) {
    var done = 0;
    (steps || []).forEach(function (s) { if (checked && checked[s.id]) done++; });
    return { done: done, total: (steps || []).length,
             text: done + " of " + (steps || []).length + " checked",
             allDone: done === (steps || []).length && (steps || []).length > 0 };
  }

  var api = { formatRs: formatRs,
              formatRsDec: formatRsDec,
              priceCheck: priceCheck,
              lineTotal: lineTotal,
              basketTotal: basketTotal,
              basketWithLines: basketWithLines,
              yoyDiff: yoyDiff,
              shopCompare: shopCompare,
              quizScore: quizScore,
              checklistProgress: checklistProgress };
  if (typeof module !== "undefined") { module.exports = api; }
  else { root.RashanPakLogic = api; }
})(typeof window !== "undefined" ? window : globalThis);
