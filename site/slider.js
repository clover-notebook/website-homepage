import { motion } from "./ascii/stage.js";
import { arrows } from "./direction.js";

const smooth = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
// Pixels a pointer may move before a press becomes a drag.
const slack = 6;

/**
 * Turns a list into an endless row: after the last slide comes the first one.
 * It moves by dragging, sideways scrolling, the arrow keys and `names`, one
 * button for each slide. `onChange` gets the slide that comes to the front.
 */
export function createSlider({ list, names, onChange }) {
  const slides = [...list.children];
  const count = slides.length;
  const wrap = (index) => ((index % count) + count) % count;
  // How far the row has moved, in slides. It keeps growing past the last one.
  let position = 0;
  let current = 0;
  // From one slide to the next, in pixels. Negative when they go to the left.
  let step = 0;
  let animation = 0;

  function place() {
    slides.forEach((slide, i) => {
      // Two slides wait on the left, and all others on the right.
      const place = wrap(i - position + 2) - 2;
      slide.style.translate = `${(place - i) * step}px 0`;
    });
  }
  function select(index) {
    current = wrap(index);
    slides.forEach((slide, i) =>
      slide.classList.toggle("current", i === current),
    );
    names.forEach((name, i) => {
      if (i === current) name.setAttribute("aria-current", "true");
      else name.removeAttribute("aria-current");
    });
    onChange(slides[current]);
  }
  function moveTo(target, duration) {
    cancelAnimationFrame(animation);
    if (wrap(target) !== current) select(target);
    if (!motion.allowed) {
      position = wrap(target);
      return place();
    }
    const from = position;
    const start = performance.now();
    const draw = (now) => {
      const t = Math.min(
        1,
        (Math.max(0, now - start) * motion.speed) / duration,
      );
      position = from + (target - from) * smooth(t);
      if (t === 1) position = wrap(target);
      else animation = requestAnimationFrame(draw);
      place();
    };
    animation = requestAnimationFrame(draw);
  }
  // The shorter way around.
  const show = (index) => {
    const ahead = wrap(index - Math.round(position));
    const way = ahead > count / 2 ? ahead - count : ahead;
    moveTo(Math.round(position) + way, 550);
  };

  names.forEach((name, i) => (name.onclick = () => show(i)));
  list.addEventListener("keydown", (event) => {
    const by = arrows[event.key];
    if (!by) return;
    event.preventDefault();
    show(current + by);
  });

  let drag;
  list.addEventListener("pointerdown", (event) => {
    if (event.button || !event.isPrimary) return;
    drag = { x: event.clientX, from: position, moved: false, speed: 0 };
    drag.last = { x: event.clientX, time: event.timeStamp };
  });
  list.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const by = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(by) < slack) return;
      drag.moved = true;
      drag.from = position;
      drag.x = event.clientX;
      cancelAnimationFrame(animation);
      list.setPointerCapture(event.pointerId);
      list.classList.add("dragged");
      return;
    }
    const time = Math.max(1, event.timeStamp - drag.last.time);
    drag.speed = (event.clientX - drag.last.x) / time;
    drag.last = { x: event.clientX, time: event.timeStamp };
    position = drag.from - by / step;
    place();
  });
  const drop = (event) => {
    if (!drag) return;
    const { moved, from, speed, last } = drag;
    drag = undefined;
    if (!moved) return;
    list.classList.remove("dragged");
    // A quick throw or a fifth of a slide is enough to reach the next one.
    const thrown =
      event.timeStamp - last.time < 80 ? -speed * Math.sign(step) * 0.4 : 0;
    const way = position - from + thrown;
    const start = Math.round(from);
    let target = Math.round(position);
    if (target === start && Math.abs(way) > 0.2) target += Math.sign(way);
    moveTo(target, 380);
  };
  list.addEventListener("pointerup", (event) => {
    const pressed = drag && !drag.moved && event.target.closest("li");
    drop(event);
    if (pressed && slides.indexOf(pressed) !== current)
      show(slides.indexOf(pressed));
  });
  list.addEventListener("pointercancel", drop);

  // Two fingers on a touchpad, or a wheel that tilts.
  let rest;
  list.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      cancelAnimationFrame(animation);
      position += event.deltaX / step;
      place();
      clearTimeout(rest);
      rest = setTimeout(() => moveTo(Math.round(position), 300), 90);
    },
    { passive: false },
  );

  list.classList.add("ready");
  new ResizeObserver(() => {
    step = slides[1].offsetLeft - slides[0].offsetLeft;
    place();
  }).observe(list);
  select(0);
  return {
    /** Slowly, because nobody asked for it. Waits while someone drags. */
    advance() {
      if (drag?.moved) return false;
      moveTo(Math.round(position) + 1, 1100);
      return true;
    },
  };
}
