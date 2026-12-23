import { scenes } from "./ascii/scenes.js";
import { addWave } from "./ascii/led.js";
import { createStage, motion } from "./ascii/stage.js";
import { loadClip, startClip } from "./clips.js";
import { createSlider } from "./slider.js";
import { createTabs } from "./tabs.js";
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

// Pictures of the app come in both themes. The page starts with still ones, and
// a clip loads when it is on screen.
const shots = [...document.querySelectorAll("[data-shot]")];
const clips = [...document.querySelectorAll("[data-clip]")];
const near = new Set();
const playing = new Map();
const fileOf = (name, end = "") => {
  // The clip about themes shows all of them.
  const light = theme.name === "light" && name !== "themes" ? "-light" : "";
  return `media/${name}${light}${end}.webp`;
};
function show(image, file) {
  if (image.src.startsWith("blob:")) URL.revokeObjectURL(image.src);
  if (image.getAttribute("src") !== file) image.src = file;
}

// In the slider only the clip in front plays. When it ends, the next one comes.
const list = document.querySelector(".slides");
const slides = [...list.children];
const names = [...document.querySelectorAll("[data-slide]")];
let slide = slides[0];
let ending;
function follow(clip, length) {
  const index = slides.indexOf(slide);
  names[index].style.setProperty("--length", `${length}ms`);
  names[index].classList.add("playing");
  const next = slides[(index + 1) % slides.length].querySelector("[data-clip]");
  loadClip(fileOf(next.dataset.clip)).catch(() => {});
  // While someone drags, it waits and asks again.
  const end = () => {
    if (!slider.advance()) ending = setTimeout(end, 500);
  };
  ending = setTimeout(end, length);
}
function unfollow() {
  clearTimeout(ending);
  for (const name of names) name.classList.remove("playing");
}

async function play(clip, file) {
  const image = clip.querySelector("img");
  // Whatever starts this clip again replaces this mark.
  const turn = { file };
  playing.set(clip, turn);
  const inFront = slide.contains(clip);
  if (inFront) unfollow();
  let length = 8000;
  let source = file;
  try {
    ({ source, length } = startClip(await loadClip(file), motion.speed));
  } catch {
    // Without the download there is still the picture itself to try.
  }
  if (playing.get(clip) !== turn) {
    if (source !== file) URL.revokeObjectURL(source);
    return;
  }
  show(image, source);
  if (inFront) follow(clip, length);
}
function showPictures() {
  for (const image of shots) show(image, fileOf(image.dataset.shot));
  for (const clip of clips) {
    const { clip: name } = clip.dataset;
    const waits = list.contains(clip) && !slide.contains(clip);
    if (motion.allowed && near.has(clip) && !waits) {
      if (playing.get(clip)?.file !== fileOf(name)) play(clip, fileOf(name));
      continue;
    }
    if (playing.delete(clip) && slide.contains(clip)) unfollow();
    show(clip.querySelector("img"), fileOf(name, "-still"));
  }
}
const slider = createSlider({
  list,
  names,
  onChange(front) {
    unfollow();
    slide = front;
    showPictures();
  },
});
const watcher = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      if (isIntersecting) near.add(target);
      else near.delete(target);
    showPictures();
  },
  // Clips in the slider take turns, so theirs starts once half of it shows.
  { threshold: [0, 0.5] },
);
clips.forEach((clip) => watcher.observe(clip));

createTabs(document.querySelector(".library-names"));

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
  document.documentElement.classList.toggle("still", !allowed);
  showPictures();
  for (const button of buttons) {
    button.classList.toggle("paused", !allowed);
    button.title = button.ariaLabel = allowed ? "Pause motion" : "Play motion";
  }
}
buttons.forEach(
  (button) => (button.onclick = () => setMotion(!motion.allowed)),
);
setMotion(motion.allowed);

// Three speeds. The last one is the normal one.
const speeds = [0.4, 0.7, 1];
const speedKey = "clover-homepage-speed";
const speedButtons = [...document.querySelectorAll(".speed input")];
function setSpeed(index) {
  motion.speed = speeds[index];
  speedButtons[index].checked = true;
  // Clips carry their speed inside, so the ones that play start again.
  playing.clear();
  showPictures();
}
speedButtons.forEach((button, index) => {
  button.onchange = () => {
    setSpeed(index);
    try {
      localStorage.setItem(speedKey, index);
    } catch {}
  };
});
try {
  const saved = Number(localStorage.getItem(speedKey) ?? 2);
  if (saved !== 2 && speeds[saved]) setSpeed(saved);
} catch {}

const year = new Date().getFullYear();
if (year > 2026) document.getElementById("years").textContent = `2026–${year}`;
