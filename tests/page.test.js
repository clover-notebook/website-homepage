import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { createGrid } from "../site/ascii/grid.js";
import { randomFrom } from "../site/ascii/math.js";
import { webpAtSpeed, webpLength } from "../site/clips.js";
import {
  academyScenes,
  lowerScenes,
  scenes,
  topScenes,
} from "../site/ascii/scenes.js";
import { documentationPictures, renderPages, searchFiles } from "../build.js";
import { findChanged, messageFor } from "../announce.js";
import { documents, hashOf, tryLink } from "../docs/render.js";
import desktopNews from "../site/desktopNews.js";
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
  delete live["get.html"];
  assert.deepEqual(
    (await findChanged(async (path) => live[path])).sort(),
    [`${website}fr/`, `${website}get.html`].sort(),
  );
  const all = await findChanged();
  assert.equal(all.length, Object.keys(pages).length);
});

test("every page leads to the academy", () => {
  for (const [path, page] of Object.entries(pages)) {
    const [folder] = path.match(/^[a-z]{2}\//) ?? [""];
    const links = [
      ...page.matchAll(/<a href="([^"]*)"([^>]*)>\s*Academy\s*</g),
    ];
    // One is in the menu, and one in the footer for phones, which hide the menu.
    assert.equal(links.length, 2, path);
    for (const [, link] of links)
      assert.equal(
        new URL(link, website + path).href,
        `${website}${folder}academy/`,
      );
    const current = links[0][2].includes('aria-current="page"');
    assert.equal(current, path === `${folder}academy/index.html`, path);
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
        .replace(/ (alt|title|aria-label|data-frame)="[^"]*"/g, " $1")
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
      "get.html",
      "story.html",
      "academy/index.html",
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
  const plot = openEnglish("docs/plot.html", {
    languages: ["fr"],
    hash: "#plot",
  });
  assert.equal(plot, "../fr/docs/plot.html#plot");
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

test("each scene plays in one of the two large spaces, or for the academy", () => {
  assert.deepEqual(
    [...topScenes, ...lowerScenes, ...academyScenes].sort(),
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

/** Plays a scene while a hand does `gesture(pointer, time)`. */
function playWith(id, columns, rows, gesture, look = () => {}) {
  const grid = createGrid(columns, rows, 1.9);
  const draw = scenes[id].create(grid, randomFrom(3));
  for (let time = 0; time <= 9; time += 1 / 30) {
    gesture(grid.pointer, time, grid, draw);
    grid.clear();
    draw(time);
    look(grid, time);
  }
  return grid;
}

for (const id of Object.keys(scenes)) {
  const { interactive } = scenes[id].create(
    createGrid(70, 40, 1.9),
    randomFrom(3),
  );
  if (!interactive) continue;
  for (const [columns, rows] of [
    [150, 50],
    [48, 26],
  ])
    test(`${id} stays valid with a wild hand on ${columns} × ${rows}`, () => {
      const height = rows * 1.9;
      playWith(
        id,
        columns,
        rows,
        (pointer, time) => {
          const [x, y] = [
            columns * (0.5 + 0.6 * Math.sin(time * 7)),
            height * (0.5 + 0.6 * Math.cos(time * 5)),
          ];
          Object.assign(pointer, {
            vx: (x - pointer.x) * 30,
            vy: (y - pointer.y) * 30,
            x,
            y,
            over: time % 3 > 0.4,
            held: time % 3 > 1.5,
          });
          if (Math.floor(time * 30) % 11 === 0) pointer.taps.push([x, y]);
        },
        ({ light }, time) => {
          for (const value of light)
            assert.ok(value >= 0 && value <= 1.001, `${value} at ${time}`);
        },
      );
    });
  test(`${id} shows that a hand touched it`, () => {
    const touched = playWith(id, 110, 42, (pointer, time, { height }) => {
      const x = 40 + 30 * Math.sin(time * 4);
      const moving = time > 7.5;
      Object.assign(pointer, {
        vx: moving ? 120 * Math.cos(time * 4) : 0,
        x,
        y: height * 0.5,
        over: moving,
        held: moving,
      });
    });
    const alone = playWith(id, 110, 42, () => {});
    const changed = touched.light.filter(
      (value, i) => Math.abs(value - alone.light[i]) > 0.15,
    ).length;
    assert.ok(changed > 60, `only ${changed} cells changed`);
  });
}

test("A carried lantern moves the others, and none can be thrown away", () => {
  const centers = ({ light, columns }) => {
    let count = 0;
    for (let i = 0; i < light.length * 0.7; i++) if (light[i] > 0.4) count++;
    return count / columns;
  };
  let carried = false;
  const wild = playWith("lanterns", 90, 44, (pointer, time, grid, draw) => {
    if (time < 4) return;
    if (!carried) {
      for (let y = 5; y < 50 && !carried; y += 2)
        for (let x = 10; x < 80 && !carried; x += 2)
          if (draw.grabs(x, y)) {
            carried = true;
            Object.assign(pointer, { x, y });
          }
      assert.ok(carried);
    }
    const x = 45 + 40 * Math.sin(time * 9);
    Object.assign(pointer, {
      vx: (x - pointer.x) * 30,
      x,
      y: 30,
      over: true,
      held: true,
    });
    if (Math.floor(time * 30) % 5 === 0) pointer.taps.push([45, 40]);
  });
  const alone = playWith("lanterns", 90, 44, () => {});
  assert.ok(centers(wild) > centers(alone) * 0.4, "the sky is nearly empty");
});
