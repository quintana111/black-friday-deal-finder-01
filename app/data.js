// FridayFinds deal data — every price was read on 27 Nov 2026 (15:05 WIB)
// from the store or a deals roundup that names the store. The discount
// percent on each deal is worked out from its sale and usual prices.
// Store links go to the store's own search for that product.
export const CHECKED_AT = "27 Nov 2026, 15:05 WIB";

const amazon = (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q);
const bestbuy = (q) => "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q);
const walmart = (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q);
const target = (q) => "https://www.target.com/s?searchTerm=" + encodeURIComponent(q);

export const DEALS = [
  {
    id: "airpods-pro-3-target", name: "Apple AirPods Pro 3", category: "Electronics",
    store: "Target", sale: 149.99, usual: 249.99,
    link: target("Apple AirPods Pro 3"),
    source: "TradingView, Black Friday 2026 tech deals, 27 Nov 2026",
    verdict: "new-low", verdictNote: "Lowest price reported among the major stores this Black Friday week — $100 under list.",
  },
  {
    id: "macbook-air-m5-amazon", name: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", category: "Electronics",
    store: "Amazon", sale: 1049, usual: 1299,
    link: amazon("Apple MacBook Air 13 inch M5"),
    source: "9to5Mac, Best Apple Black Friday deals, 19 Nov 2026",
    verdict: "strong", verdictNote: "$250 off the current MacBook Air — the biggest cut on this model this season.",
  },
  {
    id: "hp-omnibook-5-bestbuy", name: "HP OmniBook 5 14-inch 2K OLED Touch Laptop", category: "Electronics",
    store: "Best Buy", sale: 449.99, usual: 799.99,
    link: bestbuy("HP OmniBook 5 14 inch OLED"),
    source: "TradingView, Black Friday 2026 tech deals, 27 Nov 2026",
    verdict: "strong", verdictNote: "$350 off an OLED touchscreen laptop — nearly half price.",
  },
  {
    id: "tcl-65-fire-tv-bestbuy", name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV", category: "Electronics",
    store: "Best Buy", sale: 229.99, usual: 469.99,
    link: bestbuy("TCL 65 inch 4K Fire TV"),
    source: "BeeBulletin, Black Friday deals 2026, 24 Nov 2026",
    verdict: "strong", verdictNote: "More than half off a 65-inch 4K TV — the standout TV price of the week.",
  },
  {
    id: "hisense-65-roku-walmart", name: "Hisense 65-inch H5R1 4K Roku TV", category: "Electronics",
    store: "Walmart", sale: 228, usual: 398,
    link: walmart("Hisense 65 inch 4K Roku TV"),
    source: "TradingView, Black Friday 2026 tech deals, 27 Nov 2026",
    verdict: "strong", verdictNote: "$170 off a 65-inch 4K set — one of the cheapest big-screen prices anywhere.",
  },
  {
    id: "kindle-paperwhite-amazon", name: "Amazon Kindle Paperwhite (16GB)", category: "Electronics",
    store: "Amazon", sale: 129.99, usual: 199.99,
    link: amazon("Kindle Paperwhite 16GB"),
    source: "ComicBook, Amazon Black Friday Week sale, 19 Nov 2026",
    verdict: "strong", verdictNote: "$70 off the current Paperwhite — a deep cut for Amazon's own reader.",
  },
  {
    id: "fire-tv-stick-4k-plus-amazon", name: "Amazon Fire TV Stick 4K Plus", category: "Electronics",
    store: "Amazon", sale: 29, usual: 69,
    link: amazon("Fire TV Stick 4K Plus"),
    source: "TechResearchOnline, Black Friday sales 2026, 25 Nov 2026",
    verdict: "strong", verdictNote: "58% off — Fire TV sticks are routinely this cheap on sale, but this is the low end of that range.",
  },
  {
    id: "samsung-9100-pro-2tb-amazon", name: "Samsung 9100 Pro 2TB SSD", category: "Electronics",
    store: "Amazon", sale: 349.99, usual: 679.97,
    link: amazon("Samsung 9100 Pro 2TB SSD"),
    source: "TradingView, Black Friday 2026 tech deals, 27 Nov 2026",
    verdict: "strong", verdictNote: "Nearly half price on a flagship 2TB drive — a rare cut this deep on fast storage.",
  },
  {
    id: "google-home-speaker-bestbuy", name: "Google Home Speaker (all colours)", category: "Electronics",
    store: "Best Buy", sale: 79.99, usual: 100,
    link: bestbuy("Google Home Speaker"),
    source: "9to5Google deals, 12 Nov 2026",
    verdict: "new-low", verdictNote: "Reported as the lowest price ever for the new Google Home Speaker.",
  },
  {
    id: "airtag-2-4pack-amazon", name: "Apple AirTag 2 (4-pack)", category: "Electronics",
    store: "Amazon", sale: 70, usual: 99,
    link: amazon("Apple AirTag 2 4 pack"),
    source: "9to5Mac, Early Black Friday Apple deals, 14 Nov 2026",
    verdict: "new-low", verdictNote: "Matching the all-time low — about $17.50 per tracker.",
  },
  {
    id: "macbook-neo-amazon", name: "Apple MacBook Neo (256GB)", category: "Electronics",
    store: "Amazon", sale: 649, usual: 700,
    link: amazon("Apple MacBook Neo 256GB"),
    source: "9to5Mac, Deals: MacBook Neo, AirTag 2, Apple Watch, 18 Nov 2026",
    verdict: "routine", verdictNote: "A first discount on a brand-new model, but only 7% off — wait if you can.",
  },
  {
    id: "apple-tv-4k-amazon", name: "Apple TV 4K (4th generation)", category: "Electronics",
    store: "Amazon", sale: 289, usual: 299,
    link: amazon("Apple TV 4K 4th generation"),
    source: "9to5Mac, Best Apple Black Friday deals, 19 Nov 2026",
    verdict: "routine", verdictNote: "Only $10 off a just-launched box — a token discount, not a real deal.",
  },
  {
    id: "beats-solo-4-target", name: "Beats Solo 4 On-Ear Headphones", category: "Audio",
    store: "Target", sale: 79.99, usual: 199.99,
    link: target("Beats Solo 4 headphones"),
    source: "TradingView, Black Friday 2026 tech deals, 27 Nov 2026",
    verdict: "strong", verdictNote: "60% off — Solo 4s have sold near this price before, but rarely this low.",
  },
  {
    id: "beats-studio-pro-walmart", name: "Beats Studio Pro Headphones", category: "Audio",
    store: "Walmart", sale: 99, usual: 299,
    link: walmart("Beats Studio Pro headphones"),
    source: "TradingView, Black Friday 2026 tech deals, 27 Nov 2026",
    verdict: "strong", verdictNote: "Two-thirds off flagship Beats — the deepest Beats cut of the week.",
  },
  {
    id: "sony-xm5-bestbuy", name: "Sony WH-1000XM5 Noise-Cancelling Headphones", category: "Audio",
    store: "Best Buy", sale: 169, usual: 398,
    link: bestbuy("Sony WH-1000XM5 headphones"),
    source: "TradingView, Black Friday 2026 tech deals, 27 Nov 2026",
    verdict: "strong", verdictNote: "$229 off Sony's former flagship ANC headphones — a classic Black Friday price.",
  },
  {
    id: "bose-quietcomfort-amazon", name: "Bose QuietComfort Headphones", category: "Audio",
    store: "Amazon", sale: 169, usual: 359,
    link: amazon("Bose QuietComfort headphones"),
    source: "Neeshu, Black Friday deals 2026, 21 Nov 2026",
    verdict: "strong", verdictNote: "More than half off Bose's mainline noise-cancelling headphones.",
  },
  {
    id: "apple-watch-s12-amazon", name: "Apple Watch Series 12 GPS 42mm", category: "Wearables",
    store: "Amazon", sale: 329, usual: 399,
    link: amazon("Apple Watch Series 12 42mm GPS"),
    source: "9to5Mac, Best Apple Black Friday deals, 19 Nov 2026",
    verdict: "new-low", verdictNote: "Reported as the lowest price ever across the Series 12 line-up — $70 off.",
  },
  {
    id: "apple-watch-se3-amazon", name: "Apple Watch SE 3 (40mm)", category: "Wearables",
    store: "Amazon", sale: 199, usual: 249,
    link: amazon("Apple Watch SE 3 40mm"),
    source: "9to5Mac, Best Apple Black Friday deals, 19 Nov 2026",
    verdict: "strong", verdictNote: "$50 off Apple's budget watch — a solid cut on the entry model.",
  },
  {
    id: "switch-2-bundle-target", name: "Nintendo Switch 2 + Mario Kart World Bundle", category: "Gaming",
    store: "Target", sale: 499.99, usual: 549.99,
    link: target("Nintendo Switch 2 Mario Kart World bundle"),
    source: "BeeBulletin, Black Friday deals 2026, 24 Nov 2026",
    verdict: "routine", verdictNote: "The bundle saves $50 on the game — real, but the console itself is not discounted.",
  },
  {
    id: "dualsense-amazon", name: "PlayStation DualSense Wireless Controller", category: "Gaming",
    store: "Amazon", sale: 54.99, usual: 74.99,
    link: amazon("PlayStation DualSense wireless controller"),
    source: "ComicBook, Amazon Black Friday Week sale, 19 Nov 2026",
    verdict: "strong", verdictNote: "$20 off the standard PS5 controller — the usual Black Friday controller price.",
  },
  {
    id: "xbox-controller-amazon", name: "Xbox Wireless Controller", category: "Gaming",
    store: "Amazon", sale: 44.99, usual: 64.99,
    link: amazon("Xbox wireless controller"),
    source: "ComicBook, Amazon Black Friday Week sale, 19 Nov 2026",
    verdict: "strong", verdictNote: "31% off the standard Xbox controller — a genuine saving on a staple.",
  },
  {
    id: "nba-2k27-ps5-amazon", name: "NBA 2K27 (PlayStation 5)", category: "Gaming",
    store: "Amazon", sale: 29.99, usual: 69.99,
    link: amazon("NBA 2K27 PlayStation 5"),
    source: "ComicBook, Amazon Black Friday Week sale, 19 Nov 2026",
    verdict: "strong", verdictNote: "57% off a current sports title — cheap for a game released this year.",
  },
  {
    id: "dyson-airwrap-amazon", name: "Dyson Airwrap i.d. Multi-Styler", category: "Home & Kitchen",
    store: "Amazon", sale: 499, usual: 650,
    link: amazon("Dyson Airwrap i.d. multi-styler"),
    source: "Miami Herald, Amazon Black Friday gifts, 10 Nov 2026",
    verdict: "strong", verdictNote: "$151 off Dyson's flagship styler — the biggest Airwrap cut reported this season.",
  },
  {
    id: "kitchenaid-mixer-amazon", name: "KitchenAid Classic 4.5-Quart Tilt-Head Stand Mixer", category: "Home & Kitchen",
    store: "Amazon", sale: 280, usual: 400,
    link: amazon("KitchenAid Classic 4.5 quart stand mixer"),
    source: "Miami Herald, Amazon Black Friday gifts, 10 Nov 2026",
    verdict: "strong", verdictNote: "$120 off the classic mixer — a proper Black Friday kitchen price.",
  },
  {
    id: "vitamix-5200-amazon", name: "Vitamix 5200 Professional-Grade Blender", category: "Home & Kitchen",
    store: "Amazon", sale: 300, usual: 500,
    link: amazon("Vitamix 5200 blender"),
    source: "Miami Herald, Amazon Black Friday gifts, 10 Nov 2026",
    verdict: "strong", verdictNote: "$200 off a pro blender — 40% off is the low end for Vitamix.",
  },
  {
    id: "keurig-k-express-amazon", name: "Keurig K-Express Single-Serve Coffee Maker", category: "Home & Kitchen",
    store: "Amazon", sale: 60, usual: 90,
    link: amazon("Keurig K-Express coffee maker"),
    source: "Miami Herald, Amazon Black Friday gifts, 10 Nov 2026",
    verdict: "strong", verdictNote: "A third off a popular single-serve maker — a steady Black Friday price.",
  },
  {
    id: "ninja-kitchen-system-amazon", name: "Ninja Kitchen System with BlendSense", category: "Home & Kitchen",
    store: "Amazon", sale: 179, usual: 249,
    link: amazon("Ninja Kitchen System BlendSense"),
    source: "Neeshu, Black Friday deals 2026, 21 Nov 2026",
    verdict: "strong", verdictNote: "$70 off Ninja's blender system — a solid kitchen saving.",
  },
  {
    id: "gourmia-air-fryer-walmart", name: "Gourmia 8-Qt Digital Window Air Fryer", category: "Home & Kitchen",
    store: "Walmart", sale: 39, usual: 119,
    link: walmart("Gourmia 8 quart digital air fryer"),
    source: "Smart Spending Resources, Walmart Black Friday sale, 24 Nov 2026",
    verdict: "strong", verdictNote: "67% off — one of the cheapest large air fryers of the sale.",
  },
  {
    id: "lego-kylo-shuttle-walmart", name: "LEGO Star Wars Kylo Ren's Command Shuttle", category: "Toys",
    store: "Walmart", sale: 35, usual: 69.99,
    link: walmart("LEGO Star Wars Kylo Ren Command Shuttle"),
    source: "Smart Spending Resources, Walmart Black Friday sale, 24 Nov 2026",
    verdict: "strong", verdictNote: "Half price on a collectible Star Wars set — LEGO rarely goes this deep.",
  },
  {
    id: "lego-koenigsegg-walmart", name: "LEGO Technic Koenigsegg Jesko Absolut Hypercar", category: "Toys",
    store: "Walmart", sale: 24.99, usual: 49.99,
    link: walmart("LEGO Technic Koenigsegg Jesko Absolut"),
    source: "Smart Spending Resources, Walmart Black Friday sale, 24 Nov 2026",
    verdict: "strong", verdictNote: "Half price on a Technic hypercar — a genuine toy-bargain price.",
  },
  {
    id: "barbie-townhouse-amazon", name: "Barbie 3-Story Townhouse Playset", category: "Toys",
    store: "Amazon", sale: 79, usual: 114,
    link: amazon("Barbie 3-Story Townhouse playset"),
    source: "Miami Herald, Amazon Black Friday gifts, 10 Nov 2026",
    verdict: "strong", verdictNote: "$35 off Barbie's big playset — a fair saving on a top gift.",
  },
  {
    id: "fisher-price-beach-walmart", name: "Fisher-Price Little People Beach Day Adventure Set", category: "Toys",
    store: "Walmart", sale: 5, usual: 21.99,
    link: walmart("Fisher-Price Little People Beach Day Adventure"),
    source: "Smart Spending Resources, Walmart Black Friday sale, 24 Nov 2026",
    verdict: "strong", verdictNote: "77% off — the biggest percentage cut on the whole page, a true doorbuster price.",
  },
];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saving(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}
