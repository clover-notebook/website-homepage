import { cream, gold, green, rose, sky, violet } from "../grid.js";
import { stars } from "../effects.js";
import { createForm, createSet, join, pose } from "../forms.js";
import { leafLight } from "../leaf.js";
import { smooth } from "../math.js";
import { createSparks, createSpin, playable } from "../play.js";
import { eachIn } from "../strokes.js";

// A puzzle cube that solves itself. A hand turns it, and a tap turns a layer.
export const puzzleCube = {
  seconds: 15,
  still: 1.6,
  create(grid, random) {
    const { columns, height } = grid;
    const size = Math.min(columns * 0.5, height * 0.47);
    const [cx, cy] = [columns / 2, height * 0.49];
    const set = createSet(grid);
    const part = 0.62;
    // The six sides: along which axis, in which direction, and their color.
    const sides = [
      [0, 1, rose],
      [0, -1, gold],
      [1, -1, green],
      [1, 1, sky],
      [2, 1, cream],
      [2, -1, violet],
    ];
    const cubes = [];
    for (let i = 0; i < 27; i++) {
      const home = [
        (i % 3) - 1,
        (Math.floor(i / 3) % 3) - 1,
        Math.floor(i / 9) - 1,
      ];
      if (home.every((n) => n === 0)) continue;
      const form = createForm(0.95 / size);
      for (const [axis, way, tone] of sides) {
        const outside = home[axis] === way;
        const middle = home.filter((n) => n === 0).length === 2;
        const at = (u, v) => {
          const [a, b] = [(u - 0.5) * part * 0.97, (v - 0.5) * part * 0.97];
          const point = [0, 0, 0];
          point[axis] = way * part * 0.5;
          // This order lets the surface look outward.
          point[(axis + 1) % 3] = way > 0 ? a : b;
          point[(axis + 2) % 3] = way > 0 ? b : a;
          return point;
        };
        form.surface(at, {
          tone: outside ? tone : green,
          shade: (u, v) => {
            const [a, b] = [Math.abs(u - 0.5) * 2, Math.abs(v - 0.5) * 2];
            const corner = Math.max(a, b, (a + b) * 0.62);
            if (corner > 0.87) return 0.1;
            if (!outside) return 0.16;
            // The clover on the middle of the green side.
            if (middle && tone === green) {
              const mark = leafLight((u - 0.5) * 2.7, (v - 0.5) * 2.7, 4, 0.1);
              if (mark !== undefined) return mark > 0 ? 1.75 : 0.3;
            }
            // A bevel that catches the light, and a slight arch.
            if (corner > 0.72) return 1.55;
            return 1.12 - 0.3 * (u + v - 1);
          },
        });
      }
      cubes.push({
        form: form.done(),
        // Its three directions as columns, and where it is.
        turn: [1, 0, 0, 0, 1, 0, 0, 0, 1],
        place: home,
      });
    }

    const spin = createSpin(grid, { push: 0 });
    const sparks = createSparks(grid, { fall: 14 });
    const done = [];
    let active;
    let waits = 0.9;
    let solving = false;
    let glow = 0;
    const matrix = (axis, angle) => {
      const [c, s] = [Math.cos(angle), Math.sin(angle)];
      if (axis === 0) return [1, 0, 0, 0, c, -s, 0, s, c];
      if (axis === 1) return [c, 0, s, 0, 1, 0, -s, 0, c];
      return [c, -s, 0, s, c, 0, 0, 0, 1];
    };
    const times = (a, b) =>
      Array.from({ length: 9 }, (_, i) => {
        const [row, column] = [Math.floor(i / 3) * 3, i % 3];
        return (
          a[row] * b[column] +
          a[row + 1] * b[3 + column] +
          a[row + 2] * b[6 + column]
        );
      });
    const apply = ({ axis, layer, way }) => {
      const by = matrix(axis, (way * Math.PI) / 2).map(Math.round);
      for (const cube of cubes) {
        if (cube.place[axis] !== layer) continue;
        const [x, y, z] = cube.place;
        cube.place = [0, 3, 6].map(
          (row) => by[row] * x + by[row + 1] * y + by[row + 2] * z,
        );
        cube.turn = times(by, cube.turn);
      }
    };
    const start = (move, back = false) => {
      if (active) finish();
      active = { ...move, back, at: 0 };
    };
    const finish = () => {
      apply(active);
      if (active.back) done.pop();
      else done.push({ ...active, way: -active.way });
      if (active.back && !done.length) {
        // Solved: a little party.
        glow = 1;
        for (let i = 0; i < 6; i++)
          sparks.burst(
            cx + (random() - 0.5) * size * 1.4,
            cy + (random() - 0.5) * size * 1.4,
            { many: 9, speed: size * 0.6 },
          );
        waits = 2.2;
        solving = false;
      }
      active = undefined;
    };
    const anyMove = () => ({
      axis: Math.floor(random() * 3),
      layer: Math.floor(random() * 3) - 1,
      way: random() < 0.5 ? 1 : -1,
    });
    // It starts in a mess and solves itself.
    for (let i = 0; i < 7; i++) {
      const move = anyMove();
      apply(move);
      done.push({ ...move, way: -move.way });
    }
    solving = true;

    const draw = (time) => {
      const shown = smooth(0, 1, time);
      stars(grid, time, grid.rows, cream, 0.988);
      // A shadow below it.
      eachIn(
        grid,
        cx,
        cy + size * 0.98,
        size * 0.72,
        size * 0.1,
        (u, v, column, row) =>
          grid.put(
            column,
            row,
            0.22 * (1 - Math.hypot(u, v)) * shown,
            0,
            green,
          ),
      );
      set.look({
        x: cx,
        y: cy + Math.sin(time * 1.1) * size * 0.04,
        size: size * shown,
        time,
      });
      const view = pose({
        yaw: 0.62 + time * 0.22 + spin.yaw,
        pitch: 0.52 + 0.1 * Math.sin(time * 0.6) - spin.pitch * 0.9,
        scale: 0.58,
      });
      for (const { form, turn, place } of cubes) {
        const [a, b, c, d, e, f, g, h, i] = turn;
        const gap = part * 1.0;
        let own = [
          a,
          b,
          c,
          place[0] * gap,
          d,
          e,
          f,
          place[1] * gap,
          g,
          h,
          i,
          place[2] * gap,
        ];
        if (active && place[active.axis] === active.layer) {
          const m = matrix(
            active.axis,
            (active.way * Math.PI * smooth(0, 1, active.at)) / 2,
          );
          own = join(
            [m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0],
            own,
          );
        }
        set.draw(form, join(view, own), { glow: 0.12 * glow, shine: 0.9 });
      }
      sparks.draw();
    };
    return playable(grid, draw, (seconds, taps) => {
      spin.move(seconds, []);
      sparks.move(seconds);
      glow *= Math.exp(-seconds * 1.2);
      for (const [x, y] of taps) {
        // The upper, middle or lower layer turns to the side of the tap.
        const layer = y < cy - size * 0.2 ? -1 : y > cy + size * 0.2 ? 1 : 0;
        const beside = Math.abs(x - cx) > size * 0.36;
        start(
          beside
            ? { axis: x < cx ? 2 : 0, layer: 1, way: y < cy ? 1 : -1 }
            : { axis: 1, layer, way: x < cx ? -1 : 1 },
        );
        solving = false;
        waits = 2.6;
      }
      if (active) {
        active.at += seconds * 2.4;
        if (active.at >= 1) finish();
        return;
      }
      waits -= seconds;
      if (waits > 0) return;
      if (solving || done.length > 9) {
        solving = true;
        if (done.length) start(done.at(-1), true);
        waits = 0.12;
      } else if (done.length < 6) {
        start(anyMove());
        waits = 0.1;
      } else solving = true;
    });
  },
};
