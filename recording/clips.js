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
        records: { "github-keys": ["key"] },
        name: "My workspace",
        help: { arrive: () => waiting.shift()?.() },
      };
    },
    async play(stage, page, { arrive }) {
      const panel = page.locator(".github-panel");
      const engine = panel.getByRole("button", { name: /^clover-libraries/ });
      await stage.hold(500);
      stage.look({ zoom: 1.5, x: 0, y: 0 }, 2000);
      await stage.click(rail(page, "GitHub"), { time: 1000 });
      await stage.hold(200);
      await stage.until(() => engine.isVisible());
      await stage.hold(1000);
      await stage.click(engine, { time: 900 });
      const bar = page.getByRole("progressbar", { name: "Files downloaded" });
      await stage.until(
        async () => (await bar.getAttribute("aria-valuemax")) > 0,
      );
      const total = Number(await bar.getAttribute("aria-valuemax"));
      // Away from the drawing that fills up.
      await stage.move({ x: 560, y: 345 }, 900);
      const length = 105;
      let done = 0;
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
        if (done < total) await stage.hold(40);
      }
      await stage.until(() => panel.isHidden());
      await stage.until(() => file(page, "plot").isVisible());
      await stage.hold(1100);
      await stage.click(file(page, "plot"), { time: 900 });
      await stage.hold(500);
      await stage.click(file(page, "example.c"), { time: 700 });
      await stage.hold(500);
      stage.look({ zoom: 1.1, x: 0, y: 0 }, 2200);
      await stage.hold(3800);
    },
  },

  history: {
    prepare: () => ({ files: project, open: ["src/scene.c", "src/main.c"] }),
    ready: unfold,
    async play(stage, page) {
      await stage.hold(600);
      stage.look({ zoom: 1.3, x: 0, y: 0 }, 2000);
      await stage.click(
        await word(page, "static const int ground", "0x0ae2a2"),
        {
          time: 1100,
        },
      );
      await stage.press("End", 300);
      for (let i = 0; i < 9; i++) await stage.press("Backspace", 40);
      await stage.type("0xe2405a;", 70);
      await stage.hold(900);
      await stage.click(rail(page, "History"), { time: 1000 });
      await stage.hold(1000);
      const before = page
        .locator(".history-step button.history-main")
        .filter({ hasText: "Before changes" });
      await stage.click(before, { time: 800 });
      await stage.hold(3000);
    },
  },
  errors: {
    prepare: () => single("main.c", "files/leaves.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      await stage.hold(400);
      stage.look({ zoom: 1.2, x: 0, y: 0 }, 1800);
      // The empty line below the number of leaves.
      const { x, y } = await word(page, "int leaves", "int");
      const { height } = await line(page, "int leaves").boundingBox();
      await stage.click({ x: x + 160, y: y + 2 * height }, { time: 900 });
      await stage.type("for (int leaf = 0; leaf < leave; leaf++)", 60);
      const wrong = page.locator(".cm-lintRange-error");
      await stage.until(() => wrong.first().isVisible());
      await stage.hold(1400);
      await stage.move(await word(page, "leaf < leave", "leave"));
      const fix = page.getByRole("button", { name: /leaves/ }).first();
      await stage.until(() => fix.isVisible());
      await stage.hold(1300);
      await stage.click(fix, { time: 600 });
      await stage.hold(800);
      stage.look({ zoom: 1.1, x: 0, y: Infinity }, 1800);
      await stage.press("F8", 400);
      await stage.until(() => page.getByText("Process exited").isVisible());
      await stage.hold(3200);
    },
  },
  coverage: {
    prepare: () => single("grade.c", "files/grade.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      await stage.hold(400);
      stage.look({ zoom: 1.25, x: Infinity, y: 0 }, 1800);
      await stage.click(page.getByLabel("Run options"), { time: 1300 });
      await stage.hold(500);
      await stage.click(
        page.getByRole("menuitem", { name: "Run with coverage" }),
      );
      stage.look({ zoom: 1.15, x: 0, y: Infinity }, 2200);
      await stage.hold(500);
      await stage.until(() => page.locator(".coverage-report").isVisible());
      await stage.move({ x: 620, y: 330 }, 1200);
      await stage.hold(4200);
    },
  },
  rename: {
    prepare: () => ({ files: project, open: ["src/main.c"] }),
    ready: unfold,
    async play(stage, page) {
      await stage.hold(600);
      stage.look({ zoom: 1.35, x: 504, y: 300 }, 2200);
      await stage.click(await word(page, "Image image", "Image"), {
        time: 1200,
      });
      await stage.hold(700);
      await stage.press("F2", 80);
      const dialog = page.getByRole("dialog");
      const field = dialog.getByRole("textbox");
      await stage.until(() => field.isVisible());
      await stage.hold(1400);
      await stage.type("Canvas", 110);
      await stage.hold(1200);
      await stage.click(
        dialog.getByRole("button", { name: "Rename", exact: true }),
      );
      await stage.until(() => field.isHidden());
      await stage.hold(3200);
    },
  },
  terminal: {
    prepare: () => single("main.c", "files/name.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      const input = page.getByLabel("Program input");
      const choose = async (name) => {
        await stage.click(page.getByLabel("Terminal position"), { time: 900 });
        await stage.hold(500);
        await stage.click(page.getByRole("button", { name, exact: true }), {
          time: 600,
        });
        await stage.hold(1300);
      };
      await stage.hold(300);
      await stage.press("F8", 300);
      await stage.until(() => input.isVisible());
      stage.look({ zoom: 1.35, x: 0, y: Infinity }, 2000);
      await stage.click(input, { time: 1000 });
      await stage.hold(500);
      await stage.type("Ada", 170);
      await stage.press("Enter", 40);
      await stage.until(() => page.getByText("Process exited").isVisible());
      await stage.hold(1500);
      stage.look({ zoom: 1, x: 0, y: 0 }, 2200);
      await choose("Right");
      await choose("Floating");
      await stage.hold(1800);
    },
  },
  libraries: {
    prepare: () => single("main.c", "files/hello.c"),
    async play(stage, page) {
      await stage.hold(500);
      stage.look({ zoom: 1.45, x: 0, y: 0 }, 2000);
      await stage.click(rail(page, "Libraries"), { time: 1000 });
      await stage.hold(900);
      await stage.click(page.getByLabel("Search libraries"));
      await stage.type("sqlite", 110);
      await stage.hold(500);
      const entry = page.getByRole("button", { name: /^SQLite/ }).first();
      await stage.click(entry);
      await stage.hold(1100);
      await stage.click(page.getByRole("button", { name: "Add include" }));
      await stage.hold(3200);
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
      await stage.hold(900);
      await stage.hold(1600);
      await stage.scroll(520, 2200);
      await stage.hold(2200);
      await stage.click(
        page.getByRole("button", { name: "Text", exact: true }),
      );
      await stage.hold(2800);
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
      await stage.hold(600);
      stage.look({ zoom: 1.25, x: 0, y: 0 }, 2000);
      await stage.hold(2000);
      for (const name of ["settings.json", "leaf.bin", "clover.png"]) {
        await stage.click(file(page, name), { time: 700 });
        await stage.hold(1900);
      }
      stage.look({ zoom: 1, x: 0, y: 0 }, 2000);
      await stage.hold(2800);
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
      await stage.hold(1300);
      await stage.click(await word(page, "int first = 1", "1"));
      await stage.press("End", 160);
      await stage.press("ArrowLeft", 160);
      await stage.press("Backspace", 300);
      await stage.type("3", 500);
      await stage.press("Control+Enter", 400);
      await stage.until(() => page.getByText("k = 8").first().isVisible());
      await stage.hold(1700);
      // Not over the chart, which would tell its values.
      await stage.move({ x: 994, y: 340 }, 900);
      await stage.scroll(340, 1600);
      const run = page.getByRole("button", { name: /^Run cell/ }).last();
      await stage.click(run, { time: 900 });
      await stage.hold(200);
      await stage.until(() =>
        page.getByText("k = 8 has 16 leaves").isVisible(),
      );
      await stage.hold(2400);
    },
  },
  visualize: {
    prepare: () => single("factorial.c", "files/factorial.c"),
    ready: (page) => rail(page, "Explorer").click(),
    async play(stage, page) {
      await stage.hold(400);
      stage.look({ zoom: 1.25, x: Infinity, y: 0 }, 1800);
      await stage.click(page.getByLabel("Run options"), { time: 1300 });
      await stage.hold(400);
      await stage.click(
        page.getByRole("menuitem", { name: "Visualize execution" }),
      );
      stage.look({ zoom: 1.1, x: 0, y: Infinity }, 2200);
      await stage.hold(500);
      const play = page.getByRole("button", { name: "Play execution" });
      await stage.until(() => play.isVisible());
      await stage.hold(400);
      await stage.click(play, { time: 1100 });
      await stage.move({ x: 640, y: 300 }, 900);
      await stage.hold(21500);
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
      await stage.hold(500);
      stage.look({ zoom: 1.3, x: 0, y: 0 }, 2000);
      await stage.click(file(page, "scene.c"), { time: 1300 });
      await stage.hold(1300);
      await stage.click(file(page, "main.c"), { time: 600 });
      await stage.hold(400);
      stage.look({ zoom: 1.3, x: Infinity, y: 0 }, 2200);
      await stage.click(page.getByTitle("Run (F8)"), { time: 1600 });
      await stage.hold(700);
      await stage.until(() => page.locator(".media").first().isVisible());
      await stage.hold(3800);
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
      await page.waitForTimeout(500);
      await page.mouse.move(700, 300);
      await page.mouse.wheel(0, -2000);
    },
    async play(stage, page) {
      await stage.hold(900);
      await stage.click(await word(page, "return 0;", "0"), { time: 1300 });
      await stage.press("End", 160);
      await stage.press("ArrowLeft", 160);
      await stage.press("Backspace", 200);
      await stage.type("3 * clovers + lucky", 75);
      await stage.press("Escape", 700);
      await stage.scroll(260, 1400);
      await stage.press("F8", 400);
      await stage.until(() => page.getByText(/20 +correct/).isVisible());
      await stage.hold(3200);
    },
  },
};
