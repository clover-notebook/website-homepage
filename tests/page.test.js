import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { createGrid } from "../site/ascii/grid.js";
import { randomFrom } from "../site/ascii/math.js";
import { contactAddress } from "../site/contact.js";
import { webpAtSpeed, webpLength } from "../site/clips.js";
import { scenes } from "../site/ascii/scenes.js";

const site = new URL("../site/", import.meta.url);
const pages = readdirSync(site).filter((file) => file.endsWith(".html"));
const read = (file) => readFileSync(new URL(file, site), "utf8");
const html = read("index.html");
const css = readFileSync(new URL("style.css", site), "utf8");

test("every file and place the pages refer to exists", () => {
  const files = [...css.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
  let pictures = 0;
  for (const page of pages) {
    const text = read(page);
    for (const [, link] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (link.startsWith("https://")) continue;
      const [file, place] = link.split("#");
      files.push(file || page);
      if (place) assert.match(read(file || page), new RegExp(`id="${place}"`));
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
  for (const file of files) assert.ok(existsSync(new URL(file, site)), file);
});

test("all pages have the same header and footer", () => {
  const part = (page, tag) => {
    const [text] = read(page).match(new RegExp(`<${tag}[^]*?</${tag}>`));
    return text
      .replace(/ aria-current="page"/g, "")
      .replace(/index\.html/g, "")
      .replace(/aria-label="Clover Notebook, [^"]+"/, "")
      .replace(/href="(#top)?"/g, "home")
      .replace(/\s+/g, "");
  };
  for (const page of pages)
    for (const tag of ["header", "footer"])
      assert.equal(part(page, tag), part("index.html", tag), page);
});

test("the home page shows the newest version", () => {
  const newest = read("get.html").match(/<option value="v[^>]*>([\d.]+)/)[1];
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

test("every scene is listed", () => {
  const files = readdirSync(new URL("ascii/scenes/", site));
  assert.deepEqual(
    files.map((file) => file.replace(".js", "")).sort(),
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
  const address = contactAddress();
  assert.match(address, /^[a-z]+@[a-z-]+\.[a-z]+$/);
  const root = new URL("../", import.meta.url);
  const [name] = address.split("@");
  for (const file of readdirSync(root, { recursive: true })) {
    if (/^\.git\/|node_modules/.test(file)) continue;
    if (!/\.(html|js|css|md|c|h|json|yml|ccnb)$/.test(file)) continue;
    const text = readFileSync(new URL(file, root), "utf8").toLowerCase();
    assert.ok(!text.includes(address), file);
    assert.ok(!text.includes(`mailto:${name}`), file);
  }
});
