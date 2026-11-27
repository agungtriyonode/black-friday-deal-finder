// Page HTML: the deal grid and the deal detail page, as strings. No network
// is involved — every string comes from deals.js — and no inline handlers:
// main.js wires clicks by delegation after render.

import { checkDay, dealScore, discountPercent, dollarsSaved, money, signalLabel } from "./dealmath.js";

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function signalPill(deal) {
  return (
    '<span class="signal signal-' +
    deal.signal +
    '">' +
    escapeHtml(signalLabel(deal)) +
    "</span>"
  );
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  return (
    '<article class="card" data-deal="' +
    escapeHtml(deal.id) +
    '">' +
    '<div class="card-top"><span class="off">-' +
    pct +
    '%</span><span class="store">' +
    escapeHtml(deal.store) +
    "</span></div>" +
    '<h3 class="card-title"><a href="#/deal/' +
    escapeHtml(deal.id) +
    '">' +
    escapeHtml(deal.title) +
    "</a></h3>" +
    '<p class="card-cat">' +
    escapeHtml(deal.category) +
    " · Score " +
    dealScore(deal) +
    "/100</p>" +
    '<p class="card-price"><span class="now">' +
    money(deal.price) +
    '</span> <s class="was">' +
    money(deal.was) +
    "</s></p>" +
    '<p class="card-save">Save ' +
    money(dollarsSaved(deal)) +
    " (" +
    pct +
    "% off)</p>" +
    '<p class="card-signal">' +
    signalPill(deal) +
    "</p>" +
    '<p class="card-checked">Checked ' +
    checkDay(deal.checked) +
    " · " +
    escapeHtml(deal.source) +
    "</p>" +
    '<p class="card-actions"><a class="btn" href="' +
    escapeHtml(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) +
    " →</a></p>" +
    "</article>"
  );
}

export function dealGrid(list) {
  if (list.length === 0) {
    return (
      '<div class="empty"><h2>No deals match that search</h2>' +
      "<p>Try a different word, or clear a filter — every deal on this board is listed below when nothing is filtered.</p></div>"
    );
  }
  return '<div class="grid">' + list.map(dealCard).join("") + "</div>";
}

export function dealDetail(deal, related) {
  const pct = discountPercent(deal);
  const also =
    deal.alsoAt != null
      ? '<p class="detail-also"><strong>Also at:</strong> ' + escapeHtml(deal.alsoAt) + "</p>"
      : "";
  const more =
    related.length === 0
      ? ""
      : '<h2 class="detail-more-title">More ' +
        escapeHtml(deal.category) +
        ' deals</h2><div class="grid">' +
        related.map(dealCard).join("") +
        "</div>";
  return (
    '<p class="back"><a href="#/">← All deals</a></p>' +
    '<article class="detail">' +
    '<div class="detail-head"><span class="off big">-' +
    pct +
    '%</span><span class="store">' +
    escapeHtml(deal.store) +
    "</span>" +
    signalPill(deal) +
    "</div>" +
    '<h2 class="detail-title">' +
    escapeHtml(deal.title) +
    "</h2>" +
    '<p class="detail-cat">' +
    escapeHtml(deal.category) +
    " · Deal score " +
    dealScore(deal) +
    "/100</p>" +
    '<p class="detail-price"><span class="now big">' +
    money(deal.price) +
    '</span> <s class="was">' +
    money(deal.was) +
    "</s></p>" +
    '<p class="detail-math">' +
    money(deal.was) +
    " − " +
    money(deal.price) +
    " = " +
    money(dollarsSaved(deal)) +
    " saved (" +
    pct +
    "% off)</p>" +
    '<p class="detail-evidence"><strong>Is it really a deal?</strong> ' +
    escapeHtml(deal.evidence) +
    "</p>" +
    also +
    '<p class="detail-checked">Price checked ' +
    checkDay(deal.checked) +
    " · Source: " +
    escapeHtml(deal.source) +
    "</p>" +
    '<p class="detail-actions"><a class="btn big" href="' +
    escapeHtml(deal.url) +
    '" target="_blank" rel="noopener">View this deal at ' +
    escapeHtml(deal.store) +
    " →</a></p>" +
    '<p class="detail-note">The link opens the store’s own search for this exact product. Prices change fast on Black Friday — the store page is the final word.</p>' +
    "</article>" +
    more
  );
}
