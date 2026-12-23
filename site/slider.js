import { motion } from "./ascii/stage.js";

/**
 * Steps through a row that also scrolls by itself, by touch, wheel or arrow
 * keys. `onChange` gets the slide that is at the start of the row.
 */
export function createSlider({ list, names, previous, next, onChange }) {
  const slides = [...list.children];
  let current = -1;

  const go = (index) =>
    list.scrollTo({
      left: slides[index].offsetLeft - slides[0].offsetLeft,
      behavior: motion.allowed ? "smooth" : "auto",
    });
  function update() {
    const step = slides[1].offsetLeft - slides[0].offsetLeft;
    const index = Math.min(
      slides.length - 1,
      Math.max(0, Math.round(list.scrollLeft / step)),
    );
    if (index === current) return;
    current = index;
    slides.forEach((slide, i) =>
      slide.classList.toggle("current", i === index),
    );
    names.forEach((name, i) => {
      if (i === index) name.setAttribute("aria-current", "true");
      else name.removeAttribute("aria-current");
    });
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    onChange(slides[index]);
  }

  names.forEach((name, i) => (name.onclick = () => go(i)));
  slides.forEach((slide, i) => (slide.onclick = () => i !== current && go(i)));
  previous.onclick = () => go(Math.max(0, current - 1));
  next.onclick = () => go(Math.min(slides.length - 1, current + 1));
  list.addEventListener("keydown", (event) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!by || !slides[current + by]) return;
    event.preventDefault();
    go(current + by);
  });
  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
  update();
}
