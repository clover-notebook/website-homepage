import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

/** The files of a folder, with their paths in it. */
const filesIn = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((path) => !relative(folder, path).startsWith(".git/"))
    .map((path) => [relative(folder, path), readFileSync(path)]);

const text = (path) => readFileSync(here(path), "utf8");

/** The C project that several clips show. */
const project = filesIn(here("../examples/clover-render")).map(
  ([name, bytes]) => ({ name, source: bytes.toString() }),
);
/** A workspace with one file, which is open. */
const single = (name, path) => ({
  files: [{ name, source: text(path) }],
  open: [name],
});
/** A window that shows everything larger, for files that fill it. */
const small = { width: 880, height: 550 };
/** The cells of a notebook, from their kinds and texts. */
const notebook = (name, cells) => ({
  files: [
    {
      name,
      cells: cells.map((cell, i) => ({ id: `cell-${i}`, ...cell })),
      executionMode: "free",
    },
  ],
  open: [name],
});
const bytes = (path) => [...readFileSync(here(path))];
/** A small file that is no text: a name, a few numbers and a drawing. */
const leaf = () => {
  const data = Buffer.alloc(438);
  data.write("CLVR");
  data.writeInt32LE(4, 4);
  data.writeInt32LE(660, 8);
  data.writeFloatLE(0.275, 12);
  for (let i = 16; i < data.length; i++)
    data[i] = 128 + 120 * Math.sin(i / 9) * Math.cos(i / 31);
  return [...data];
};

const line = (page, words) =>
  page.locator(".cm-line").filter({ hasText: words }).first();
const file = (page, name) =>
  page.locator(".file-list").getByRole("button", { name, exact: true }).first();
/** Where a word is on screen, to point at it. */
const word = (page, words, wanted) =>
  line(page, words).evaluate((element, wanted) => {
    const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (texts.nextNode()) {
      const at = texts.currentNode.data.indexOf(wanted);
      if (at < 0) continue;
      range.setStart(texts.currentNode, at);
      range.setEnd(texts.currentNode, at + wanted.length);
      const box = range.getBoundingClientRect();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    }
  }, wanted);
const unfold = (page) =>
  page.getByRole("button", { name: "Expand all folders" }).click();

const rail = (page, name) =>
  page
    .getByRole("navigation", { name: "Workspace navigation" })
    .getByRole("button", { name, exact: true });

/** What GitHub answers to someone with these repositories. */
const listed = [
  { id: 1, path: "ada/clover-render", isPrivate: true },
  { id: 2, path: "clover-notebook/clover-libraries", isPrivate: false },
  { id: 3, path: "ada/analytical-engine", isPrivate: true },
  { id: 4, path: "ada/tiny-shell", isPrivate: true },
  { id: 5, path: "ada/snake", isPrivate: false },
].map(({ id, path, isPrivate }) => ({
  id,
  full_name: path,
  private: isPrivate,
  default_branch: "main",
  owner: { id: 1 },
}));

