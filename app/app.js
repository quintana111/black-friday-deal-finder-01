// app.js — wires the controls to the deal list: search, category chips,
// store and discount filters, and sorting. Runs on first load too.
// The same state can be shared as a link: ?q=, ?category=, ?store=,
// ?min= and ?sort= set the controls on load.
import { DEALS, discountPct } from "./data.js";
import { CATEGORIES, filterDeals } from "./filters.js";
import { renderDeals, renderResultLine } from "./render.js";

const grid = document.getElementById("deal-grid");
const line = document.getElementById("result-line");
const emptyNote = document.getElementById("empty-note");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");
const chipsBox = document.getElementById("chips");

const controls = { query: "", category: "all", store: "all", minDiscount: 0, sort: "discount" };

function refresh() {
  const shown = filterDeals(DEALS, controls);
  renderDeals(grid, shown);
  renderResultLine(line, shown.length, DEALS.length);
  emptyNote.hidden = shown.length !== 0;
  document.getElementById("stat-count").textContent = String(DEALS.length);
  document.getElementById("stat-best").textContent =
    Math.max(...DEALS.map(discountPct)) + "%";
  document.getElementById("stat-lows").textContent = String(
    DEALS.filter((d) => d.verdict === "new-low").length,
  );
}

function buildChips() {
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip";
  all.textContent = "All";
  all.setAttribute("aria-pressed", "true");
  all.addEventListener("click", () => setCategory("all"));
  chipsBox.appendChild(all);
  for (const category of CATEGORIES) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = category;
    chip.setAttribute("aria-pressed", "false");
    chip.addEventListener("click", () => setCategory(category));
    chipsBox.appendChild(chip);
  }
}

function setCategory(category) {
  controls.category = category;
  categorySelect.value = category;
  for (const chip of chipsBox.children) {
    chip.setAttribute("aria-pressed", String(chip.textContent === category || (category === "all" && chip.textContent === "All")));
  }
  refresh();
}

searchInput.addEventListener("input", () => {
  controls.query = searchInput.value;
  refresh();
});
categorySelect.addEventListener("change", () => setCategory(categorySelect.value));
storeSelect.addEventListener("change", () => {
  controls.store = storeSelect.value;
  refresh();
});
discountSelect.addEventListener("change", () => {
  controls.minDiscount = Number(discountSelect.value);
  refresh();
});
sortSelect.addEventListener("change", () => {
  controls.sort = sortSelect.value;
  refresh();
});

buildChips();
applySharedLink();
refresh();

function applySharedLink() {
  const params = new URLSearchParams(location.search);
  const query = params.get("q");
  if (query) {
    controls.query = query;
    searchInput.value = query;
  }
  const category = params.get("category");
  if (category) setCategory(category);
  const store = params.get("store");
  if (store) {
    controls.store = store;
    storeSelect.value = store;
  }
  const min = Number(params.get("min"));
  if (min > 0) {
    controls.minDiscount = min;
    discountSelect.value = String(min);
  }
  const sort = params.get("sort");
  if (sort) {
    controls.sort = sort;
    sortSelect.value = sort;
  }
}
