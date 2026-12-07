// RashanPak DOM smoke test — run with: node dom-smoke.js
// Executes data.js + logic.js + app.js in a tiny fake DOM (vm sandbox)
// and asserts the page renders the canonical figures.
// The price checker is seeded with atta at Rs 3,800 — Rs 529 over
// the PBS average of Rs 3,271.33.
var fs = require("fs");
var vm = require("vm");
var assert = require("assert");

function FakeEl(tag) {
  this.tagName = (tag || "div").toUpperCase();
  this.children = [];
  this._html = "";
  this.textContent = "";
  this.value = "";
  this.checked = false;
  this.disabled = false;
  this.className = "";
  this.style = {};
  this.listeners = {};
  this.attributes = {};
  this.type = "";
}
FakeEl.prototype.addEventListener = function (ev, fn) {
  (this.listeners[ev] = this.listeners[ev] || []).push(fn);
};
FakeEl.prototype.appendChild = function (child) { this.children.push(child); return child; };
FakeEl.prototype.setAttribute = function (k, v) { this.attributes[k] = v; };
FakeEl.prototype.getAttribute = function (k) { return this.attributes[k]; };
Object.defineProperty(FakeEl.prototype, "innerHTML", {
  get: function () { return this._html; },
  set: function (v) { this._html = String(v); this.children = []; }
});

var byId = {};
function el(id) {
  if (!byId[id]) byId[id] = new FakeEl("div");
  return byId[id];
}
var documentStub = {
  getElementById: el,
  createElement: function (tag) { return new FakeEl(tag); }
};
var store = {};
var localStorageStub = {
  getItem: function (k) { return store[k] || null; },
  setItem: function (k, v) { store[k] = String(v); }
};
function fire(id, ev, arg) {
  (byId[id].listeners[ev] || []).forEach(function (fn) { fn(arg || {}); });
}
function fireEl(node, ev, arg) {
  (node.listeners[ev] || []).forEach(function (fn) { fn(arg || {}); });
}

var sandbox = { document: documentStub, localStorage: localStorageStub, console: console,
  Date: Date, Math: Math, setInterval: function () { return 0; }, clearInterval: function () {} };
sandbox.window = sandbox;
vm.createContext(sandbox);
// Pre-seed the fake DOM with the defaults index.html declares in markup
// (the fake DOM does not parse value/selected/checked attributes).
el("check-item").value = "atta";
el("check-price").value = "3800";
["data.js", "logic.js", "app.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(f, "utf8"), sandbox, { filename: f });
});

var n = 0;
function eq(a, b, msg) { assert.strictEqual(a, b, msg); n++; }
function ok(v, msg) { assert.ok(v, msg); n++; }

// 1. Price checker is active on load; Rs 3,800 atta is OVER by Rs 529.
eq(el("section-checker").style.display, "block", "checker section shows on load");
eq(el("check-item").children.length, 12, "the item select renders 12 PBS items");
ok(el("check-result").innerHTML.indexOf("OVER THE PBS AVERAGE") !== -1, "Rs 3,800 atta is OVER THE PBS AVERAGE");
ok(el("check-result").innerHTML.indexOf("RS 529") !== -1, "the overcharge is Rs 529");
ok(el("check-result").innerHTML.indexOf("16.2%") !== -1, "the overcharge is 16.2%");
ok(el("check-result").innerHTML.indexOf("Rs 3,271.33") !== -1, "the PBS average is Rs 3,271.33");
ok(el("check-summary").textContent.indexOf("52.81%") !== -1, "the summary names atta up 52.81%");
eq(el("prices-list").children.length, 12, "the prices list renders 12 items");
ok(el("prices-list").children[0].innerHTML.indexOf("3,271.33") !== -1, "price 1 is atta Rs 3,271.33");
ok(el("prices-list").children[1].innerHTML.indexOf("138.85") !== -1, "price 2 is sugar Rs 138.85");
ok(el("prices-list").children[1].innerHTML.indexOf("-24.41%") !== -1, "sugar is down 24.41%");
ok(el("prices-list").children[6].innerHTML.indexOf("454.07") !== -1, "price 7 is chicken Rs 454.07");
// Sugar at Rs 180 is Rs 41 over, 29.6% over.
el("check-item").value = "sugar";
fire("check-item", "change");
eq(el("check-price").value, 139, "picking sugar sets the price to the rounded PBS average");
ok(el("check-result").innerHTML.indexOf("AT THE PBS AVERAGE") !== -1, "Rs 139 sugar is at the PBS average");
el("check-price").value = "180";
fire("check-price", "input");
ok(el("check-result").innerHTML.indexOf("OVER THE PBS AVERAGE") !== -1, "Rs 180 sugar is OVER THE PBS AVERAGE");
ok(el("check-result").innerHTML.indexOf("RS 41") !== -1, "Rs 180 sugar is Rs 41 over");
ok(el("check-result").innerHTML.indexOf("29.6%") !== -1, "Rs 180 sugar is 29.6% over");
el("check-price").value = "120";
fire("check-price", "input");
ok(el("check-result").innerHTML.indexOf("UNDER THE PBS AVERAGE") !== -1, "Rs 120 sugar is UNDER THE PBS AVERAGE");
el("check-item").value = "atta";
fire("check-item", "change");
el("check-price").value = "3800";
fire("check-price", "input");
ok(el("check-result").innerHTML.indexOf("OVER THE PBS AVERAGE") !== -1, "back to Rs 3,800 atta is OVER again");

