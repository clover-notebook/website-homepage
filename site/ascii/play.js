import { band, clamp, noiseAt, smooth } from "./math.js";
import { createClock, spring } from "./touch.js";

// What a hand does to a scene. Every scene picks what suits it: things turn,
// come closer, bend in the wind, or let rings run over them. Without a hand
// all of these stay at zero, so a scene looks as if they weren't there.

/** `update(seconds, taps, time)` runs before each moment that moves. */
export function playable({ pointer }, draw, update, extra) {
  const clock = createClock();
  return Object.assign(
    (time) => {
      const seconds = clock(time);
      if (seconds) update(seconds, pointer.taps.splice(0), time);
      draw(time);
    },
    { interactive: true, ...extra },
  );
}

/** Where the hand is, a little softer than the real one. `on` fades in. */
export function createHand({ pointer }) {
  const hand = {
    x: 0,
    y: 0,
    on: 0,
    move(seconds) {
      const { x, y, over, held } = pointer;
      const goal = over || held ? 1 : 0;
      if (goal && hand.on < 0.02) Object.assign(hand, { x, y });
      const part = 1 - Math.exp(-seconds * 16);
      if (goal) {
        hand.x += (x - hand.x) * part;
        hand.y += (y - hand.y) * part;
      }
      hand.on += (goal - hand.on) * (1 - Math.exp(-seconds * 6));
      if (hand.on < 0.001) hand.on = 0;
    },
    /** From 1 under the hand to 0 far from it. */
    near: (x, y, reach) =>
      hand.on && hand.on * band(Math.hypot(x - hand.x, y - hand.y), reach),
  };
  return hand;
}

/**
 * Turns something by hand. It goes on turning for a while, and a tap gives it
 * a push. With `faces` it comes back to the side that it shows.
 */
export function createSpin(grid, { faces = false, push = 7 } = {}) {
  const { columns, height, pointer } = grid;
  const unit = 3.6 / Math.min(columns, height);
  const yaw = { at: 0, speed: 0 };
  const pitch = { at: 0, speed: 0 };
  const spin = {
    yaw: 0,
    pitch: 0,
    move(seconds, taps) {
      const follow = (part, speed, strength) => {
        part.speed += (speed * unit - part.speed) * strength;
      };
      if (pointer.held) {
        const strength = 1 - Math.exp(-seconds * 22);
        follow(yaw, pointer.vx, strength);
        follow(pitch, pointer.vy, strength);
      } else if (pointer.over) {
        // The mouse brushes past it without holding it.
        const strength = 1 - Math.exp(-seconds * 1.6);
        if (Math.abs(pointer.vx) > 20) follow(yaw, pointer.vx, strength);
        if (Math.abs(pointer.vy) > 20) follow(pitch, pointer.vy, strength);
      }
      for (const [x] of taps)
        yaw.speed +=
          push *
          Math.sign(Math.abs(yaw.speed) > 1 ? yaw.speed : columns / 2 - x);
      yaw.speed = clamp(yaw.speed, -16, 16);
      pitch.speed = clamp(pitch.speed, -8, 8);
      if (pointer.held) {
        yaw.at += yaw.speed * seconds;
        pitch.at += pitch.speed * seconds;
      } else {
        spring(pitch, 0, seconds, 7);
        if (faces && Math.abs(yaw.speed) < 4)
          spring(yaw, Math.round(yaw.at / 6.2832) * 6.2832, seconds, 7, 0.7);
        else {
          yaw.speed *= Math.exp(-seconds * 1.1);
          yaw.at += yaw.speed * seconds;
        }
      }
      pitch.at = clamp(pitch.at, -0.9, 0.9);
      spin.yaw = yaw.at;
      spin.pitch = pitch.at;
    },
  };
  return spin;
}

/**
 * Something that comes to the hand and goes back when it leaves. `part` says
 * how far it comes, from 0 to 1. `move` needs the place it would have alone.
 */
