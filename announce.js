import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { indexNowKey, renderPages, website } from "./build.js";

// Tells search engines which pages changed, through https://www.indexnow.org.
// Bing, Yandex, Naver and others share what one of them receives. The website
// is published between the two steps, because the first one compares the new
// pages with the published ones, and the engines read the pages after the second.
//
//   node announce.js find   writes the changed addresses into changed.json
//   node announce.js send   sends them

const list = new URL("changed.json", import.meta.url);

/** The addresses to send: `published` gives the text of a file, or undefined. */
export async function findChanged(published) {
  const addresses = Object.entries(renderPages()).map(([path, html]) => ({
    address: website + path.replace(/(^|\/)index\.html$/, "$1"),
    path,
    html,
  }));
  // The first time, the engines don't know any page yet.
  const known = (await published(`${indexNowKey}.txt`)) !== undefined;
  const changed = [];
  for (const { address, path, html } of addresses)
    if (!known || (await published(path)) !== html) changed.push(address);
  return changed;
}

/** What IndexNow expects. */
export const messageFor = (addresses) => ({
  host: new URL(website).host,
  key: indexNowKey,
  urlList: addresses,
});

async function published(path) {
  // The query avoids copies that are kept for ten minutes, also of a missing key.
  const response = await fetch(`${website}${path}?before=${Date.now()}`);
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.text();
}

async function send(addresses) {
  if (!addresses.length) return console.log("No page changed");
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(messageFor(addresses)),
  });
  // 202 means that the key is still to be checked.
  if (![200, 202].includes(response.status))
    throw new Error(`IndexNow: ${response.status} ${await response.text()}`);
  console.log(`Sent ${addresses.length} pages: ${response.status}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const step = process.argv[2];
  if (step === "find") {
    const changed = await findChanged(published);
    writeFileSync(list, JSON.stringify(changed));
    console.log(`${changed.length} pages changed`);
  } else if (step === "send") await send(JSON.parse(readFileSync(list)));
  else throw new Error("Use: node announce.js find, or send");
}
