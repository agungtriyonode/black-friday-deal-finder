// Wiring: page state, hash routes and controls. The grid route is "#/" and
// each deal has its own page at "#/deal/<id>". Filters live in one object;
// every control change re-renders the grid from deals.js, never from the page.

import { CATEGORIES, CHECKED_TODAY, STORES, deals } from "./deals.js";
import { applyFilters, blankFilters, relatedDeals, SORTS } from "./dealfilters.js";
import { checkDay, discountPercent, dollarsSaved, money } from "./dealmath.js";
import { dealDetail, dealGrid, escapeHtml } from "./dealrender.js";

const app = document.getElementById("app");
const countLine = document.getElementById("count");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("categories");
const storePick = document.getElementById("store");
const discountPick = document.getElementById("min-discount");
const sortPick = document.getElementById("sort");
const clearBtn = document.getElementById("clear-filters");
const statsBar = document.getElementById("stats");

const filters = blankFilters();

function fillStats() {
  const best = Math.max.apply(null, deals.map(discountPercent));
  const totalSaved = deals.reduce((sum, deal) => sum + dollarsSaved(deal), 0);
  const storeCount = new Set(deals.map((deal) => deal.store)).size;
  statsBar.innerHTML =
    "<span><strong>" +
    deals.length +
    "</strong> deals checked</span>" +
    "<span><strong>" +
    storeCount +
    "</strong> stores</span>" +
    "<span>up to <strong>-" +
    best +
    "%</strong> off</span>" +
    "<span><strong>" +
    money(totalSaved) +
    "</strong> total savings</span>" +
    "<span>checked <strong>" +
    checkDay(CHECKED_TODAY) +
    "</strong></span>";
}

function fillControls() {
  categoryRow.innerHTML = ["All"].concat(CATEGORIES).map((name) =>
    '<button type="button" class="chip' +
    (filters.category === name ? " on" : "") +
    '" data-category="' +
    escapeHtml(name) +
    '">' +
    escapeHtml(name) +
    "</button>",
  ).join("");
  storePick.innerHTML = ["All"].concat(STORES).map((name) =>
    '<option value="' + escapeHtml(name) + '"' + (filters.store === name ? " selected" : "") + ">" +
    (name === "All" ? "All stores" : escapeHtml(name)) +
    "</option>",
  ).join("");
  discountPick.innerHTML = [0, 20, 30, 40, 50].map((cut) =>
    '<option value="' + cut + '"' + (filters.minDiscount === cut ? " selected" : "") + ">" +
    (cut === 0 ? "Any discount" : cut + "% off or more") +
    "</option>",
  ).join("");
  sortPick.innerHTML = SORTS.map((choice) =>
    '<option value="' + choice.id + '"' + (filters.sort === choice.id ? " selected" : "") + ">" +
    escapeHtml(choice.label) +
    "</option>",
  ).join("");
}

function showGrid() {
  const rows = applyFilters(deals, filters);
  countLine.textContent =
    rows.length === deals.length
      ? "Showing all " + deals.length + " deals"
      : "Showing " + rows.length + " of " + deals.length + " deals";
  app.innerHTML = dealGrid(rows);
}

function showDetail(id) {
  const deal = deals.find((row) => row.id === id);
  if (!deal) {
    countLine.textContent = "Deal not found";
    app.innerHTML =
      '<div class="empty"><h2>That deal is not on the board</h2>' +
      '<p><a href="#/">Back to all deals</a></p></div>';
    return;
  }
  countLine.textContent = deal.category + " · " + deal.store;
  app.innerHTML = dealDetail(deal, relatedDeals(deals, deal, 3));
}

function render() {
  fillControls();
  const hash = window.location.hash || "#/";
  const match = hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (match) showDetail(match[1]);
  else showGrid();
  window.scrollTo(0, 0);
}

searchBox.addEventListener("input", () => {
  filters.query = searchBox.value;
  if (window.location.hash !== "#/") window.location.hash = "#/";
  showGrid();
});

categoryRow.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-category]");
  if (!chip) return;
  filters.category = chip.getAttribute("data-category");
  if (window.location.hash !== "#/") window.location.hash = "#/";
  render();
});

storePick.addEventListener("change", () => {
  filters.store = storePick.value;
  if (window.location.hash !== "#/") window.location.hash = "#/";
  render();
});

discountPick.addEventListener("change", () => {
  filters.minDiscount = Number(discountPick.value);
  if (window.location.hash !== "#/") window.location.hash = "#/";
  render();
});

sortPick.addEventListener("change", () => {
  filters.sort = sortPick.value;
  if (window.location.hash !== "#/") window.location.hash = "#/";
  render();
});

clearBtn.addEventListener("click", () => {
  Object.assign(filters, blankFilters());
  searchBox.value = "";
  if (window.location.hash !== "#/") window.location.hash = "#/";
  render();
});

window.addEventListener("hashchange", render);

fillStats();
render();