export function createVisitor(
  hand,
  { part = 0.8, stiff = 14, damped = 0.8 } = {},
) {
  const [x, y] = [
    { at: 0, speed: 0 },
    { at: 0, speed: 0 },
  ];
  const visitor = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    move(seconds, homeX, homeY) {
      const wish = part * hand.on;
      visitor.x = spring(x, (hand.x - homeX) * wish, seconds, stiff, damped);
      visitor.y = spring(y, (hand.y - homeY) * wish, seconds, stiff, damped);
      visitor.vx = x.speed;
      visitor.vy = y.speed;
    },
    /** A sudden push. */
    push(vx, vy) {
      x.speed += vx;
      y.speed += vy;
    },
  };
  return visitor;
}

const across = 18;
const down = 12;

/**
 * Air that the hand stirs. `at(x, y)` says how far it moves something there.
 * It swings back like grass. A tap blows everything away from it.
 */
export function createAir(grid, { stiff = 40, damped = 0.35, most = 12 } = {}) {
  const { columns, height, pointer } = grid;
  const parts = Array.from({ length: (across + 1) * (down + 1) }, (_, i) => ({
    px: ((i % (across + 1)) / across) * columns,
    py: (Math.floor(i / (across + 1)) / down) * height,
    x: { at: 0, speed: 0 },
    y: { at: 0, speed: 0 },
  }));
  const reach = Math.min(columns, height) * 0.2;
  let still = true;
  return {
    move(seconds, taps) {
      const speed = Math.hypot(pointer.vx, pointer.vy);
      const stirs = pointer.over && speed > 4;
      if (still && !stirs && !taps.length) return;
      still = true;
      for (const { px, py, x, y } of parts) {
        if (stirs) {
          const near = band(Math.hypot(px - pointer.x, py - pointer.y), reach);
          const force = near * seconds * 11 * Math.min(1, 160 / speed);
          x.speed += pointer.vx * force;
          y.speed += pointer.vy * force;
        }
        for (const [tx, ty] of taps) {
          const [dx, dy] = [px - tx, py - ty];
          const far = Math.hypot(dx, dy) || 1;
          const force = band(far, reach * 1.7) * most * 7;
          x.speed += (dx / far) * force;
          y.speed += (dy / far) * force;
        }
        for (const part of [x, y]) {
          spring(part, 0, seconds, stiff, damped);
          part.at = clamp(part.at, -most, most);
          if (Math.abs(part.at) + Math.abs(part.speed) > 0.02) still = false;
          else part.at = part.speed = 0;
        }
      }
    },
    at(x, y) {
      if (still) return [0, 0];
      const cx = clamp((x / columns) * across, 0, across - 0.001);
      const cy = clamp((y / height) * down, 0, down - 0.001);
      const [column, row] = [Math.floor(cx), Math.floor(cy)];
      const [u, v] = [cx - column, cy - row];
      const i = row * (across + 1) + column;
      const mix = (axis) =>
        (parts[i][axis].at * (1 - u) + parts[i + 1][axis].at * u) * (1 - v) +
        (parts[i + across + 1][axis].at * (1 - u) +
          parts[i + across + 2][axis].at * u) *
          v;
      return [mix("x"), mix("y")];
    },
  };
}