export const clips = {
  github: {
    async prepare({ page, FakeGitHub }) {
      const github = new FakeGitHub();
      Object.assign(github, {
        token: "key",
        id: 2,
        path: "clover-notebook/clover-libraries",
        isPrivate: false,
      });
      const files = filesIn(process.env.CLOVER_LIBRARIES);
      await github.edit(Object.fromEntries(files));
      // Files arrive only when the clip lets them.
      const waiting = [];
      await page.route("https://api.github.com/**", async (route) => {
        const request = route.request();
        const headers = await request.allHeaders();
        const cors = {
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "*, Authorization",
          "content-type": "application/json",
        };
        if (request.method() === "OPTIONS")
          return route.fulfill({ status: 204, headers: cors });
        const url = request.url();
        if (url.includes("/user/repos?"))
          return route.fulfill({ headers: cors, body: JSON.stringify(listed) });
        if (url.includes("/git/blobs/"))
          await new Promise((arrive) => waiting.push(arrive));
        const answer = await github.fetch(url, { headers });
        await route.fulfill({
          status: answer.status,
          headers: cors,
          body: Buffer.from(await answer.arrayBuffer()),
        });
      });
      return {
        ...single("hello.c", "files/hello.c"),
        records: { "github-keys": ["key"] },
        name: "My workspace",
        help: { arrive: () => waiting.shift()?.() },
      };
    },
    async play(stage, page, { arrive }) {
      const panel = page.locator(".github-panel");
      const engine = panel.getByRole("button", { name: /^clover-libraries/ });
      // Someone works, with the whole window in view.
      await stage.hold(300);
      await stage.click(await word(page, "Hello, Clover", ";"), { time: 700 });
      await stage.press("End", 80);
      await stage.press("Enter", 120);
      await stage.type('printf("Now a bigger project.");', 45);
      await stage.hold(400);
      // The camera comes along with the pointer.
      const button = rail(page, "GitHub");
      await stage.go(button, { around: { x: 270, y: 300 }, zoom: 2.1 });
      await stage.until(() => engine.isVisible());
      await stage.hold(900);
      await stage.click(engine, { time: 900 });
      const bar = page.getByRole("progressbar", { name: "Files downloaded" });
      await stage.until(
        async () => (await bar.getAttribute("aria-valuemax")) > 0,
      );
      const total = Number(await bar.getAttribute("aria-valuemax"));
      await stage.focus(bar, { zoom: 2.7 });
      const length = 100;
      let done = 0;
      const leave = stage.leave(bar, 700);
      for (let i = 1; i <= length && done < total; i++) {
        const goal = Math.round((total * i) / length);
        while (done < goal && done < total) {
          const before = done++;
          arrive();
          if (done < total)
            await stage.until(
              async () =>
                Number(await bar.getAttribute("aria-valuenow")) > before,
            );
        }
        if (done < total) await leave();
      }
      await stage.until(() => panel.isHidden());
      await stage.until(() => file(page, "plot").isVisible());
      stage.look({ zoom: 1.4, x: 0, y: 0 });
      await stage.hold(1900);
      await stage.click(file(page, "plot"), { time: 900 });
      await stage.hold(400);
      await stage.click(file(page, "example.c"), { time: 700 });
      await stage.hold(3000);
    },
  },

  history: {
    prepare: () => ({ files: project, open: ["src/scene.c", "src/main.c"] }),
    ready: unfold,
    async play(stage, page) {
      const color = await word(page, "static const int ground", "0x0ae2a2");
      await stage.hold(500);
      const left = { x: color.x - 250, y: color.y };
      await stage.go(color, { around: left, zoom: 2 });
      await stage.press("End", 300);
      for (let i = 0; i < 9; i++) await stage.press("Backspace", 40);
      await stage.type("0xe2405a;", 70);
      await stage.hold(900);
      const button = rail(page, "History");
      await stage.go(button, { around: { x: 280, y: 90 } });
      await stage.hold(900);
      const before = page
        .locator(".history-step button.history-main")
        .filter({ hasText: "Before changes" });
      await stage.move(before, 800);
      await stage.hold(200);
      await stage.focus([before, color], { zoom: 1.5, room: 50 });
      await stage.click();
      await stage.hold(3400);
    },
  },
  errors: {
    prepare: () => single("main.c", "files/leaves.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      // The empty line below the number of leaves.
      const { x, y } = await word(page, "int leaves", "int");
      const { height } = await line(page, "int leaves").boundingBox();
      const empty = { x: x + 160, y: y + 2 * height };
      await stage.hold(300);
      // With room for what Clang says about it.
      const around = { x: x + 420, y: empty.y };
      await stage.go(empty, { around, zoom: 1.75 });
      await stage.type("for (int leaf = 0; leaf < leave; leaf++)", 55);
      const wrong = page.locator(".cm-lintRange-error");
      await stage.until(() => wrong.first().isVisible());
      await stage.hold(1100);
      await stage.move(await word(page, "leaf < leave", "leave"));
      const fix = page.getByRole("button", { name: /leaves/ }).first();
      await stage.until(() => fix.isVisible());
      await stage.hold(1300);
      await stage.click(fix, { time: 600 });
      await stage.hold(700);
      const run = page.getByTitle("Run (F8)");
      await stage.go(run, { zoom: 2 });
      await stage.until(() => page.getByText("Process exited").isVisible());
      stage.look({ zoom: 1.5, x: 0, y: Infinity });
      await stage.hold(4200);
    },
  },
  coverage: {
    prepare: () => single("grade.c", "files/grade.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      const options = page.getByLabel("Run options");
      const choice = page.getByRole("menuitem", { name: "Run with coverage" });
      await stage.hold(400);
      await stage.go(options, { around: { x: 760, y: 280 }, zoom: 2 });
      await stage.hold(600);
      await stage.click(choice);
      await stage.hold(200);
      const report = page.locator(".coverage-report");
      await stage.until(() => report.isVisible());
      stage.look({ zoom: 1.4, x: 0, y: 385 });
      await stage.move({ x: 620, y: 330 }, 1200);
      await stage.hold(5000);
    },
  },
  rename: {
    prepare: () => ({ files: project, open: ["src/main.c"] }),
    ready: unfold,
    async play(stage, page) {
      const name = await word(page, "Image image", "Image");
      await stage.hold(500);
      await stage.go(name);
      await stage.hold(600);
      // On its way to the middle, where the window opens.
      stage.look({ zoom: 1.5, x: 504, y: 315 });
      await stage.hold(700);
      await stage.press("F2", 80);
      const dialog = page.getByRole("dialog");
      const field = dialog.getByRole("textbox");
      await stage.until(() => field.isVisible());
      await stage.arrive(300);
      await stage.type("Canvas", 110);
      await stage.hold(900);
      await stage.click(
        dialog.getByRole("button", { name: "Rename", exact: true }),
      );
      await stage.until(() => field.isHidden());
      await stage.focus(name, { zoom: 1.8 });
      await stage.hold(4200);
    },
  },
  terminal: {
    prepare: () => single("main.c", "files/name.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      const input = page.getByLabel("Program input");
      const run = page.getByTitle("Run (F8)");
      const position = page.getByLabel("Terminal position");
      await stage.hold(300);
      await stage.go(run, { zoom: 1.8 });
      await stage.until(() => input.isVisible());
      const { y } = await input.boundingBox();
      await stage.focus({ x: 0, y: y + 30 });
      await stage.click(input, { time: 1700 });
      await stage.type("Ada", 170);
      await stage.press("Enter", 40);
      await stage.until(() => page.getByText("Process exited").isVisible());
      await stage.hold(1600);
      const { y: top } = await position.boundingBox();
      await stage.go(position, { around: { x: 900, y: top - 190 }, zoom: 1.9 });
      await stage.hold(500);
      const choose = (name) => page.getByRole("button", { name, exact: true });
      await stage.move(choose("Floating"), 600);
      await stage.hold(200);
      stage.look({ zoom: 1.15, x: Infinity, y: Infinity });
      await stage.click();
      await stage.hold(3400);
    },
  },
  libraries: {
    prepare: () => single("main.c", "files/hello.c"),
    async play(stage, page) {
      const button = rail(page, "Libraries");
      await stage.hold(400);
      await stage.go(button, { around: { x: 270, y: 60 } });
      await stage.hold(700);
      await stage.click(page.getByLabel("Search libraries"));
      await stage.type("sqlite", 110);
      await stage.hold(400);
      const entry = page.getByRole("button", { name: /^SQLite/ }).first();
      await stage.click(entry);
      await stage.hold(900);
      const add = page.getByRole("button", { name: "Add include" });
      await stage.go(add);
      await stage.hold(400);
      stage.look({ zoom: 1.6, x: 0, y: 0 });
      await stage.hold(4300);
    },
  },
  markdown: {
    size: small,
    prepare: () => single("notes.md", "files/notes.md"),
    ready: async (page) => {
      await rail(page, "Explorer").click();
      await page.getByRole("img").first().waitFor();
    },
    async play(stage, page) {
      await stage.hold(1100);
      await stage.focus(page.locator(".katex-html").first(), { zoom: 1.7 });
      await stage.arrive(1400);
      stage.look({ zoom: 1, x: 504, y: 315 });
      await stage.scroll(270, 1900);
      await stage.hold(2400);
      const source = page.getByRole("button", { name: "Text", exact: true });
      await stage.go(source, { zoom: 1.7 });
      await stage.hold(500);
      stage.look({ zoom: 1.15, x: 0, y: 0 });
      await stage.hold(3600);
    },
  },
  files: {
    prepare: () => ({
      files: [
        { name: "clover.png", bytes: bytes("files/clover.png") },
        { name: "leaf.bin", bytes: leaf() },
        { name: "planets.csv", source: text("files/planets.csv") },
        { name: "settings.json", source: text("files/settings.json") },
      ],
      open: ["planets.csv"],
    }),
    async play(stage, page) {
      await stage.hold(700);
      stage.look({ zoom: 1.6, x: 0, y: 0 });
      await stage.hold(2200);
      for (const name of ["settings.json", "leaf.bin", "clover.png"]) {
        await stage.click(file(page, name), { time: 700 });
        if (name === "clover.png") stage.look({ zoom: 1.15, x: 0, y: 0 });
        await stage.hold(name === "clover.png" ? 3600 : 1900);
      }
    },
  },
  notebook: {
    mouse: { x: 994, y: 340 },
    prepare: () =>
      notebook("clover.ccnb", [
        {
          kind: "markdown",
          source:
            "# How many leaves?\n\nA clover is one curve. The number **k** decides how many leaves it has.",
        },
        { kind: "code", source: text("files/clover-cell.c").trim() },
        { kind: "code", source: text("files/leaves-cell.c").trim() },
      ]),
    ready: async (page) => {
      await rail(page, "Explorer").click();
      await page.getByRole("button", { name: "Run All", exact: true }).click();
      await page.getByText("k = 6 has 12 leaves").waitFor();
      await page.waitForTimeout(500);
      await page.mouse.move(700, 300);
      await page.mouse.wheel(0, -2000);
      await page.mouse.wheel(0, 165);
    },
    async play(stage, page) {
      const number = await word(page, "int first = 1", "1");
      await stage.hold(900);
      await stage.go(number, { zoom: 2 });
      await stage.press("End", 160);
      await stage.press("ArrowLeft", 160);
      await stage.press("Backspace", 300);
      await stage.type("3", 500);
      await stage.press("Control+Enter", 100);
      await stage.until(() => page.getByText("k = 8").first().isVisible());
      stage.look({ zoom: 1.08, x: 504, y: Infinity });
      // Not over the chart, which would tell its values.
      await stage.move({ x: 994, y: 340 }, 1100);
      await stage.hold(1900);
      await stage.scroll(340, 1600);
      const run = page.getByRole("button", { name: /^Run cell/ }).last();
      const result = page.getByText("k = 8 has 16 leaves");
      await stage.go(run, { around: { x: 480, y: 420 }, zoom: 1.8 });
      await stage.hold(200);
      await stage.until(() => result.isVisible());
      await stage.hold(3200);
    },
  },
  visualize: {
    prepare: () => single("factorial.c", "files/factorial.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      const options = page.getByLabel("Run options");
      await stage.hold(400);
      await stage.go(options, { around: { x: 760, y: 260 }, zoom: 2.1 });
      await stage.hold(500);
      await stage.click(
        page.getByRole("menuitem", { name: "Visualize execution" }),
      );
      const play = page.getByRole("button", { name: "Play execution" });
      await stage.until(() => play.isVisible());
      await stage.go(play, { zoom: 2 });
      await stage.hold(500);
      stage.look({ zoom: 1.2, x: 0, y: Infinity });
      await stage.move({ x: 640, y: 300 }, 1200);
      await stage.hold(21000);
    },
  },
  run: {
    prepare: () => ({
      files: project,
      open: ["src/main.c"],
      settings: { dock: "Right" },
    }),
    ready: unfold,
    async play(stage, page) {
      await stage.hold(400);
      await stage.go(file(page, "scene.c"), { around: { x: 440, y: 230 } });
      await stage.hold(1300);
      await stage.click(file(page, "main.c"), { time: 600 });
      await stage.hold(700);
      const run = page.getByTitle("Run (F8)");
      await stage.go(run, { zoom: 2 });
      const picture = page.locator(".media").first();
      await stage.hold(400);
      await stage.until(() => picture.isVisible());
      await stage.hold(200);
      await stage.focus(picture, { zoom: 1.6 });
      await stage.hold(4800);
    },
  },
  exercise: {
    size: small,
    prepare: () => ({
      files: [
        {
          name: "exercise.ccnb",
          ...notebook("", JSON.parse(text("../site/exercise.ccnb")).cells)
            .files[0],
          name: "exercise.ccnb",
        },
      ],
      open: ["exercise.ccnb"],
    }),
    ready: async (page) => {
      await rail(page, "Explorer").click();
      await page.getByRole("button", { name: "Run All", exact: true }).click();
      await page.getByText("not yet").last().waitFor();
      // The compiler has been downloaded, and nothing runs anymore.
      await page
        .getByRole("button", { name: "Run All", exact: true })
        .waitFor();
      await page.waitForTimeout(2500);
      await page.mouse.move(700, 300);
      await page.mouse.wheel(0, -2000);
    },
    async play(stage, page) {
      const answer = await word(page, "return 0;", "0");
      await stage.hold(1000);
      await stage.go(answer, { zoom: 1.9 });
      await stage.press("End", 160);
      await stage.press("ArrowLeft", 160);
      await stage.press("Backspace", 200);
      await stage.type("3 * clovers + lucky", 75);
      await stage.press("Escape", 500);
      stage.look({ zoom: 1.2, x: 0, y: Infinity });
      await stage.scroll(260, 1700);
      await stage.press("F8", 300);
      await stage.until(() => page.getByText(/20 +correct/).isVisible());
      stage.look({ zoom: 1.6, x: 0, y: Infinity });
      await stage.hold(4400);
    },
  },
};
