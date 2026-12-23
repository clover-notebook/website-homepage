import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { createGrid } from "../site/ascii/grid.js";
import { randomFrom } from "../site/ascii/math.js";
import { webpAtSpeed, webpLength } from "../site/clips.js";
import { scenes } from "../site/ascii/scenes.js";

const site = new URL("../site/", import.meta.url);
const html = readFileSync(new URL("index.html", site), "utf8");
const css = readFileSync(new URL("style.css", site), "utf8");

test("every file and place the page refers to exists", () => {
  const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const fonts = [...css.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
  for (const link of [...links, ...fonts]) {
    if (link.startsWith("https://")) continue;
    if (link.startsWith("#"))
      assert.match(html, new RegExp(`id="${link.slice(1)}"`));
    else assert.ok(existsSync(new URL(link, site)), link);
  }
  const themes = (name) => (name === "themes" ? [""] : ["", "-light"]);
  const pictures = [...html.matchAll(/data-(clip|shot)="([\w-]+)"/g)].flatMap(
    ([, kind, name]) =>
      themes(name).flatMap((light) =>
        (kind === "clip" ? ["", "-still"] : [""]).map(
          (end) => `media/${name}${light}${end}.webp`,
        ),
      ),
  );
  assert.ok(pictures.length > 50);
  for (const picture of pictures)
    assert.ok(existsSync(new URL(picture, site)), picture);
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
  const read = (name) =>
    new Uint8Array(readFileSync(new URL(`media/${name}.webp`, site))).buffer;
  const themes = webpLength(read("themes"));
  assert.ok(themes > 5000 && themes < 20000, `${themes} ms`);
  assert.equal(webpLength(read("themes-still")), 0);
  const slow = webpAtSpeed(read("themes"), 0.5);
  assert.equal(webpLength(slow), themes * 2);
  assert.equal(slow.byteLength, read("themes").byteLength);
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
