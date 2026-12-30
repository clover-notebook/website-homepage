// What Clover Notebook costs in a year, in euros and approximately. The support
// page, its picture and its calculator all take their numbers from here.
export const prices = {
  // Claude, ChatGPT and Gemini together.
  ai: 270,
  cloudflare: 180,
  domain: 50,
};
// An extra beside them, which is never part of the total.
const milk = 528;
// Only planned, and the one price that is in dollars.
const apple = 99;

// Dollars for one euro: the reference rate of the ECB on December 28, 2026.
const rate = 1.0677;
const withEuros = ["de", "es", "fr", "it"];
const hasEuros = (locale) => withEuros.includes(locale.split("-")[0]);

/**
 * Every amount that the texts can name, in the currency of a language.
 * Converted ones are round numbers, because all of them are approximate.
 */
export function amountsFor(locale) {
  const euros = hasEuros(locale);
  const convert = (amount) =>
    euros ? amount : Math.round((amount * rate) / 5) * 5;
  const costs = Object.fromEntries(
    Object.entries(prices).map(([name, price]) => [name, convert(price)]),
  );
  return {
    ...costs,
    total: Object.values(costs).reduce((a, b) => a + b),
    milk: convert(milk),
    apple: euros ? Math.round(apple / rate) : apple,
  };
}

/** Writes an amount as people do in a language. */
export const formatPrice = (locale, amount) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency: hasEuros(locale) ? "EUR" : "USD",
    maximumFractionDigits: 0,
    // The texts in Arabic use these digits too.
    numberingSystem: "latn",
  }).format(amount);
