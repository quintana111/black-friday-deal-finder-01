// filterDeals — pure filtering and sorting for the deal finder.
// Takes the full deal list and the current controls, returns a new list.
import { discountPct, saving } from "./data.js";

export function filterDeals(deals, controls) {
  const query = (controls.query || "").trim().toLowerCase();
  const kept = deals.filter((deal) => {
    if (controls.category !== "all" && deal.category !== controls.category) return false;
    if (controls.store !== "all" && deal.store !== controls.store) return false;
    if (discountPct(deal) < controls.minDiscount) return false;
    if (query) {
      const haystack = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
  return sortDeals(kept, controls.sort);
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "saving") list.sort((a, b) => saving(b) - saving(a));
  else if (sort === "price-low") list.sort((a, b) => a.sale - b.sale);
  else if (sort === "price-high") list.sort((a, b) => b.sale - a.sale);
  else list.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
  return list;
}

export const CATEGORIES = ["Electronics", "Audio", "Wearables", "Gaming", "Home & Kitchen", "Toys"];
