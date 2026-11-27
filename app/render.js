// renderDeals — builds the deal cards and the summary line.
// Every card shows product, store, sale price, usual price, discount,
// verdict badge with evidence, source and check time, and the store link.
import { CHECKED_AT, discountPct, saving } from "./data.js";

const VERDICT_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG PRICE",
  routine: "ROUTINE SALE",
};

export function money(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const card = document.createElement("article");
  card.className = "deal";
  card.innerHTML =
    '<div class="deal-top"><span>' + escapeHtml(deal.category) + "</span><span>" +
    escapeHtml(deal.store) + "</span></div>" +
    "<h3>" + escapeHtml(deal.name) + "</h3>" +
    '<div class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span>' +
    '<span class="off">-' + pct + "%</span></div>" +
    '<p class="save">You save ' + money(saving(deal)) + "</p>" +
    '<p><span class="badge badge-' + deal.verdict + '">' + VERDICT_LABEL[deal.verdict] + "</span></p>" +
    '<p class="verdict-note">' + escapeHtml(deal.verdictNote) + "</p>" +
    '<p class="meta">Price read: ' + escapeHtml(deal.source) + "<br>Checked " + CHECKED_AT + "</p>" +
    '<a class="store-link" href="' + escapeAttr(deal.link) + '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) + " &rarr;</a>";
  return card;
}

export function renderDeals(grid, deals) {
  grid.replaceChildren(...deals.map(dealCard));
}

export function renderResultLine(line, shown, total) {
  line.textContent =
    shown === total
      ? "Showing all " + total + " deals — best discounts first."
      : "Showing " + shown + " of " + total + " deals.";
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(text) {
  return escapeHtml(text).replace(/'/g, "&#39;");
}
