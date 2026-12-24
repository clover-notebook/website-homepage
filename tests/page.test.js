import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { createGrid } from "../site/ascii/grid.js";
import { randomFrom } from "../site/ascii/math.js";
import { contactAddress } from "../site/contactAddress.js";
import { webpAtSpeed, webpLength } from "../site/clips.js";
import { scenes } from "../site/ascii/scenes.js";
import { renderPages } from "../build.js";
import { languages } from "../languages/index.js";

const site = new URL("../site/", import.meta.url);
const website = "https://clover-notebook.net/";
const pages = renderPages();
const html = pages["index.html"];
const css = readFileSync(new URL("style.css", site), "utf8");

test("every file and place the pages refer to exists", () => {
  const files = [...css.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
  let pictures = 0;
  for (const [page, text] of Object.entries(pages)) {
    const here = new URL(page, website);
    for (const [, link] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const { href, hash } = new URL(link, here);
      if (!href.startsWith(website)) continue;
      const file = href.slice(website.length).replace(/#.*/, "");
      const linked = pages[file.replace(/(^|\/)$/, "$1index.html")];
      if (!linked) files.push(file);
      else if (hash) assert.match(linked, new RegExp(`id="${hash.slice(1)}"`));
    }
    const shown = text.matchAll(/data-(clip|shot)="([\w-]+)"/g);
    for (const [, kind, name] of shown)
      for (const light of name === "themes" ? [""] : ["", "-light"])
        for (const end of kind === "clip" ? ["", "-still"] : [""]) {
          files.push(`media/${name}${light}${end}.webp`);
          pictures++;
        }
  }
  assert.ok(pictures > 50);
  for (const file of new Set(files))
    assert.ok(existsSync(new URL(file, site)), file);
});

const namesIn = (texts, before = "") =>
  Object.entries(texts).flatMap(([name, text]) =>
    typeof text === "string"
      ? [before + name]
      : namesIn(text, `${before}${name}.`),
  );
// The tags of a page with what isn't text, in any order, because a language
// can turn a sentence around. A missing link or a stray quote shows up here.
const tagsIn = (page) =>
  page
    .slice(page.indexOf("<main"))
    .match(/<[^>]+>/g)
    .map((tag) =>
      tag
        .replace(
          / (alt|title|aria-label|data-frame|placeholder)="[^"]*"/g,
          " $1",
        )
        .replace(/="\.\.\//g, '="')
        .replace(/\?lang=\w+/, "")
        .replace(/\s+/g, " "),
    )
    .sort();

test("C/C++ is never split across two lines", () => {
  for (const [path, page] of Object.entries(pages)) {
    const texts = page
      .slice(page.indexOf("<body"))
      .replace(/ class="together"/g, "");
    assert.equal(
      texts.split("C/C++").length,
      texts.split("<span>C/C++</span>").length,
      path,
    );
  }
});

for (const [language, texts] of Object.entries(languages)) {
  test(`${language} has every text`, () => {
    assert.deepEqual(namesIn(texts), namesIn(languages.en));
    for (const name of namesIn(texts)) {
      const text = name.split(".").reduce((group, key) => group[key], texts);
      assert.ok(text.trim(), name);
    }
  });
  test(`${language} has the pages of the English website`, () => {
    const folder = language === "en" ? "" : `${language}/`;
    for (const page of [
      "index.html",
      "get.html",
      "story.html",
      "contact.html",
    ]) {
      const text = pages[folder + page];
      assert.deepEqual(tagsIn(text), tagsIn(pages[page]), page);
      assert.doesNotMatch(text, /\{\{|undefined/);
      assert.match(text, new RegExp(`<html lang="${texts.locale}"`));
      assert.ok(
        text.includes(`ide.clover-notebook.net/`) || page !== "index.html",
      );
      assert.equal(text.includes("location.replace"), language === "en");
      // Whoever can't read the current language still finds theirs by its code.
      for (const other of Object.keys(languages))
        assert.match(
          text,
          new RegExp(`<a [^>]*data-language="${other}".*>\\(${other}\\)<`),
        );
      assert.match(text, new RegExp(`\\(${language}\\)</span>\\s*</summary>`));
    }
  });
}

/** Where the script of an English page sends a visitor. */
function openEnglish(page, visitor) {
  const [, script] = pages[page].match(
    /<script>([^<]*location\.replace[^<]*)<\/script>/,
  );
  let target;
  const location = {
    origin: "https://clover-notebook.net",
    search: visitor.search ?? "",
    hash: visitor.hash ?? "",
    replace: (address) => (target = address),
  };
  const localStorage = {
    getItem() {
      if (visitor.blocked) throw new Error("Storage is blocked");
      return visitor.choice ?? null;
    },
  };
  new Function("document", "navigator", "localStorage", "location", script)(
    { referrer: visitor.from ?? "" },
    { languages: visitor.languages },
    localStorage,
    location,
  );
  return target;
}

test("the first visit opens in the language of the browser", () => {
  const open = (languages, more) =>
    openEnglish("index.html", { languages, ...more });
  assert.equal(open(["fr-FR", "en-US"]), "fr/");
  assert.equal(open(["pt-PT"]), "pt/");
  assert.equal(open(["zh-Hans-CN"]), "zh/");
  assert.equal(open(["nl-NL", "de"]), "de/");
  assert.equal(open(["en-US", "fr"]), undefined);
  assert.equal(open(["nl"]), undefined);
  assert.equal(open(["ja"], { hash: "#get", search: "?a" }), "ja/?a#get");
  assert.equal(open(["ja"], { blocked: true }), "ja/");
  const get = openEnglish("get.html", { languages: ["it"], hash: "#desktop" });
  assert.equal(get, "it/get.html#desktop");
});

test("a chosen language wins over the one of the browser", () => {
  const open = (visitor) => openEnglish("index.html", visitor);
  assert.equal(open({ languages: ["fr"], choice: "en" }), undefined);
  assert.equal(open({ languages: ["fr"], choice: "es" }), "es/");
  assert.equal(open({ languages: ["fr"], choice: "gone" }), "fr/");
  // From the language menu, also when the choice could not be saved.
  const from = "https://clover-notebook.net/fr/";
  assert.equal(open({ languages: ["fr"], blocked: true, from }), undefined);
});

test("the home page shows the newest version", () => {
  const newest = pages["get.html"].match(/<option value="v[^>]*>([\d.]+)/)[1];
  const shown = html.match(/class="release"[\s\S]*?v([\d.]+)</)[1];
  assert.equal(shown, newest);
});

test("the examples on the page are the ones in the repository", () => {
  const panels = html.matchAll(/id="library-(\w+)"[^]*?<code>([^]*?)<\/code>/g);
  const shown = [...panels].map(([, name, code]) => [
    name,
    code
      .replace(/<\/?i[^>]*>/g, "")
      .replaceAll("&lt;", "<")
      .replaceAll("&gt;", ">")
      .replaceAll("&amp;", "&"),
  ]);
  const folder = new URL("../examples/libraries/", import.meta.url);
  assert.equal(shown.length, readdirSync(folder).length);
  for (const [name, code] of shown)
    assert.equal(
      code,
      readFileSync(new URL(`${name}.c`, folder), "utf8").trimEnd(),
    );
});

test("the length of a clip is read from its file", () => {
  const bytes = (name) =>
    new Uint8Array(readFileSync(new URL(`media/${name}.webp`, site))).buffer;
  const themes = webpLength(bytes("themes"));
  assert.ok(themes > 5000 && themes < 20000, `${themes} ms`);
  assert.equal(webpLength(bytes("themes-still")), 0);
  const slow = webpAtSpeed(bytes("themes"), 0.5);
  assert.equal(webpLength(slow), themes * 2);
  assert.equal(slow.byteLength, bytes("themes").byteLength);
});

test("every scene is listed and has a name", () => {
  const files = readdirSync(new URL("ascii/scenes/", site));
  assert.deepEqual(
    files.map((file) => file.replace(".js", "")).sort(),
    Object.keys(scenes).sort(),
  );
  assert.deepEqual(
    Object.keys(languages.en.script.scenes).sort(),
    Object.keys(scenes).sort(),
  );
});

// Node has no canvas. A drawing without any filled cell takes its place, so
// the letters and the logo are missing here, but their code still runs.
globalThis.Path2D ??= class {};
globalThis.document ??= {
  createElement: () => ({
    getContext: () =>
      new Proxy(
        {},
        {
          get: (_, name) =>
            name === "getImageData"
              ? (x, y, width, height) => ({
                  data: new Uint8Array(width * height * 4),
                })
              : () => {},
        },
      ),
  }),
};

for (const [id, scene] of Object.entries(scenes))
  for (const [columns, rows] of [
    [230, 70],
    [70, 40],
    [40, 12],
  ])
    test(`${id} draws valid light on ${columns} × ${rows}`, () => {
      const grid = createGrid(columns, rows, 1.9);
      const draw = scene.create(grid, randomFrom(3));
      let brightest = 0;
      for (let time = 0; time <= scene.seconds; time += 0.09) {
        grid.clear();
        draw(time);
        for (const value of grid.light) {
          assert.ok(value >= 0 && value <= 1.001, `${value} at ${time}`);
          if (value > brightest) brightest = value;
        }
      }
      if (!["logo", "title"].includes(id)) assert.ok(brightest > 0.4);
      // The still picture is drawn without what came before it.
      grid.clear();
      scene.create(grid, randomFrom(4))(scene.still);
    });

test("the sponsor's place draws any name, also while it changes", async () => {
  globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
  globalThis.document.documentElement ??= { dataset: { scheme: "dark" } };
  const { createSponsor } = await import("../site/ascii/sponsor.js");
  const sponsor = createSponsor("Your name");
  for (const [columns, rows] of [
    [110, 30],
    [40, 12],
  ]) {
    const grid = createGrid(columns, rows, 1.9);
    const draw = sponsor.scene.create(grid, randomFrom(3));
    for (let time = 0; time < 12; time += 0.09) {
      if (time > 6) sponsor.setText("A much longer name, on several lines ♣");
      grid.clear();
      draw(time);
      for (const value of grid.light)
        assert.ok(value >= 0 && value <= 1, `${value} at ${time}`);
    }
    assert.ok(grid.light.some((value) => value > 0.4));
  }
});

test("the contact address is never written where spam bots can read it", () => {
  const [, code] = pages["contact.html"].match(
    /id="contact-code">([^]*?)<\/code>/,
  );
  const address = contactAddress(code.replace(/<[^>]+>/g, ""));
  assert.match(address, /^[a-z]+@[a-z-]+\.[a-z]+$/);
  const root = new URL("../", import.meta.url);
  const [name] = address.split("@");
  for (const file of readdirSync(root, { recursive: true })) {
    if (/^(\.git|dist)\/|node_modules/.test(file)) continue;
    if (!/\.(html|js|css|md|c|h|json|yml|ccnb)$/.test(file)) continue;
    const text = readFileSync(new URL(file, root), "utf8").toLowerCase();
    assert.ok(!text.includes(address), file);
    assert.ok(!text.includes(`mailto:${name}`), file);
  }
  for (const [page, text] of Object.entries(pages))
    assert.ok(!text.includes(address), page);
});
