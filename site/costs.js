import { createBottle } from "./ascii/bottle.js";
import { createStage } from "./ascii/stage.js";
import { formatPrice, prices } from "./prices.js";
import { texts } from "./texts.js";
import "./page.js";

// What Clover Notebook costs, as a bottle of milk on the support page. The list
// beside it says the same without it. Every layer is as large as its price.
const total = Object.values(prices).reduce((a, b) => a + b);
const layers = [
  { id: "domain", tone: "gold", words: "clover-notebook.net * " },
  { id: "cloudflare", tone: "rose", words: "Cloudflare * sign in * " },
  { id: "ai", tone: "violet", words: "Claude + ChatGPT + " },
].map((layer) => ({ ...layer, share: prices[layer.id] / total }));
const sips = 4;

const element = document.getElementById("bottle");
const costs = [...document.querySelectorAll("[data-cost]")];
const sip = document.getElementById("sip");
const sipText = document.getElementById("sip-text");

const bottle = createBottle(layers, (id) => {
  const cost = costs.find(({ dataset }) => dataset.cost === id);
  if (cost.open && id === "milk") drink();
  cost.open = true;
});
const stage = createStage(element, {
  order: [bottle.scene],
  cell: (width) => Math.max(3.6, Math.min(6, width / 100)),
});

for (const cost of costs)
  cost.addEventListener("toggle", () => {
    // Opening one closes the one before, which tells about itself later.
    bottle.choose(costs.find(({ open }) => open)?.dataset.cost);
    stage.refresh();
  });
bottle.choose(costs.find(({ open }) => open)?.dataset.cost);

let left = sips;
function drink() {
  left = left ? left - 1 : sips;
  bottle.setMilk(left / sips);
  sip.textContent = left ? texts.milk.sip : texts.milk.pour;
  sipText.textContent =
    left === sips ? texts.milk.full : left ? texts.milk.less : texts.milk.empty;
  stage.refresh();
}
sip.onclick = drink;

// How many days of a year a gift would pay for.
const gift = document.getElementById("gift");
const { lang } = document.documentElement;
const days = new Intl.NumberFormat(lang, {
  style: "unit",
  unit: "day",
  unitDisplay: "long",
  maximumFractionDigits: 0,
  numberingSystem: "latn",
});
function showGift() {
  const amount = gift.valueAsNumber;
  document.getElementById("gift-amount").textContent = formatPrice(
    lang,
    amount,
  );
  for (const row of document.querySelectorAll("[data-gift]"))
    row.querySelector("dd").textContent = days.format(
      Math.max(1, Math.round((amount / prices[row.dataset.gift]) * 365)),
    );
}
gift.oninput = showGift;
showGift();