// 2. Monthly planner: Basket A totals Rs 18,411; B Rs 15,058; C Rs 6,085.
fire("tab-planner", "click");
eq(el("section-planner").style.display, "block", "planner section shows on tab click");
eq(el("section-checker").style.display, "none", "checker section hides on tab click");
eq(el("basket-lines").children.length, 10, "Basket A renders 10 lines");
ok(el("basket-lines").children[0].children[0].children[0].textContent.indexOf("Wheat flour") !== -1, "line 1 is wheat flour");
ok(el("basket-lines").children[0].children[1].textContent.indexOf("Rs 6,543") !== -1, "line 1 is Rs 6,543");
ok(el("basket-lines").children[9].children[1].textContent.indexOf("Rs 633") !== -1, "line 10 is potatoes Rs 633");
ok(el("basket-total").innerHTML.indexOf("Rs 18,411") !== -1, "Basket A totals Rs 18,411");
ok(el("basket-total").innerHTML.indexOf("Fatima") !== -1, "Basket A is Fatima's");
eq(el("yoy-list").children.length, 3, "the year-ago list renders 3 items");
ok(el("yoy-list").children[0].innerHTML.indexOf("Rs 2,262") !== -1, "atta is Rs 2,262 more");
ok(el("yoy-list").children[1].innerHTML.indexOf("Rs 448") !== -1, "chicken is Rs 448 more");
ok(el("yoy-list").children[2].innerHTML.indexOf("Rs 224") !== -1, "sugar is Rs 224 less");
// Editable quantity: 3 bags of atta instead of 2 lifts the total by Rs 3,271.
var qtyInput = el("basket-lines").children[0].children[0].children[2].children[0];
qtyInput.value = "3";
fireEl(qtyInput, "input");
ok(el("basket-total").innerHTML.indexOf("Rs 21,682") !== -1, "3 bags of atta lifts Basket A to Rs 21,682");
// Basket B: family of 4, Karachi.
fire("basket-b", "click");
eq(el("basket-lines").children.length, 10, "Basket B renders 10 lines");
ok(el("basket-total").innerHTML.indexOf("Rs 15,058") !== -1, "Basket B totals Rs 15,058");
ok(el("basket-total").innerHTML.indexOf("Karachi") !== -1, "Basket B is the Karachi family of 4");
// Basket C: Bilal, single, Rawalpindi.
fire("basket-c", "click");
eq(el("basket-lines").children.length, 9, "Basket C renders 9 lines");
ok(el("basket-total").innerHTML.indexOf("Rs 6,085") !== -1, "Basket C totals Rs 6,085");
ok(el("basket-total").innerHTML.indexOf("Bilal") !== -1, "Basket C is Bilal's");
fire("basket-a", "click");
ok(el("basket-total").innerHTML.indexOf("Rs 18,411") !== -1, "back to Basket A restores Rs 18,411");

// 3. Where to buy: Utility Store saves Rs 1,975 a bag on atta.
fire("tab-shop", "click");
eq(el("section-shop").style.display, "block", "shop section shows on tab click");
eq(el("shop-list").children.length, 3, "the shop list renders 3 items");
ok(el("shop-list").children[0].innerHTML.indexOf("Rs 1,296") !== -1, "USC atta 20kg is Rs 1,296");
ok(el("shop-list").children[0].innerHTML.indexOf("Rs 1,975") !== -1, "USC atta saves Rs 1,975");
ok(el("shop-list").children[0].innerHTML.indexOf("Rs 3,100") !== -1, "mandi atta (sample) is Rs 3,100");
ok(el("shop-list").children[0].innerHTML.indexOf("Rs 3,450") !== -1, "kiryana atta (sample) is Rs 3,450");
ok(el("shop-list").children[1].innerHTML.indexOf("Rs 89") !== -1, "USC sugar is Rs 89/kg");
ok(el("shop-list").children[2].innerHTML.indexOf("Rs 937.50") !== -1, "USC ghee 2.5kg is Rs 937.50");
ok(el("shop-note").textContent.indexOf("July 2026") !== -1, "the shop note names July 2026");
ok(el("shop-note").textContent.indexOf("SAMPLE") !== -1, "the shop note says shop prices are sample");

