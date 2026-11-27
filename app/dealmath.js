// Deal arithmetic: every number the board shows comes from the two prices in
// deals.js, so a discount can never disagree with its prices. Money is
// formatted once, here, and every card and detail page reuses it.

export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, roundCents(deal.was - deal.price));
}

export function roundCents(value) {
  return Math.round(value * 100) / 100;
}

export function money(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}

// A 1-100 score that ranks deals for shoppers: mostly the discount, then the
// cash saved (capped, so a $1,000 TV cannot outrank a great small deal on
// savings alone), then the honesty signal's bonus.
export function dealScore(deal) {
  const pct = discountPercent(deal);
  const savePart = Math.min(dollarsSaved(deal), 150) / 5;
  const bonus = deal.signal === "new-low" ? 12 : deal.signal === "strong" ? 6 : 0;
  return Math.max(1, Math.min(100, Math.round(pct * 0.6 + savePart + bonus)));
}

export const SIGNAL_LABELS = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
};

export function signalLabel(deal) {
  return SIGNAL_LABELS[deal.signal] || "Checked deal";
}

// "27 Nov 2026" from an ISO timestamp, in UTC, so the board never shows a
// different day to a reader in another timezone.
export function checkDay(iso) {
  const date = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return date.getUTCDate() + " " + months[date.getUTCMonth()] + " " + date.getUTCFullYear();
}
