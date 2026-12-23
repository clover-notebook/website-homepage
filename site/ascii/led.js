import { clamp } from "./math.js";
import { motion } from "./stage.js";

// Tiny characters light up behind the words of a button, in a wave that runs
// from left to right while the pointer or the keyboard focus is on it.

const cell = 5;
const line = 7;
const characters = ".:-=+*#";
const pace = 210;
const tail = 90;
const pause = 60;

export function addWave(button) {
  const canvas = document.createElement("canvas");
  canvas.ariaHidden = "true";
  button.append(canvas);
  const context = canvas.getContext("2d");
  let request = 0;
  let start = 0;
  let on = false;
  let columns, rows;

  function open() {
    on = true;
    if (request || !motion.allowed) return;
    const { clientWidth: width, clientHeight: height } = button;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.font = "700 8px ui-monospace, Consolas, monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = getComputedStyle(canvas).color;
    columns = Math.ceil(width / cell);
    rows = Math.ceil(height / line);
    start = performance.now();
    request = requestAnimationFrame(draw);
  }
  function draw(now) {
    const { clientWidth: width, clientHeight: height } = button;
    const length = width + tail + pause;
    const run = ((now - start) / 1000) * pace * motion.speed;
    // A wave that has begun runs to its end, so that it never just vanishes.
    if (!motion.allowed || (!on && run % length > width + tail)) {
      context.clearRect(0, 0, width, height);
      request = 0;
      return;
    }
    context.clearRect(0, 0, width, height);
    for (let column = 0; column < columns; column++) {
      const x = (column + 0.5) * cell;
      const behind = (run % length) - x;
      if (behind < 0 || behind > tail) continue;
      const crest = height * (0.5 + 0.34 * Math.sin(x / 17 + now / 260));
      for (let row = 0; row < rows; row++) {
        const y = (row + 0.5) * line;
        const near = 1 - Math.abs(y - crest) / (height * 0.62);
        const flicker = 0.2 * Math.sin(column * 7.3 + row * 3.1 + now / 90);
        const light = clamp(
          (1 - behind / tail) * 0.75 + near * 0.55 + flicker - 0.3,
        );
        if (light < 0.06) continue;
        context.globalAlpha = light;
        context.fillText(
          characters[Math.round(light * (characters.length - 1))],
          x,
          y,
        );
      }
    }
    request = requestAnimationFrame(draw);
  }
  const close = () => (on = false);
  button.addEventListener("pointerenter", open);
  button.addEventListener("pointerleave", close);
  button.addEventListener("focus", open);
  button.addEventListener("blur", close);
}
