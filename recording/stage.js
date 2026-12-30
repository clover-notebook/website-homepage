import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

// Films the real app one picture at a time. The clock of the page stands still
// between two pictures, so every movement is smooth however long a picture
// takes, and both themes get exactly the same times.

/** The usual window. A smaller one shows everything larger. */
export const usual = { width: 1008, height: 630 };
/** Milliseconds from one picture to the next. */
const step = 40;
/** How wide a picture is, sharp enough for a view that comes closer. */
const width = 2016;

const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm",
  ".woff2": "font/woff2",
};
/** Serves the built IDE. Returns its address. */
export async function serve(folder) {
  const server = createServer(async (request, response) => {
    const path = normalize(new URL(request.url, "http://x").pathname);
    const file = join(folder, path.endsWith("/") ? path + "index.html" : path);
    try {
      const body = await readFile(file);
      const type = types[extname(file)] ?? "application/octet-stream";
      response.writeHead(200, { "content-type": type }).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { address: `http://127.0.0.1:${server.address().port}/`, server };
}

/** Runs in the page: moves everything that CSS animates, and nothing else. */
function moveAnimations(by) {
  const known = (window.filmed ??= new WeakSet());
  for (const animation of document.getAnimations()) {
    if (!known.has(animation)) {
      known.add(animation);
      animation.pause();
      animation.currentTime = 0;
      continue;
    }
    if (animation.playState !== "paused") continue;
    const time = Number(animation.currentTime) + by;
    if (time >= animation.effect.getComputedTiming().endTime)
      animation.finish();
    else animation.currentTime = time;
  }
}

const smooth = (t) => t * t * t * (t * (6 * t - 15) + 10);

export class Stage {
  constructor(page, folder, size) {
    this.page = page;
    this.size = size;
    this.folder = folder;
    this.time = 0;
    this.mouse = { x: size.width * 0.5, y: size.height * 0.62 };
    this.frames = [];
    // What the camera shows: the middle of the view, and how close it is.
    this.view = { zoom: 1, x: size.width / 2, y: size.height / 2 };
    this.camera = [{ at: 0, ...this.view }];
    this.clicks = [];
    rmSync(folder, { recursive: true, force: true });
    mkdirSync(folder, { recursive: true });
  }
  /** What the browser needs to know about a window of this size. */
  static context = (size) => ({
    viewport: size,
    deviceScaleFactor: width / size.width,
  });

  /** `mouse` is where the pointer waits, away from what lights up below it. */
  async start(mouse = this.mouse) {
    this.mouse = mouse;
    await this.page.clock.pauseAt(
      (await this.page.evaluate(() => Date.now())) + 500,
    );
    await this.page.mouse.move(this.mouse.x, this.mouse.y);
    for (let i = 0; i < 20; i++) await this.#pass(step);
  }
  async #pass(by) {
    await this.page.clock.runFor(by);
    await this.page.evaluate(moveAnimations, by);
  }
  async #film() {
    const name = `${String(this.frames.length).padStart(4, "0")}.png`;
    // Several times faster than Playwright's own, which presses files small.
    this.browser ??= await this.page.context().newCDPSession(this.page);
    const { data } = await this.browser.send("Page.captureScreenshot", {
      format: "png",
      optimizeForSpeed: true,
      // Without this scale, pictures have the size of the window in CSS.
      clip: { x: 0, y: 0, ...this.size, scale: width / this.size.width },
    });
    writeFileSync(join(this.folder, name), data, "base64");
    this.frames.push({ name, x: this.mouse.x, y: this.mouse.y });
    this.time += step;
  }
  async #next() {
    await this.#pass(step);
    await this.#film();
  }
  /** Films for a while. */
  async hold(time) {
    for (let passed = 0; passed < time; passed += step) await this.#next();
  }
  /**
   * Waits for work that takes real time, such as compiling, without filming.
   * In the clip it is done at once, so film it with `hold` before.
   */
  async until(ready) {
    for (let i = 0; !(await ready()); i++) {
      if (i > 1500) throw new Error("It never became ready");
      await this.#pass(4);
      await new Promise((done) => setTimeout(done, 20));
    }
  }
  async #middle(target) {
    if ("x" in target) return target;
    const box = await target.boundingBox();
    if (!box) throw new Error(`Not on screen: ${target}`);
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  }
  /** Moves the mouse like a hand: it starts and stops gently. */
  async move(target, time = 720) {
    const from = { ...this.mouse };
    const to = await this.#middle(target);
    const count = Math.round(time / step);
    for (let i = 1; i <= count; i++) {
      const t = smooth(i / count);
      this.mouse = {
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t,
      };
      await this.page.mouse.move(this.mouse.x, this.mouse.y);
      await this.#next();
    }
  }
  /**
   * Takes the mouse out of the way of `target`, one picture with each call, for
   * something that goes on at the same time.
   */
  leave(target, time) {
    const from = { ...this.mouse };
    const count = Math.round(time / step);
    let i = 0;
    return async () => {
      if (i < count) {
        const { x, y, width } = (await target.boundingBox()) ?? from;
        const t = smooth(++i / count);
        this.mouse = {
          x: from.x + (x + width + 60 - from.x) * t,
          y: from.y + (y + 40 - from.y) * t,
        };
        await this.page.mouse.move(this.mouse.x, this.mouse.y);
      }
      await this.#next();
    };
  }
  async click(target, { time, count = 1 } = {}) {
    if (target) await this.move(target, time);
    await this.hold(120);
    this.clicks.push({ at: this.time, ...this.mouse });
    for (let i = 1; i <= count; i++) {
      await this.page.mouse.down({ clickCount: i });
      await this.page.mouse.up({ clickCount: i });
    }
    await this.#next();
  }
  /** Writes like a person, one letter after the other. */
  async type(text, time = 80) {
    for (const letter of text) {
      await this.page.keyboard.type(letter);
      await this.hold(time);
    }
  }
  async press(key, time = 120) {
    await this.page.keyboard.press(key);
    await this.hold(time);
  }
  async scroll(by, time = 900) {
    const count = Math.round(time / step);
    let done = 0;
    for (let i = 1; i <= count; i++) {
      const now = Math.round(by * smooth(i / count));
      await this.page.mouse.wheel(0, now - done);
      done = now;
      await this.#next();
    }
  }
  /**
   * Lets the camera go to another view while the clip goes on. `x` and `y` are
   * the middle of what it shows, but the view never leaves the window. So
   * `x: 0` is its left edge, and `x: Infinity` the right one. Without a time,
   * the way decides how long it takes.
   */
  look({ zoom, x, y }, time) {
    const { size } = this;
    const inside = (middle, length) =>
      Math.min(length - length / zoom / 2, Math.max(length / zoom / 2, middle));
    const last = this.camera.at(-1);
    if (last.at > this.time) throw new Error("The camera still moves");
    const next = {
      zoom,
      x: inside(x, size.width),
      y: inside(y, size.height),
    };
    // A longer way takes longer, so that no movement feels quick.
    const way =
      Math.hypot(next.x - last.x, next.y - last.y) / size.width +
      Math.abs(Math.log2(next.zoom / last.zoom)) / 2;
    time ??= Math.round((1400 + 700 * Math.min(1, way)) / step) * step;
    if (this.time > last.at) this.camera.push({ at: this.time, ...this.view });
    if (this.time === 0) this.camera = [{ at: 0, ...next }];
    else this.camera.push({ at: this.time + time, ...next });
    this.view = next;
  }
  /**
   * Brings the camera to what happens next: one or more parts of the window, or
   * points in it. It shows all of them, as large as fits, but never closer than
   * `zoom`. Start it just before the action, so that both arrive together.
   */
  async focus(targets, { zoom = 2.2, time, room = 24 } = {}) {
    const boxes = [];
    for (const target of [targets].flat()) {
      const box = "width" in target || "x" in target ? target : undefined;
      const found = box ?? (await target.boundingBox());
      if (!found) throw new Error(`Not on screen: ${target}`);
      boxes.push({ width: 0, height: 0, ...found });
    }
    const left = Math.min(...boxes.map(({ x }) => x)) - room;
    const top = Math.min(...boxes.map(({ y }) => y)) - room;
    const right = Math.max(...boxes.map(({ x, width }) => x + width)) + room;
    const bottom = Math.max(...boxes.map(({ y, height }) => y + height)) + room;
    const fits = Math.min(
      this.size.width / (right - left),
      this.size.height / (bottom - top),
    );
    const view = {
      zoom: Math.max(1, Math.min(zoom, fits)),
      x: (left + right) / 2,
      y: (top + bottom) / 2,
    };
    this.look(view, time);
  }
  /**
   * Comes closer to `target` and clicks it. The pointer and the camera travel
   * together, and there is a moment to see where they are before the click.
   */
  async go(target, { around = [], ...how } = {}) {
    await this.focus([target, ...[around].flat()], how);
    await this.move(target, this.camera.at(-1).at - this.time - 80);
    await this.arrive(160);
    await this.click();
  }
  /** Films until the camera has arrived, and a moment longer. */
  async arrive(rest = 0) {
    await this.hold(Math.max(0, this.camera.at(-1).at - this.time) + rest);
  }
  finish(still) {
    writeFileSync(
      join(this.folder, "clip.json"),
      JSON.stringify({
        step,
        size: this.size,
        still: Math.min(still ?? Infinity, this.time - step),
        length: this.time,
        camera: this.camera,
        clicks: this.clicks,
        frames: this.frames,
      }),
    );
  }
}