/** Rings that run outward from every tap, and small ones behind the hand. */
export function createRings(
  grid,
  { speed = 0.55, wide = 0.045, trail = true } = {},
) {
  const { columns, height, pointer } = grid;
  const size = Math.min(columns, height);
  let rings = [];
  let since = 0;
  return {
    move(seconds, taps) {
      for (const ring of rings) ring.age += seconds;
      rings = rings.filter(({ age, life }) => age < life);
      for (const [x, y] of taps)
        rings.push({ x, y, age: 0, life: 2, strong: 1 });
      since += seconds;
      if (
        trail &&
        pointer.over &&
        since > 0.22 &&
        Math.hypot(pointer.vx, pointer.vy) > 12
      ) {
        since = 0;
        const { x, y } = pointer;
        rings.push({ x, y, age: 0, life: 1, strong: 0.45 });
      }
      if (rings.length > 9) rings.splice(0, rings.length - 9);
    },
    /** How strong the rings are at a place, from 0 to about 1. */
    at(x, y) {
      let sum = 0;
      for (const ring of rings) {
        const far =
          Math.hypot(x - ring.x, y - ring.y) / size - ring.age * speed;
        if (Math.abs(far) < wide * 3)
          sum += band(far, wide) * ring.strong * (1 - ring.age / ring.life);
      }
      return sum;
    },
  };
}

/** Lights up what is already drawn under the hand and under rings. */
export function shineOn(
  grid,
  hand,
  rings,
  { reach = 0.13, strong = 0.4 } = {},
) {
  const { columns, aspect, height, light } = grid;
  const wide = reach * Math.min(columns, height);
  for (let i = 0; i < light.length; i++) {
    if (!light[i]) continue;
    const x = (i % columns) + 0.5;
    const y = (Math.floor(i / columns) + 0.5) * aspect;
    const added = hand.near(x, y, wide) * strong + (rings?.at(x, y) ?? 0) * 0.6;
    if (added > 0.02) grid.shine(i, added);
  }
}

/** Small lights that fly apart. `fall` pulls them down, or up below zero. */
export function createSparks(
  grid,
  { fall = 40, life = 1.4, codes = [42, 43, 46] } = {},
) {
  const { columns, height, aspect } = grid;
  let sparks = [];
  let count = 0;
  return {
    burst(x, y, { many = 14, speed = 30, wide = 2 } = {}) {
      for (let i = 0; i < many; i++) {
        const seed = count++ * 5;
        const angle = noiseAt(seed) * 6.2832;
        const quick = speed * (0.3 + 0.7 * noiseAt(seed + 1));
        sparks.push({
          x: x + (noiseAt(seed + 2) - 0.5) * wide,
          y: y + (noiseAt(seed + 3) - 0.5) * wide,
          vx: Math.cos(angle) * quick,
          vy: Math.sin(angle) * quick,
          life: life * (0.6 + 0.4 * noiseAt(seed + 4)),
          tone: i % 2,
          age: 0,
        });
      }
      if (sparks.length > 90) sparks.splice(0, sparks.length - 90);
    },
    move(seconds) {
      for (const spark of sparks) {
        const slower = Math.exp(-seconds * 1.6);
        spark.vx *= slower;
        spark.vy = spark.vy * slower + fall * seconds;
        spark.x += spark.vx * seconds;
        spark.y += spark.vy * seconds;
        spark.age += seconds;
      }
      sparks = sparks.filter(({ age, life: own }) => age < own);
    },
    draw() {
      for (const { x, y, age, life: own, tone } of sparks) {
        if (x < 0 || x >= columns || y < 0 || y >= height) continue;
        const left = 1 - age / own;
        const code = codes[Math.floor((1 - left) * codes.length)];
        grid.put(
          Math.floor(x),
          Math.floor(y / aspect),
          clamp(0.25 + left),
          code,
          tone,
        );
      }
    },
  };
}

/** Goes to 1 after `start()` and back to 0: `rise`, then `stay`, then `fade`. */
export function createPulse(rise, stay, fade) {
  let since = Infinity;
  return {
    /** Does nothing while the last one still runs, unless `again`. */
    start(again = false) {
      if (again || since > rise + stay + fade) since = 0;
    },
    move(seconds) {
      since += seconds;
    },
    get at() {
      if (since > rise + stay + fade) return 0;
      return (
        smooth(0, rise, since) * smooth(rise + stay + fade, rise + stay, since)
      );
    },
    get since() {
      return since;
    },
  };
}
