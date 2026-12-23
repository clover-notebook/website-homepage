import { scenes } from "./ascii/scenes.js";
import { addWave } from "./ascii/led.js";
import { createStage, motion } from "./ascii/stage.js";
import { createSlider } from "./slider.js";
import { theme } from "./theme.js";

const shuffle = (list) => {
  const order = [...list];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

/** All scenes in a random order. It never starts like the last visit. */
function heroOrder() {
  const order = shuffle(Object.keys(scenes));
  const key = "clover-homepage-scene";
  // Browsers that block storage throw here. Then a repetition is possible.
  try {
    if (order[0] === localStorage.getItem(key)) order.push(order.shift());
    localStorage.setItem(key, order[0]);
  } catch {}
  return order;
}

const name = document.getElementById("scene-name");
const wide = matchMedia("(min-width: 900px)");
const between = (low, value, high) => Math.max(low, Math.min(high, value));
const large = (width) => between(5.5, width / 125, 10);
const small = (width) => between(4.5, width / 72, 7);
const stages = {
  hero: {
    order: heroOrder(),
    cell: large,
    fade: wide.matches ? "left bottom" : "bottom",
    onScene: (scene) => (name.textContent = scene.name),
  },
  nature: {
    order: shuffle(["night", "butterfly", "tree", "falling"]),
    cell: large,
    fade: wide.matches ? "left top bottom" : "top bottom",
  },
  desktop: { order: ["gears"], cell: small },
  website: { order: ["globe"], cell: small },
  footer: {
    order: shuffle(["vines", "waves", "meadow"]),
    cell: large,
    fade: "top",
  },
};
let hero;
for (const element of document.querySelectorAll("[data-stage]")) {
  const stage = createStage(element, stages[element.dataset.stage]);
  if (element.dataset.stage === "hero") hero = stage;
}
document.getElementById("next-scene").onclick = () => hero.next();

// Frames of characters around the boxes.
for (const element of document.querySelectorAll("[data-frame]")) {
  const line = (title) => {
    const row = document.createElement("div");
    row.className = "frame-line";
    row.ariaHidden = "true";
    const fill = document.createElement("span");
    fill.textContent = "-".repeat(300);
    row.append(title ? `+-- ${title} ` : "+", fill, "+");
    return row;
  };
  element.prepend(line(element.dataset.frame));
  element.append(line());
}

// Pictures of the app come in both themes. The page starts with still ones,
// and a clip loads when it is on screen. In the slider only one plays.
const shots = [...document.querySelectorAll("[data-shot]")];
const clips = [...document.querySelectorAll("[data-clip]")];
const near = new Set();
let slide;
function show(image, name, end = "") {
  // The clip about themes shows all of them.
  const light = theme.name === "light" && name !== "themes" ? "-light" : "";
  const file = `media/${name}${light}${end}.webp`;
  if (image.getAttribute("src") !== file) image.src = file;
}
function showPictures() {
  for (const image of shots) show(image, image.dataset.shot);
  for (const clip of clips) {
    const waits = clip.closest(".slides") && !slide?.contains(clip);
    const plays = motion.allowed && near.has(clip) && !waits;
    show(clip.querySelector("img"), clip.dataset.clip, plays ? "" : "-still");
  }
}
const watcher = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      if (isIntersecting) near.add(target);
      else near.delete(target);
    showPictures();
  },
  { rootMargin: "200px" },
);
clips.forEach((clip) => watcher.observe(clip));

createSlider({
  list: document.querySelector(".slides"),
  names: [...document.querySelectorAll("[data-slide]")],
  previous: document.getElementById("previous"),
  next: document.getElementById("next"),
  onChange(current) {
    slide = current;
    showPictures();
  },
});

document.querySelectorAll(".open").forEach(addWave);

const themeButton = document.getElementById("theme");
function showTheme() {
  const other = theme.name === "light" ? "dark" : "light";
  themeButton.title = themeButton.ariaLabel = `Use the ${other} theme`;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]'))
    meta.content = theme.look.bg;
  showPictures();
}
themeButton.onclick = theme.toggle;
theme.onChange(showTheme);
showTheme();

const buttons = document.querySelectorAll(".motion");
function setMotion(allowed) {
  motion.set(allowed);
  showPictures();
  for (const button of buttons)
    button.textContent = allowed ? "Pause motion" : "Play motion";
}
buttons.forEach(
  (button) => (button.onclick = () => setMotion(!motion.allowed)),
);
setMotion(motion.allowed);
