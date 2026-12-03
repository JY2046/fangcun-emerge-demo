"use strict";

const elements = Object.fromEntries(
  ["overview", "workspace", "case-list", "case-template", "item-template", "quote-title",
   "quote-customer", "request-message", "request-link", "quote-items", "quote-total",
   "review-count", "quote-status", "lock-quote", "download-quote", "reset-review"]
    .map((id) => [id, document.getElementById(id)]),
);
const scenarios = window.fangcunCases;
const reviewByCase = new Map();
const formatter = new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY" });
let activeCase = null;

function money(amount) {
  return formatter.format(amount);
}

function setText(root, selector, value) {
  root.querySelector(selector).textContent = value;
}

function reviewFor(caseId) {
  if (!reviewByCase.has(caseId)) {
    reviewByCase.set(caseId, { confirmed: new Set(), locked: false });
  }
  return reviewByCase.get(caseId);
}

function renderCards() {
  for (const sample of scenarios) {
    const card = elements["case-template"].content.cloneNode(true);
    setText(card, ".case-title", sample.title);
    setText(card, ".case-brief", sample.customer_messages[0]);
    setText(card, ".case-total", money(sample.total));
    const link = card.querySelector(".case-link");
    link.href = "#case/" + sample.id;
    link.setAttribute("aria-label", "打开 " + sample.title);
    elements["case-list"].append(card);
  }
}

function renderSummary() {
  const review = reviewFor(activeCase.id);
  const count = review.confirmed.size;
  const complete = count === activeCase.items.length;
  elements["review-count"].textContent = count + " / " + activeCase.items.length;
  elements["lock-quote"].disabled = !complete;
  elements["lock-quote"].hidden = review.locked;
  elements["download-quote"].hidden = !review.locked;
  elements["reset-review"].hidden = !review.locked;
  elements["quote-status"].textContent = review.locked
    ? "已锁定 " + activeCase.version + "。示例 Excel 包含型号、数量、单价和出处。"
    : complete
      ? "报价项已全部复核，可以锁定版本。"
      : "逐项复核型号、数量与单价后可锁定。";
}

function renderCase(sample) {
  activeCase = sample;
  const review = reviewFor(sample.id);
  elements["quote-title"].textContent = sample.title;
  elements["quote-customer"].textContent = sample.customer + " · " + sample.deadline;
  elements["request-message"].textContent = sample.customer_messages[0];
  elements["request-link"].href = sample.requestPath;
  elements["quote-total"].textContent = money(sample.total);
  elements["download-quote"].href = sample.exportPath;
  elements["download-quote"].download = "方寸示例报价-" + sample.version + ".xlsx";
  elements["quote-items"].replaceChildren();

  for (const item of sample.items) {
    const card = elements["item-template"].content.cloneNode(true);
    setText(card, ".item-title", item.name);
    setText(card, ".item-spec", item.sku + " · " + item.spec);
    setText(card, ".item-total", money(item.quantity * item.unit_price));
    setText(card, ".item-calculation", item.quantity + " " + item.unit + " × " + money(item.unit_price));
    setText(card, ".item-evidence", item.evidence + " · 合成目录 V1");
    const checkbox = card.querySelector("input");
    checkbox.checked = review.confirmed.has(item.id);
    checkbox.disabled = review.locked;
    checkbox.setAttribute("aria-label", "复核 " + item.name);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) review.confirmed.add(item.id);
      else review.confirmed.delete(item.id);
      renderSummary();
    });
    elements["quote-items"].append(card);
  }

  elements.overview.hidden = true;
  elements.workspace.hidden = false;
  renderSummary();
}

function renderRoute(focusHeading = false) {
  const sample = scenarios.find((entry) => location.hash === "#case/" + entry.id);
  if (sample) {
    renderCase(sample);
    if (focusHeading) elements["quote-title"].focus();
    return;
  }
  activeCase = null;
  elements.workspace.hidden = true;
  elements.overview.hidden = false;
}

elements["lock-quote"].addEventListener("click", () => {
  if (!activeCase) return;
  const review = reviewFor(activeCase.id);
  if (review.confirmed.size !== activeCase.items.length) return;
  review.locked = true;
  for (const input of elements["quote-items"].querySelectorAll("input")) input.disabled = true;
  renderSummary();
  elements["download-quote"].focus();
});

elements["reset-review"].addEventListener("click", () => {
  if (!activeCase) return;
  reviewByCase.delete(activeCase.id);
  renderCase(activeCase);
  elements["quote-title"].focus();
});

renderCards();
renderRoute();
window.addEventListener("hashchange", () => renderRoute(true));
