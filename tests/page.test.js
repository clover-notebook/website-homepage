import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { createGrid } from "../site/ascii/grid.js";
import { randomFrom } from "../site/ascii/math.js";
import { contactAddress } from "../site/contactAddress.js";
import { movement } from "../site/camera.js";
import { cameras } from "../site/cameras.js";
import { webpAtSpeed, webpLength } from "../site/clips.js";
import { lowerScenes, scenes, topScenes } from "../site/ascii/scenes.js";
import {
  documentationPictures,
  renderOldPages,
  renderPages,
  searchFiles,
} from "../build.js";
import { findChanged, messageFor } from "../announce.js";
import { documents, hashOf, tryLink } from "../docs/render.js";
import desktopNews from "../site/desktopNews.js";
import { languages } from "../languages/index.js";
import {
  versionOf,
  versionPage,
  versionScript,
  versionedFiles,
  withoutVersion,
} from "../versions.js";
import { amountsFor, formatPrice } from "../site/prices.js";

const site = new URL("../site/", import.meta.url);
const website = "https://clover-notebook.net/";
const pages = renderPages();
const oldPages = renderOldPages();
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
      if (documentationPictures[file]) continue;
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

test("the news about the desktop app is complete", () => {
  const style = readFileSync(new URL("news.css", site), "utf8");
  const dates = desktopNews.map(({ date }) => date);
  assert.deepEqual(dates, dates.toSorted().reverse());
  for (const { id, date, title, text, details, banner } of desktopNews) {
    assert.equal(new Date(date).toISOString().slice(0, 10), date);
    assert.ok(title && text && details.length, id);
    const [, tone] = banner.match(/--tone: var\((--[\w-]+)\)/);
    assert.ok(style.includes(`${tone}:`), tone);
    for (const [, names] of banner.matchAll(/ class="([^"]*)"/g))
      for (const name of names.split(" "))
        assert.match(style, new RegExp(`\\.${name}\\b`));
  }
  const ids = desktopNews.map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);
});

test("search engines find every page under one address", () => {
  const files = searchFiles();
  assert.match(files["robots.txt"], /^Sitemap: (.*)$/m);
  const [, sitemap] = files["robots.txt"].match(/^Sitemap: (.*)$/m);
  assert.equal(sitemap, `${website}sitemap.xml`);
  const listed = [...files["sitemap.xml"].matchAll(/<loc>(.*?)<\/loc>/g)];
  const own = Object.values(pages).map(
    (page) => page.match(/<link rel="canonical" href="([^"]+)"/)[1],
  );
  assert.deepEqual(listed.map((found) => found[1]).sort(), own.sort());
  assert.equal(new Set(own).size, own.length);
  for (const [path, page] of Object.entries(pages))
    assert.equal(
      page.match(/<link rel="canonical" href="([^"]+)"/)[1],
      website + path.replace(/(^|\/)index\.html$/, "$1"),
    );
});

test("Google can still see who owns the website", () => {
  const name = "googlebc82584e4de55747.html";
  assert.ok(
    existsSync(new URL(name, site)),
    `Don't remove site/${name}: Google checks it again and again, and without it Celeste loses access to Search Console.`,
  );
  assert.equal(
    readFileSync(new URL(name, site), "utf8"),
    `google-site-verification: ${name}`,
  );
});

test("search engines are told only about pages that changed", async () => {
  const keyFile = Object.keys(searchFiles()).find((name) =>
    /^[\da-f]{32}\.txt$/.test(name),
  );
  const { host, key, urlList } = messageFor([website]);
  assert.equal(host, "clover-notebook.net");
  assert.equal(`${key}.txt`, keyFile);
  assert.equal(searchFiles()[keyFile], key);
  assert.deepEqual(urlList, [website]);

  const live = { ...pages };
  assert.deepEqual(await findChanged(async (path) => live[path]), []);
  live["fr/index.html"] = "older";
  delete live["desktop.html"];
  assert.deepEqual(
    (await findChanged(async (path) => live[path])).sort(),
    [`${website}fr/`, `${website}desktop.html`].sort(),
  );
  const all = await findChanged();
  assert.equal(all.length, Object.keys(pages).length);
});

