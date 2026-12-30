import "./language.js";
import "./menu.js";
import { addWave } from "./ascii/led.js";
import { lowerScenes } from "./ascii/scenes.js";
import { createSponsor } from "./ascii/sponsor.js";
import { createStage, motion } from "./ascii/stage.js";
import { restartClips, showPictures } from "./pictures.js";
import "./stars.js";
import { createTabs } from "./tabs.js";
import { texts } from "./texts.js";
import { theme } from "./theme.js";

// What all pages share. A page only has some of these elements.

export const shuffle = (list) => {
  const order = [...list];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

const wide = matchMedia("(min-width: 900px)");
const between = (low, value, high) => Math.max(low, Math.min(high, value));
const large = (width) => between(5.5, width / 125, 10);
const small = (width) => between(4.5, width / 72, 7);
// The side of the text next to an animation. It is the right one in Arabic.
const side = document.documentElement.dir === "rtl" ? "right" : "left";
const beside = wide.matches ? `${side} bottom` : "bottom";
const stages = {
  nature: {
    order: shuffle(lowerScenes),
    cell: large,
    fade: wide.matches ? `${side} top bottom` : "top bottom",
  },
  story: {
    order: ["tree", "butterfly", "clover3d"],
    cell: large,
    fade: beside,
  },
  support: {
    order: ["lanterns", "cloverField"],
    cell: large,
    fade: beside,
  },
  contact: { order: ["bird"], cell: large, fade: beside },
  docs: {
    order: shuffle(["search", "notebook", "sorting"]),
    cell: large,
    fade: beside,
  },
  desktop: {
    order: ["laptop"],
    // Finer than the globe, so that the program on the screen can be read.
    cell: (width) => between(4.5, width / 112, 6),
  },
  website: { order: ["globe"], cell: small },
  academy: { order: ["cap"], cell: (width) => between(4.5, width / 120, 7) },
  academyTop: { order: ["cap"], cell: large, fade: beside },
  skills: {
    order: ["skillTree"],
    cell: (width) => between(4.5, width / 110, 7),
  },
  footer: {
    order: shuffle(["vines", "waves", "meadow"]),
    cell: large,
    fade: "top",
  },
};
for (const element of document.querySelectorAll("[data-stage]"))
  createStage(element, stages[element.dataset.stage]);

// The sponsor's place shows the name that a visitor types. It stays here.
const sponsorName = document.getElementById("sponsor-name");
if (sponsorName) {
  const text = () => sponsorName.value.trim() || sponsorName.placeholder;
  const sponsor = createSponsor(text());
  const stage = createStage(document.getElementById("sponsor-stage"), {
    order: [sponsor.scene],
    cell: (width) => between(3, width / 170, 5),
  });
  sponsorName.oninput = () => {
    sponsor.setText(text());
    stage.refresh();
  };
  document.fonts.load('700 100px "JetBrains Mono"').then(() => {
    sponsor.redraw();
    stage.refresh();
  });
}

/** The large animation at the top of the home page. */
export const createHero = (element, options) =>
  createStage(element, { cell: large, fade: beside, ...options });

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

document.querySelectorAll('[role="tablist"]').forEach(createTabs);

const version = document.getElementById("version");
if (version)
  version.onchange = () => {
    for (const part of document.querySelectorAll("[data-version]"))
      part.hidden = part.dataset.version !== version.value;
  };

document.querySelectorAll(".open").forEach(addWave);

const themeButton = document.getElementById("theme");
function showTheme() {
  themeButton.title = themeButton.ariaLabel =
    theme.name === "light" ? texts.useDark : texts.useLight;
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
    button.title = button.ariaLabel = allowed ? texts.pause : texts.play;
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
  if (speedButtons.length) speedButtons[index].checked = true;
  restartClips();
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