// 4. Spotter: 8 quiz statements, 8 traps, 5 facts, quiz scoring.
fire("tab-spotter", "click");
eq(el("section-spotter").style.display, "block", "spotter section shows on tab click");
eq(el("quiz-list").children.length, 8, "quiz renders 8 statements");
eq(el("flags-list").children.length, 8, "flags list renders 8 traps");
eq(el("facts-strip").children.length, 5, "facts strip renders 5 facts");
ok(el("flags-list").children[0].innerHTML.indexOf("Rs 3,800") !== -1, "trap 1 names Rs 3,800");
ok(el("flags-list").children[1].innerHTML.indexOf("Underweight") !== -1, "trap 2 names the underweight bag");
ok(el("flags-list").children[2].innerHTML.indexOf("branded tin") !== -1, "trap 3 names the branded tin");
ok(el("flags-list").children[3].innerHTML.indexOf("Utility Store rate") !== -1, "trap 4 names the Utility Store rate");
ok(el("flags-list").children[4].innerHTML.indexOf("Rs 180") !== -1, "trap 5 names Rs 180");
ok(el("flags-list").children[5].innerHTML.indexOf("basmati") !== -1, "trap 6 names basmati");
ok(el("flags-list").children[6].innerHTML.indexOf("Mandi wholesale rate") !== -1, "trap 7 names the mandi wholesale rate");
ok(el("flags-list").children[7].innerHTML.indexOf("wet") !== -1, "trap 8 names wet chicken");
ok(el("facts-strip").children[0].innerHTML.indexOf("3,271.33") !== -1, "fact 1 names Rs 3,271.33");
ok(el("facts-strip").children[2].innerHTML.indexOf("51 items") !== -1, "fact 3 names 51 items");
ok(el("facts-strip").children[4].innerHTML.indexOf("18,411") !== -1, "fact 5 names Rs 18,411");
// children of each question: [text, True button, False button, reason]
function answerQuiz(i, choice) {
  var q = el("quiz-list").children[i];
  fireEl(q.children[choice === "true" ? 1 : 2], "click");
}
answerQuiz(0, "false"); answerQuiz(1, "false"); answerQuiz(2, "false");
answerQuiz(3, "false"); answerQuiz(4, "false"); answerQuiz(5, "false");
answerQuiz(6, "false"); answerQuiz(7, "true");
fire("quiz-btn", "click");
ok(el("quiz-result").innerHTML.indexOf("8 OF 8 RIGHT") !== -1, "all eight quiz answers right scores 8 of 8");
ok((store["rashanpak-quiz"] || "").indexOf("atta-3800") !== -1, "quiz answers persist in localStorage");

// 5. Before-you-pay checklist: 6 checks, localStorage ticks.
eq(el("checklist-list").children.length, 6, "checklist renders 6 checks");
ok(el("checklist-list").children[0].children[1].textContent.indexOf("PBS average") !== -1, "check 1 is the PBS average");
ok(el("checklist-list").children[1].children[1].textContent.indexOf("Weighed") !== -1, "check 2 is weighing the atta bag");
ok(el("checklist-list").children[2].children[1].textContent.indexOf("per-kg") !== -1, "check 3 is the per-kg price");
ok(el("checklist-list").children[3].children[1].textContent.indexOf("Rs 138.85") !== -1, "check 4 is the Rs 138.85 sugar comparison");
ok(el("checklist-list").children[4].children[1].textContent.indexOf("Utility Store") !== -1, "check 5 is the Utility Store first");
ok(el("checklist-list").children[5].children[1].textContent.indexOf("receipt") !== -1, "check 6 is the receipt");
ok(el("checklist-progress").textContent.indexOf("0 of 6 checked") !== -1, "the checklist starts at 0 of 6 checked");
// Tick two, then all six.
function tickCheck(i) {
  var item = el("checklist-list").children[i];
  item.children[0].checked = true;
  fireEl(item.children[0], "change");
}
tickCheck(0); tickCheck(1);
ok(el("checklist-progress").textContent.indexOf("2 of 6 checked") !== -1, "two checks ticked is 2 of 6 checked");
ok((store["rashanpak-checklist"] || "").indexOf("check-pbs") !== -1, "checklist ticks persist in localStorage");
tickCheck(2); tickCheck(3); tickCheck(4); tickCheck(5);
ok(el("checklist-progress").textContent.indexOf("6 of 6 checked") !== -1, "six checks ticked is 6 of 6 checked");
ok(el("checklist-progress").textContent.indexOf("all six checks done") !== -1, "all six checks done shows the pay line");

// 6. Reset restores the canonical defaults.
fire("reset-demo", "click");
eq(el("section-checker").style.display, "block", "reset returns to the checker tab");
ok(el("check-result").innerHTML.indexOf("OVER THE PBS AVERAGE") !== -1, "reset restores OVER THE PBS AVERAGE");
eq(el("check-item").value, "atta", "reset restores atta");
eq(el("check-price").value, "3800", "reset restores Rs 3,800");
ok(el("basket-total").innerHTML.indexOf("Rs 18,411") !== -1, "reset restores Basket A Rs 18,411");
ok(el("checklist-progress").textContent.indexOf("0 of 6 checked") !== -1, "reset restores 0 of 6 checked");

console.log("\n" + n + " DOM assertions passed.");