test("small screens have a button that opens the links of the bar", () => {
  for (const [path, page] of Object.entries(pages)) {
    const [, button] = page.match(/<button[^>]*popovertarget="([^"]*)"/);
    const [, menu] = page.match(
      new RegExp(`<nav id="${button}"[^>]* popover>([^]*?)</nav>`),
    );
    for (const link of [
      "desktop.html",
      "web-ide.html",
      "docs/",
      "contact.html",
    ])
      assert.ok(menu.includes(link), `${path} ${link}`);
  }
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
        .replace(/="(\.\.\/)+/g, '="')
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
  test(`${language} names the supported notebook languages and browser libraries`, () => {
    assert.match(texts.features.notebook, /C\+\+/);
    assert.match(texts.features.notebook, /C(?!\+)/);
    for (const name of ["raylib", "SDL3"]) {
      assert.ok(
        texts.libraries.text.replace(/<[^>]*>/g, "").includes(name),
        name,
      );
      assert.ok(texts.libraries.note.includes(name), name);
    }
  });
  test(`${language} has the pages of the English website`, () => {
    const folder = language === "en" ? "" : `${language}/`;
    for (const page of [
      "index.html",
      "desktop.html",
      "web-ide.html",
      "story.html",
      "contact.html",
      "support.html",
      "extensions/vscode.html",
      "extensions/clion.html",
      "extensions/codeblocks.html",
    ]) {
      const text = pages[folder + page];
      assert.deepEqual(tagsIn(text), tagsIn(pages[page]), page);
      assert.doesNotMatch(text, /\{\{|undefined/);
      assert.match(text, new RegExp(`<html lang="${texts.locale}"`));
      assert.ok(
        text.includes(`ide.clover-notebook.net/`) || page !== "index.html",
      );
      assert.equal(text.includes("navigator.languages"), language === "en");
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
  const [, script] = (pages[page] ?? oldPages[page]).match(
    /<script>([^<]*navigator\.languages[^<]*)<\/script>/,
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
  const plot = openEnglish("docs/plot.html", {
    languages: ["fr"],
    hash: "#plot",
  });
  assert.equal(plot, "../fr/docs/plot.html#plot");
});

test("the footer of every page leads to the contact", () => {
  for (const [path, page] of Object.entries(pages)) {
    const [folder] = path.match(/^[a-z]{2}\//) ?? [""];
    const footer = page.slice(page.indexOf("<footer>"));
    const [, link] = footer.match(/<a href="([^"]*contact\.html)">/);
    assert.equal(
      new URL(link, website + path).href,
      `${website}${folder}contact.html`,
    );
  }
});

test("old links to the sponsor area and the contact still lead there", () => {
  const visit = (page, path, hash, languages) => {
    const location = {
      origin: "https://clover-notebook.net",
      search: "",
      hash,
      replace: (address) => (location.target = address),
    };
    for (const [, script] of page.matchAll(
      /<script>([^<]*location\.replace[^<]*)<\/script>/g,
    ))
      new Function("document", "navigator", "localStorage", "location", script)(
        { referrer: "" },
        { languages },
        { getItem: () => null },
        location,
      );
    return location.target && new URL(location.target, website + path).href;
  };
  for (const language of Object.keys(languages)) {
    const folder = language === "en" ? "" : `${language}/`;
    const home = pages[`${folder}index.html`];
    const contact = `${website}${folder}contact.html`;
    const support = `${website}${folder}support.html#sponsor`;
    assert.equal(visit(home, folder, "#sponsor", ["en"]), support);
    const before = pages[`${folder}story.html`];
    assert.equal(visit(before, folder, "#sponsor", ["en"]), support);
    assert.equal(visit(before, folder, "#contact", ["en"]), contact);
    assert.equal(visit(home, folder, "", ["en"]), undefined);
    assert.equal(visit(before, folder, "", ["en"]), undefined);
    assert.ok(!before.includes("contact-code"));
    assert.ok(pages[`${folder}support.html`].includes(' id="sponsor"'));
  }
  // The language comes first, and its own page leads on from there.
  const french = (page, hash) => visit(page, "", hash, ["fr"]);
  assert.equal(
    french(pages["index.html"], "#sponsor"),
    `${website}fr/#sponsor`,
  );
  assert.equal(
    french(pages["story.html"], "#contact"),
    `${website}fr/story.html#contact`,
  );
});

test("old links to both editions and to parts of the home page still work", () => {
  const visit = (page, path, hash) => {
    const location = {
      origin: "https://clover-notebook.net",
      search: "",
      hash,
      replace: (address) => (location.target = address),
    };
    const [, script] = page.match(
      /<script>([^<]*location\.replace[^<]*)<\/script>/,
    );
    new Function("document", "navigator", "localStorage", "location", script)(
      { referrer: "" },
      { languages: ["en"] },
      { getItem: () => null },
      location,
    );
    return new URL(location.target, website + path).href;
  };
  for (const language of Object.keys(languages)) {
    const folder = language === "en" ? "" : `${language}/`;
    for (const [hash, target] of [
      ["", "#get"],
      ["#desktop", "desktop.html"],
      ["#desktop-news", "desktop.html#desktop-news"],
      [`#news-${desktopNews[0].id}`, `desktop.html#news-${desktopNews[0].id}`],
      ["#website", "web-ide.html"],
      ["#website-news", "web-ide.html#website-news"],
      ["#news-tour", "web-ide.html#news-tour"],
    ])
      assert.equal(
        visit(oldPages[`${folder}get.html`], `${folder}get.html`, hash),
        website + folder + target,
      );
    // The form for schools was on the page of the planned academy.
    for (const [hash, target] of [
      ["", ""],
      ["#tree", ""],
      ["#schools", "contact.html#schools"],
    ]) {
      const path = `${folder}academy/index.html`;
      assert.equal(
        visit(oldPages[path], path, hash),
        website + folder + target,
      );
    }
    assert.ok(pages[`${folder}contact.html`].includes(' id="schools"'));
    for (const [hash, page] of [
      ["#about", "story.html"],
      ["#libraries", "web-ide.html"],
      ["#private", "web-ide.html"],
      ["#custom", "web-ide.html"],
    ]) {
      const home = pages[`${folder}index.html`];
      assert.equal(visit(home, folder, hash), website + folder + page + hash);
      assert.ok(pages[folder + page].includes(` id="${hash.slice(1)}"`));
    }
  }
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
  const [desktop, online] = html
    .matchAll(/class="release"[^>]*>v([\d.]+)</g)
    .map(([, version]) => version);
  assert.equal(
    online,
    pages["web-ide.html"].match(/<option value="v[^>]*>([\d.]+)/)[1],
  );
  const app = pages["desktop.html"];
  assert.equal(desktop, app.match(/<option>([\d.]+)/)[1]);
  const installers = [
    ...app.matchAll(
      /desktop-ide\/releases\/download\/v([\d.]+)\/[^"]*?-([\d.]+)-/g,
    ),
  ];
  assert.equal(installers.length, 5);
  for (const [, tag, file] of installers)
    assert.deepEqual([tag, file], [desktop, desktop]);
});

test("the examples on the page are the ones in the repository", () => {
  const panels = pages["web-ide.html"].matchAll(
    /id="library-(\w+)"[^]*?<code>([^]*?)<\/code>/g,
  );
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

const unescape = (html) =>
  html
    .replace(/<[^>]*>/g, "")
    .replaceAll("&#123;", "{")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");

test("every program in the documentation opens in the IDE as it is shown", () => {
  for (const { name, tokens } of documents) {
    const page = pages[`docs/${name}.html`];
    const shown = [
      ...page.matchAll(
        /class="button try" href="([^"]*)"[^]*?<code>([^]*?)<\/code>/g,
      ),
    ];
    const written = tokens.filter(
      (token) => token.type === "code" && /\bmain\(/.test(token.text),
    );
    assert.ok(written.length && shown.length >= written.length, name);
    const names = new Set();
    for (const [, link, code] of shown) {
      const { origin, search, hash } = new URL(unescape(link));
      assert.equal(origin, "https://ide.clover-notebook.net");
      assert.equal(search, "?lang=en");
      const [, file, source] = /^#name=(\w+\.c(?:pp)?)&code=([\w-]+)$/.exec(
        hash,
      );
      assert.ok(!names.has(file), file);
      names.add(file);
      const opened = Buffer.from(source, "base64url").toString();
      assert.equal(opened, unescape(code) + "\n", file);
    }
  }
});

test("the IDE can recognize every program of the documentation", () => {
  // One value that the IDE's tests can be compared with: printf 'a.c\\0x' | sha256sum
  assert.equal(
    hashOf("a.c", "x"),
    "25ae5cdc295fbd530bb15d87fb08ba926b2b88cb5fa544cfbf178a7e60d19c94",
  );
  const { version, sha256 } = JSON.parse(
    readFileSync(new URL("../docs/examples.json", import.meta.url)),
  );
  assert.equal(version, 1);
  let programs = 0;
  for (const page of Object.values(pages))
    for (const [, link] of page.matchAll(
      /class="button try" href="([^"]*)"/g,
    )) {
      const parts = new URLSearchParams(new URL(unescape(link)).hash.slice(1));
      const code = Buffer.from(parts.get("code"), "base64url").toString();
      const hash = hashOf(parts.get("name"), code);
      assert.ok(
        sha256.includes(hash),
        `${parts.get("name")}: run docs/update.js`,
      );
      programs++;
    }
  assert.ok(programs > 100);
});

test("a program can have any characters", () => {
  const code = 'int a[1][1] = {{0}}; // é "<&>" 四';
  const link = new URL(tryLink("ja", "a.c", code));
  const source = new URLSearchParams(link.hash.slice(1)).get("code");
  assert.equal(Buffer.from(source, "base64url").toString(), code + "\n");
});

test("the documentation lists every function in every language", () => {
  for (const language of Object.keys(languages)) {
    const folder = language === "en" ? "" : `${language}/`;
    const overview = pages[`${folder}docs/index.html`];
    assert.doesNotMatch(overview, /\{\{|undefined/);
    for (const { name, functions } of documents) {
      assert.ok(functions.length, name);
      const page = pages[`${folder}docs/${name}.html`];
      assert.doesNotMatch(page, /\{\{|undefined/);
      for (const { id } of functions) {
        assert.ok(overview.includes(`href="${name}.html#${id}"`), id);
        assert.equal(page.split(`id="${id}"`).length, 2, `${name} ${id}`);
      }
    }
  }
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

test("the camera moves calmly and never leaves a clip", () => {
  for (const [name, path] of Object.entries(cameras)) {
    for (const [index, [at, zoom, x, y]] of path.entries()) {
      assert.ok(zoom >= 1 && zoom <= 2.8, `${name} comes too close`);
      for (const middle of [x, y])
        assert.ok(Math.abs(middle - 0.5) <= 0.5 - 0.5 / zoom + 0.001, name);
      const last = path[index - 1];
      if (last && last.slice(1).join() !== [zoom, x, y].join())
        assert.ok(at - last[0] >= 1400, `${name} moves too quickly`);
    }
    for (const light of ["", "-light"]) {
      const file = readFileSync(new URL(`media/${name}${light}.webp`, site));
      const length = webpLength(new Uint8Array(file).buffer);
      assert.ok(path.at(-1)[0] <= length, `${name}${light} ends too early`);
      // Without the mark for transparency, browsers draw later pictures wrong.
      assert.equal(file.toString("latin1", 12, 16), "VP8X");
      assert.equal(file[20], 0x12, name);
    }
  }
});

test("the camera follows the speed of a clip", () => {
  const path = [
    [0, 1, 0.5, 0.5],
    [1000, 1, 0.5, 0.5],
    [3000, 1.5, 0.3333, 0.6667],
  ];
  const frames = movement(path, 8000, 0.5);
  assert.deepEqual(
    frames.map(({ offset }) => offset),
    [0, 0.25, 0.75, 1],
  );
  assert.equal(frames[0].transform, "translate(0%, 0%) scale(1)");
  assert.equal(frames[2].transform, "translate(0%, -50%) scale(1.5)");
  assert.equal(frames[3].transform, frames[2].transform);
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

test("each scene plays in one of the two large spaces", () => {
  assert.deepEqual(
    [...topScenes, ...lowerScenes].sort(),
    Object.keys(scenes).sort(),
  );
  assert.ok(Math.abs(topScenes.length - lowerScenes.length) <= 5);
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

test("the pot is filled to scale, and stays valid while people play", async () => {
  const { createPlanter } = await import("../site/ascii/planter.js");
  const tapped = [];
  const planter = createPlanter(
    [
      { id: "low", tone: "gold", share: 0.25, words: "low " },
      { id: "high", tone: "violet", share: 0.75, words: "high " },
    ],
    (id) => tapped.push(id),
  );
  for (const [columns, rows] of [
    [110, 50],
    [40, 12],
  ]) {
    const grid = createGrid(columns, rows, 1.9);
    const draw = planter.scene.create(grid, randomFrom(3));
    for (let time = 0; time < 12; time += 0.05) {
      Object.assign(grid.pointer, {
        x: columns * (0.5 + 0.45 * Math.sin(time * 2.3)),
        y: grid.height * (0.5 + 0.5 * Math.sin(time)),
        vx: 90 * Math.sin(time * 9),
        over: true,
      });
      if (Math.floor(time * 20) % 3 === 0)
        grid.pointer.taps.push([grid.pointer.x, grid.pointer.y]);
      planter.setMilk((Math.floor(time) % 5) / 4);
      grid.clear();
      draw(time);
      for (const value of grid.light)
        assert.ok(value >= 0 && value <= 1, `${value} at ${time}`);
    }
    if (rows < 50) continue;
    const count = (tone) => grid.tone.filter((one) => one === tone).length;
    const [low, high] = [count(2), count(5)];
    assert.ok(Math.abs(high / low - 3) < 0.6, `${high} and ${low}`);
  }
  assert.deepEqual([...new Set(tapped)].sort(), [
    "cat",
    "high",
    "low",
    "milk",
    "time",
  ]);
});

test("the support page names the costs as they are", () => {
  for (const [language, { locale, script }] of Object.entries(languages)) {
    const amounts = amountsFor(locale);
    // What a gift would pay for is one of the costs, and never the milk.
    assert.deepEqual(Object.keys(script.gift), ["ai", "cloudflare", "domain"]);
    for (const text of Object.values(script.gift))
      assert.match(text, /<b>\{days\}<\/b>/, language);
    const { ai, cloudflare, domain, total } = amounts;
    // The milk is an extra without a price.
    assert.ok(!("milk" in amounts));
    assert.equal(total, ai + cloudflare + domain);
    const euros = ["de", "es", "fr", "it"].includes(language);
    assert.equal(formatPrice(locale, 1).includes("€"), euros, language);
    assert.equal(formatPrice(locale, 1).includes("$"), !euros, language);
    const folder = language === "en" ? "" : `${language}/`;
    const page = pages[`${folder}support.html`];
    for (const amount of Object.values(amounts))
      assert.ok(
        page.includes(formatPrice(locale, amount)),
        `${language} ${amount}`,
      );
  }
});

test("a new page never runs with scripts or styles from before", () => {
  const version = versionOf(site);
  assert.match(version, /^[\da-f]{10}$/);
  for (const [name, page] of Object.entries(pages)) {
    const versioned = versionPage(page, version);
    const loaded = [
      ...versioned.matchAll(
        /<(?:script[^>]* src|link rel="stylesheet" href)="([^"]+)"/g,
      ),
    ].map(([, address]) => address);
    assert.ok(loaded.length >= 4, name);
    for (const address of loaded)
      assert.ok(address.endsWith(`?v=${version}`), `${name} ${address}`);
    // Search engines are told about changed pages, not about new scripts.
    assert.equal(withoutVersion(versioned), page, name);
  }
  // One without it would even run twice, as another script.
  for (const path of versionedFiles(site).filter((path) => /js$/.test(path))) {
    const code = readFileSync(new URL(path, site), "utf8");
    const count = (text, what) => text.split(what).length - 1;
    const imports = code.match(/["'`]\.\.?\/[^"'`]*\.js["'`]/g) ?? [];
    assert.equal(
      count(versionScript(code, version), `.js?v=${version}"`),
      imports.length,
      path,
    );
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

test("the status page is only for those who know its address", () => {
  const status = readFileSync(
    new URL("../site/status/index.html", import.meta.url),
    "utf8",
  );
  assert.match(status, /<meta name="robots" content="noindex" \/>/);
  // Nothing that it shows may come from anywhere as HTML.
  assert.doesNotMatch(status, /innerHTML/);
  for (const [name, text] of Object.entries({ ...pages, ...searchFiles() }))
    assert.doesNotMatch(text, /["/]status\//, name);
});
