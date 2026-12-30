import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { clips } from "./clips.js";
import { serve, Stage, usual } from "./stage.js";

// node recording/record.js folder-of-website-ide folder-for-pictures [name…]
const [ide, output] = process.argv.slice(2, 4).map((path) => resolve(path));
const names = process.argv.slice(4);
// THEMES=dark is enough to try something.
const themes = (process.env.THEMES ?? "dark,light").split(",");
const require = createRequire(join(ide, "package.json"));
const { chromium } = require("@playwright/test");
const load = (path) => import(pathToFileURL(join(ide, path)).href);
const { FakeGitHub } = await load("tests/fakeGitHub.ts");

const { address, server } = await serve(join(ide, "dist"));
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});

/** Runs in the page before the app: chance is the same in both themes. */
function withoutChance() {
  let seed = 7;
  Math.random = () => {
    seed = (seed * 48271) % 2147483647;
    return seed / 2147483647;
  };
  // Without a sign-in, a key opens the pretended GitHub.
  window.cloverSignIn = { clientId: "", app: "", helper: "" };
}
/** Runs in the page: puts a workspace where the app keeps it. */
async function store({ files, open, name, settings, records }) {
  const docs = files.map(({ name, ...rest }) => ({
    id: name,
    name,
    source: "",
    ...rest,
    ...(rest.bytes && { bytes: Uint8Array.from(rest.bytes) }),
  }));
  const database = await new Promise((done, fail) => {
    const request = indexedDB.open("clover-notebook-v1", 1);
    request.onupgradeneeded = () =>
      request.result.createObjectStore("workbench");
    request.onsuccess = () => done(request.result);
    request.onerror = () => fail(request.error);
  });
  const change = database.transaction("workbench", "readwrite");
  const workbench = change.objectStore("workbench");
  workbench.put(
    {
      workspace: { files: docs, tabs: open, active: open[0] ?? "", name },
      settings,
      versions: [],
    },
    "current",
  );
  workbench.put("1", "revision");
  for (const [key, value] of Object.entries(records)) workbench.put(value, key);
  await new Promise((done) => (change.oncomplete = done));
  database.close();
}

async function record(name, theme) {
  const clip = clips[name];
  const size = clip.size ?? usual;
  const context = await browser.newContext({
    ...Stage.context(size),
    colorScheme: theme,
    serviceWorkers: "block",
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => console.log(name, theme, error.message));
  await page.route(/^https:/, (route) => route.abort());
  await page.addInitScript(withoutChance);
  await page.goto(address + "updates.json");
  const { help, ...scene } = await clip.prepare({ page, FakeGitHub });
  await page.evaluate(store, {
    files: [],
    open: [],
    name: "clover-render",
    records: {},
    ...scene,
    settings: {
      welcomed: true,
      setUp: true,
      minimap: false,
      theme,
      ...scene.settings,
    },
  });
  await page.clock.install({ time: new Date("2026-12-30T10:07:00") });
  await page.goto(address);
  await page.locator(".rail, nav").first().waitFor();
  await page.waitForTimeout(1200);
  await clip.ready?.(page);
  const stage = new Stage(page, join(output, `${name}-${theme}`), size);
  await stage.start(clip.mouse);
  try {
    const still = await clip.play(stage, page, help);
    stage.finish(still);
    console.log(name, theme, stage.time / 1000, "s");
  } catch (error) {
    await page.screenshot({
      path: join(output, `${name}-${theme}-failed.png`),
    });
    console.log(name, theme, "failed:", error.message);
    process.exitCode = 1;
  }
  await context.close();
}

for (const name of names.length ? names : Object.keys(clips))
  await Promise.all(themes.map((theme) => record(name, theme)));
await browser.close();
server.close();
