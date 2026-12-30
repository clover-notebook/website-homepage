import { createPlanter } from "./ascii/planter.js";
import { createStage } from "./ascii/stage.js";
import { amountsFor, formatPrice, prices } from "./prices.js";
import { texts } from "./texts.js";
import "./page.js";

// What Clover Notebook costs in a year, as the layers of a pot that its clover
// grows from. The list beside it says the same without it. Every layer is as
// large as its price. The milk and the cat food are an extra beside them,
// and share a line of the list.
const total = Object.values(prices).reduce((a, b) => a + b);
const layers = [
  { id: "domain", tone: "gold", words: "clover-notebook.net * " },
  { id: "cloudflare", tone: "rose", words: "Cloudflare * sign in * " },
  { id: "ai", tone: "violet", words: "Claude * ChatGPT * Gemini * " },
].map((layer) => ({ ...layer, share: prices[layer.id] / total }));

const costs = [...document.querySelectorAll("[data-cost]")];
const planter = createPlanter(layers, (id) => {
  const line = id === "cat" ? "milk" : id;
  const cost = costs.find(({ dataset }) => dataset.cost === line);
  if (cost.open && id === "milk") drink();
  cost.open = true;
});
const stage = createStage(document.getElementById("planter"), {
  order: [planter.scene],
  cell: (width) => Math.max(3.6, Math.min(6, width / 100)),
});

const choose = () =>
  planter.choose(costs.find(({ open }) => open)?.dataset.cost);
for (const cost of costs)
  cost.addEventListener("toggle", () => {
    // Opening one closes the one before, which tells about itself later.
    choose();
    stage.refresh();
  });
choose();

const sips = 4;
const sip = document.getElementById("sip");
const sipText = document.getElementById("sip-text");
let left = sips;
function drink() {
  left = left ? left - 1 : sips;
  planter.setMilk(left / sips);
  sip.textContent = left ? texts.milk.sip : texts.milk.pour;
  sipText.textContent =
    left === sips ? texts.milk.full : left ? texts.milk.less : texts.milk.empty;
  stage.refresh();
}
sip.onclick = drink;

// How long a gift would pay for one of the costs. Every visit picks one at random.
const gift = document.getElementById("gift");
const { lang } = document.documentElement;
const amounts = amountsFor(lang);
const costsOfGift = Object.keys(texts.gift);
const funded = costsOfGift[Math.floor(Math.random() * costsOfGift.length)];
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
  const count = Math.max(1, Math.round((amount / amounts[funded]) * 365));
  // The texts are ours, and mark what stands out in them.
  document.getElementById("gift-days").innerHTML = texts.gift[funded].replace(
    "{days}",
    days.format(count),
  );
}
gift.oninput = showGift;
showGift();
