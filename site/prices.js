// What Clover Notebook costs in a year, in euros and approximately. The support
// page, its bottle and its calculator all take their numbers from here.
const claude = 300;
const chatgpt = 240;

export const prices = {
  milk: 528,
  ai: claude + chatgpt,
  cloudflare: 180,
  domain: 50,
};
const sum = (list) => list.reduce((a, b) => a + b);
const { milk, ...project } = prices;

/** Every amount that the texts can name. */
export const amounts = {
  ...prices,
  claude,
  chatgpt,
  project: sum(Object.values(project)),
  // All of them are approximate, so their sum is a round number.
  total: Math.round(sum(Object.values(prices)) / 10) * 10,
};

/** Writes an amount as people do in a language. */
export const formatPrice = (locale, amount) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    // The texts in Arabic use these digits too.
    numberingSystem: "latn",
  }).format(amount);
