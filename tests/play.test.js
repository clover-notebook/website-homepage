import assert from "node:assert/strict";
import { test } from "node:test";
import { createGrid } from "../site/ascii/grid.js";
import { randomFrom } from "../site/ascii/math.js";
import { scenes } from "../site/ascii/scenes.js";

// Node has no canvas. One drawing where every cell is filled takes the place
// of letters and of the logo, so that a hand has something to move.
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
                  data: new Uint8Array(width * height * 4).fill(255),
                })
              : () => {},
        },
      ),
  }),
};

const step = 1 / 20;

/** Plays a scene while a hand does `gesture(pointer, time)`. */
function playWith(id, columns, rows, gesture, look = () => {}) {
  const grid = createGrid(columns, rows, 1.9);
  const draw = scenes[id].create(grid, randomFrom(3));
  for (let time = 0; time <= 9; time += step) {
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
  test(`${id} reacts to a hand`, () => assert.ok(interactive));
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
            vx: (x - pointer.x) / step,
            vy: (y - pointer.y) / step,
            x,
            y,
            over: time % 3 > 0.4,
            held: time % 3 > 1.5,
          });
          if (Math.floor(time / step) % 7 === 0) pointer.taps.push([x, y]);
        },
        ({ light }, time) => {
          for (const value of light)
            assert.ok(value >= 0 && value <= 1.001, `${value} at ${time}`);
        },
      );
    });
  test(`${id} shows that a hand touched it`, () => {
    const touched = playWith(id, 110, 42, (pointer, time, { height }) => {
      const x = 40 + 30 * Math.sin(time * 4.6);
      const moving = time > 7.5;
      Object.assign(pointer, {
        vx: moving ? 120 * Math.cos(time * 4.6) : 0,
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
      vx: (x - pointer.x) / step,
      x,
      y: 30,
      over: true,
      held: true,
    });
    if (Math.floor(time / step) % 4 === 0) pointer.taps.push([45, 40]);
  });
  const alone = playWith("lanterns", 90, 44, () => {});
  assert.ok(centers(wild) > centers(alone) * 0.4, "the sky is nearly empty");
});

test("the starlings find together again after a few taps", () => {
  const [columns, rows, aspect] = [76, 52, 1.9];
  const height = rows * aspect;
  // Four taps, so that they draw the first figure again until the end.
  const { light } = playWith("starlings", columns, rows, (pointer, time) => {
    if ([1, 1.5, 2, 2.5].some((at) => Math.abs(at - time) < step / 2))
      pointer.taps.push([columns / 2, height * 0.45]);
  });
  // Around the figure and above the sun, only birds are bright.
  let lost = 0;
  for (let row = 0; row < rows * 0.75; row++)
    for (let column = 0; column < columns; column++) {
      const far = Math.hypot(
        column - columns / 2,
        row * aspect - height * 0.43,
      );
      if (far > columns * 0.52 && light[row * columns + column] > 0.4) lost++;
    }
  assert.ok(lost < 5, `${lost} birds are far from the flock`);
});
