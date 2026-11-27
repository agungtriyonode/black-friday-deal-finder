// Filtering and sorting: pure functions over the deal list, so the grid, the
// count line and the detail page's "more like this" all agree. Nothing here
// touches the page; main.js owns state and rendering.

import { dealScore, discountPercent } from "./dealmath.js";

export const SORTS = [
  { id: "score", label: "Best deal score" },
  { id: "discount", label: "Biggest discount" },
  { id: "savings", label: "Most dollars saved" },
  { id: "price-asc", label: "Lowest price first" },
  { id: "price-desc", label: "Highest price first" },
];

export function blankFilters() {
  return { query: "", category: "All", store: "All", minDiscount: 0, sort: "score" };
}

function matchesQuery(deal, query) {
  if (!query) return true;
  const needle = query.trim().toLowerCase();
  const haystack = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
  return needle.split(/\s+/).every((word) => haystack.includes(word));
}

export function applyFilters(allDeals, filters) {
  const kept = allDeals.filter((deal) => {
    if (!matchesQuery(deal, filters.query)) return false;
    if (filters.category !== "All" && deal.category !== filters.category) return false;
    if (filters.store !== "All" && deal.store !== filters.store) return false;
    if (discountPercent(deal) < filters.minDiscount) return false;
    return true;
  });
  return sortDeals(kept, filters.sort);
}

export function sortDeals(list, sortId) {
  const rows = list.slice();
  if (sortId === "discount") {
    rows.sort((a, b) => discountPercent(b) - discountPercent(a) || a.price - b.price);
  } else if (sortId === "savings") {
    rows.sort((a, b) => (b.was - b.price) - (a.was - a.price) || discountPercent(b) - discountPercent(a));
  } else if (sortId === "price-asc") {
    rows.sort((a, b) => a.price - b.price);
  } else if (sortId === "price-desc") {
    rows.sort((a, b) => b.price - a.price);
  } else {
    rows.sort((a, b) => dealScore(b) - dealScore(a) || discountPercent(b) - discountPercent(a));
  }
  return rows;
}

// Deals in the same category as the one being read, best score first,
// skipping the deal itself — the detail page's "more like this" row.
export function relatedDeals(allDeals, deal, count) {
  return sortDeals(
    allDeals.filter((other) => other.id !== deal.id && other.category === deal.category),
    "score",
  ).slice(0, count);
}
