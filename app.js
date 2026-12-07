// RashanPak — page wiring. All rules live in logic.js; this file only renders.
// "Today" is pinned to 2026-12-07 so the sample figures (Rs 3,800,
// Rs 529 over, Rs 18,411/month, Rs 2,262 more on atta) stay stable
// no matter when you open it. PBS prices are the week ended
// 3 Dec 2026; Utility Store rates are the July 2026 notification.
(function () {
  var L = window.RashanPakLogic;
  var TODAY = "2026-12-07";
  var TODAY_LABEL = "7 Dec 2026";
  var STORE_QUIZ = "rashanpak-quiz";
  var STORE_CHECKLIST = "rashanpak-checklist";

  function el(id) { return document.getElementById(id); }

  function loadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fallback; }
    catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  var quizAnswers = loadJSON(STORE_QUIZ, {});
  var checklistChecked = loadJSON(STORE_CHECKLIST, {});
  var currentBasket = "A";
  var basketQtys = {};

  function itemById(id) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].id === id) return ITEMS[i];
    }
    return null;
  }
  function basketById(id) {
    for (var i = 0; i < BASKETS.length; i++) {
      if (BASKETS[i].id === id) return BASKETS[i];
    }
    return null;
  }

  // ---- Tabs ----
  var TABS = ["checker", "planner", "shop", "spotter"];
  function showTab(name) {
    TABS.forEach(function (t) {
      el("section-" + t).style.display = (t === name) ? "block" : "none";
      el("tab-" + t).className = "tab-btn" + (t === name ? " active" : "");
    });
  }
  TABS.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () { showTab(t); });
  });
  showTab("checker");

  // ---- Price checker ----
  function renderItemOptions() {
    var sel = el("check-item");
    sel.innerHTML = "";
    ITEMS.forEach(function (it) {
      var opt = document.createElement("option");
      opt.value = it.id;
      opt.textContent = it.name + " — " + it.unit + " (PBS " + it.pbsLabel + ")";
      sel.appendChild(opt);
    });
    sel.value = "atta";
  }
  renderItemOptions();
  function renderChecker() {
    var item = itemById(el("check-item").value) || ITEMS[0];
    var price = el("check-price").value;
    var res = L.priceCheck(item, price);
    var box = el("check-result");
    if (!res) {
      box.innerHTML = '<div class="alert warn"><strong>CHECK THE PRICE</strong>' +
        "<p>The shop price needs to be above Rs 0.</p></div>";
      el("check-summary").textContent = "";
      return;
    }
    var alertClass = res.diff > 0 ? "risk" : (res.diff === 0 ? "warn" : "ok");
    var dirWord = res.diff > 0 ? "OVER" : res.diff < 0 ? "UNDER" : "AT";
    box.innerHTML = '<div class="alert ' + alertClass + '"><strong>' + res.verdict +
      " \u2014 " + L.formatRs(Math.abs(res.diff)).toUpperCase() + " " + dirWord +
      " THE PBS AVERAGE</strong><p>" +
      L.formatRsDec(res.shopPrice) + " for " + item.name.toLowerCase() +
      " (" + item.unit + ") against the PBS average of " +
      L.formatRsDec(item.pbsPrice) + " (" + item.unit + ") — " +
      Math.abs(res.pct) + "% " + (res.diff > 0 ? "over" : res.diff < 0 ? "under" : "at") +
      ". " + item.note + ".</p></div>";
    el("check-summary").textContent = "PBS national average, week ended 3 Dec 2026. " +
      "Atta 20kg bag Rs 3,271.33 (up 52.81% in a year); sugar Rs 138.85/kg (down 24.41%); " +
      "chicken Rs 454.07/kg (up 32.75%). SPI: -0.26% on the week, +9.91% on the year.";
  }
  function renderPrices() {
    var box = el("prices-list");
    box.innerHTML = "";
    ITEMS.forEach(function (it) {
      var div = document.createElement("div");
      div.className = "bundle";
      var yoy = it.yoyPct === null ? "" : "<p>Year on year: " +
        (it.yoyPct > 0 ? "+" : "") + it.yoyPct + "%" +
        (it.yearAgo !== null ? " \u00b7 a year ago " + L.formatRsDec(it.yearAgo) : "") + "</p>";
      div.innerHTML = "<div><h3>" + it.name + " \u2014 " + it.unit + "</h3><p>" +
        it.note + ".</p>" + yoy + "</div>" +
        '<div class="recv">' + L.formatRsDec(it.pbsPrice) +
        "<span>PBS average</span></div>";
      box.appendChild(div);
    });
  }
  renderPrices();
  renderChecker();
  el("check-btn").addEventListener("click", renderChecker);
  el("check-price").addEventListener("input", renderChecker);
  el("check-item").addEventListener("change", function () {
    var item = itemById(el("check-item").value);
    el("check-price").value = item ? Math.round(item.pbsPrice) : "";
    renderChecker();
  });

  // ---- Monthly planner ----
  function loadBasket(id) {
    currentBasket = id;
    basketQtys = {};
    var b = basketById(id);
    b.lines.forEach(function (l) { basketQtys[l.itemId] = l.qty; });
    ["A", "B", "C"].forEach(function (k) {
      el("basket-" + k.toLowerCase()).className =
        "cat-btn" + (k === id ? " chosen" : "");
    });
    renderBasket();
  }
  function renderBasket() {
    var b = basketById(currentBasket);
    var box = el("basket-lines");
    box.innerHTML = "";
    var lines = b.lines.map(function (l) {
      return { itemId: l.itemId, label: l.label, qty: basketQtys[l.itemId],
               unit: l.unit, unitPrice: l.unitPrice };
    });
    lines.forEach(function (l) {
      var div = document.createElement("div");
      div.className = "bundle";
      var lt = L.lineTotal(l);
      var inner = document.createElement("div");
      var h = document.createElement("h3");
      h.textContent = l.label + " \u2014 " + l.unit;
      var p = document.createElement("p");
      p.textContent = "Qty: " + l.qty + " x " + L.formatRsDec(l.unitPrice);
      inner.appendChild(h);
      inner.appendChild(p);
      var qtyWrap = document.createElement("label");
      qtyWrap.textContent = "Qty ";
      var qtyInput = document.createElement("input");
      qtyInput.type = "number";
      qtyInput.value = String(l.qty);
      qtyInput.min = "0";
      qtyInput.step = "0.5";
      qtyInput.addEventListener("input", function () {
        var v = Number(qtyInput.value);
        if (!isNaN(v) && v >= 0) {
          basketQtys[l.itemId] = v;
          renderBasket();
        }
      });
      qtyWrap.appendChild(qtyInput);
      inner.appendChild(qtyWrap);
      var recv = document.createElement("div");
      recv.className = "recv";
      recv.textContent = L.formatRs(lt);
      var span = document.createElement("span");
      span.textContent = "per month";
      recv.appendChild(span);
      div.appendChild(inner);
      div.appendChild(recv);
      box.appendChild(div);
    });
    var total = L.basketTotal(lines);
    el("basket-total").innerHTML = "<strong>" + b.name + " \u2014 " + b.city +
      ": " + L.formatRs(total) + " / month</strong><p>" +
      "At PBS prices, week ended 3 Dec 2026. Change any quantity above and the total updates. " +
      "Basket " + b.id + " at the canonical quantities totals " + L.formatRs(b.total) + ".</p>";
  }
  ["A", "B", "C"].forEach(function (k) {
    el("basket-" + k.toLowerCase()).addEventListener("click", function () { loadBasket(k); });
  });
  loadBasket("A");
  function renderYoy() {
    var box = el("yoy-list");
    box.innerHTML = "";
    YOY.forEach(function (y) {
      var r = L.yoyDiff(y.yearAgo, y.now);
      var div = document.createElement("div");
      div.className = "bundle";
      div.innerHTML = "<div><h3>" + y.label + "</h3><p>" + y.note + ".</p><p>" +
        "A year ago " + L.formatRs(r.yearAgo) + " \u00b7 now " + L.formatRs(r.now) + "</p></div>" +
        '<div class="recv">' + (r.diff > 0 ? "+" : r.diff < 0 ? "\u2212" : "") +
        L.formatRs(Math.abs(r.diff)) + "<span>" +
        (r.diff > 0 ? "more a month" : r.diff < 0 ? "less a month" : "unchanged") +
        "</span></div>";
      box.appendChild(div);
    });
    el("yoy-note").textContent = "Year-ago prices: atta 20kg bag Rs 2,140.73 " +
      "(up 52.81%), chicken Rs 342.04/kg (up 32.75%), sugar Rs 183.69/kg (down 24.41%). " +
      "Same quantities as Fatima's basket: 40kg atta, 4kg chicken, 5kg sugar.";
  }
  renderYoy();

  // ---- Where to buy ----
  function renderShop() {
    var box = el("shop-list");
    box.innerHTML = "";
    SHOP_COMPARE.forEach(function (row) {
      var c = L.shopCompare(row);
      var div = document.createElement("div");
      div.className = "bundle best";
      div.innerHTML = "<div><h3>" + c.label + "</h3><p>" +
        "Utility Store (July 2026): " + L.formatRsDec(c.uscTotal) +
        " \u00b7 BISP: " + L.formatRsDec(c.bispTotal) +
        " \u00b7 cap " + c.cap + "</p><p>" +
        "Mandi (sample): " + L.formatRs(c.mandi) +
        " \u00b7 kiryana (sample): " + L.formatRs(c.kiryana) +
        " \u00b7 PBS average: " + L.formatRsDec(c.pbs) + "</p></div>" +
        '<div class="recv">' + L.formatRsDec(c.uscTotal) +
        "<span>saves " + L.formatRs(c.uscSaves) + " vs PBS</span></div>";
      box.appendChild(div);
    });
    el("shop-note").textContent = "Utility Store rates are the July 2026 " +
      "notification — check the current board in store. Mandi and kiryana prices are SAMPLE. " +
      "BISP families keep the old rates: atta Rs 40/kg, sugar Rs 70/kg, ghee Rs 300/kg.";
  }
  renderShop();

  // ---- Before-you-pay checklist (localStorage) ----
  function renderChecklist() {
    var box = el("checklist-list");
    box.innerHTML = "";
    CHECKLIST.forEach(function (s) {
      var div = document.createElement("div");
      div.className = "checklist-item" + (checklistChecked[s.id] ? " done" : "");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !!checklistChecked[s.id];
      input.addEventListener("change", function () {
        checklistChecked[s.id] = input.checked;
        saveJSON(STORE_CHECKLIST, checklistChecked);
        renderChecklist();
      });
      var label = document.createElement("label");
      label.textContent = s.text + " — " + s.note;
      div.appendChild(input);
      div.appendChild(label);
      box.appendChild(div);
    });
    var prog = L.checklistProgress(CHECKLIST, checklistChecked);
    el("checklist-progress").textContent = prog.text +
      (prog.allDone
        ? " — all six checks done. Weigh the bag, buy staples at the Utility Store within your cap first, and keep the receipt."
        : " — tick each check off before you pay. Checking the PBS average comes first.");
  }
  renderChecklist();

  // ---- Spotter quiz ----
  function renderQuiz() {
    var box = el("quiz-list");
    box.innerHTML = "";
    QUIZ.forEach(function (q) {
      var div = document.createElement("div");
      div.className = "spotter-q";
      var p = document.createElement("p");
      p.textContent = q.text;
      div.appendChild(p);
      ["true", "false"].forEach(function (choice) {
        var btn = document.createElement("button");
        btn.className = "flag-btn" + (quizAnswers[q.id] === choice ? " chosen" : "");
        btn.textContent = choice === "true" ? "True" : "False";
        btn.addEventListener("click", function () {
          quizAnswers[q.id] = choice;
          saveJSON(STORE_QUIZ, quizAnswers);
          renderQuiz();
        });
        div.appendChild(btn);
      });
      var why = document.createElement("p");
      why.className = "hint";
      why.textContent = quizAnswers[q.id]
        ? (quizAnswers[q.id] === q.answer ? "\u2713 Right. " : "\u2717 Not quite. ") + q.why
        : "Tap True or False to see why.";
      div.appendChild(why);
      box.appendChild(div);
    });
  }
  renderQuiz();
  el("quiz-btn").addEventListener("click", function () {
    var score = L.quizScore(QUIZ, quizAnswers);
    el("quiz-result").innerHTML = '<div class="alert ' + (score.allRight ? "ok" : "warn") +
      '"><strong>' + score.text.toUpperCase() + "</strong><p>" +
      (score.allRight
        ? "All eight right \u2014 you know the traps before you pay a rupee of ration wrong. The traps are: the Rs 3,800 atta bag, the underweight bag, loose ghee in a branded tin, the kiryana claiming the \u201cUtility Store rate\u201d, sugar still priced at Rs 180, old rice mixed into basmati, the \u201cmandi rate\u201d for 2kg, and chicken weighed wet. The real fact is the PBS average: a 20kg atta bag is Rs 3,271.33, week ended 3 Dec 2026."
        : "You answered " + score.answered + " of " + score.total +
          ". Read the reason under each statement, then try again \u2014 one missed trap can cost you Rs 529 of overcharge on a single atta bag.") +
      "</p></div>";
  });

  // ---- All 8 traps + facts strip ----
  function renderFlags() {
    var box = el("flags-list");
    box.innerHTML = "";
    RED_FLAGS.forEach(function (flag, i) {
      var div = document.createElement("div");
      div.className = "bundle";
      div.innerHTML = "<div><h3>" + (i + 1) + ". " + flag.title + "</h3><p>" +
        flag.detail + "</p></div>" +
        '<div class="recv"><span class="badge-risk">TRAP</span></div>';
      box.appendChild(div);
    });
    var facts = el("facts-strip");
    facts.innerHTML = "";
    FACTS.forEach(function (f) {
      var div = document.createElement("div");
      div.className = "bundle";
      div.innerHTML = "<div><h3>" + f + "</h3></div>" +
        '<div class="recv"><span class="badge-ok">\u2713 KNOW THIS</span></div>';
      facts.appendChild(div);
    });
  }
  renderFlags();

  el("reset-demo").addEventListener("click", function () {
    quizAnswers = {};
    checklistChecked = {};
    saveJSON(STORE_QUIZ, quizAnswers);
    saveJSON(STORE_CHECKLIST, checklistChecked);
    el("check-item").value = "atta";
    el("check-price").value = "3800";
    el("quiz-result").innerHTML = "";
    showTab("checker");
    renderChecker();
    loadBasket("A");
    renderQuiz();
    renderChecklist();
  });
})();
