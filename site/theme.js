// The theme follows the system until the visitor picks one with the button.
// The script in index.html sets it before the first paint. style.css only looks
// at this attribute, so that text and pictures can't end up in two themes when
// something around the page, such as a preview, sets a color scheme of its own.

const key = "clover-homepage-theme";
const system = matchMedia("(prefers-color-scheme: light)");
const root = document.documentElement;
const listeners = new Set();

// What the canvases need. style.css has the same colors.
const looks = {
  dark: { bg: "#0e111a", fg: "#f1f4f8", accent: "#0ae2a2" },
  light: { bg: "#fcfdfe", fg: "#0e111a", accent: "#00835d" },
};

const systemTheme = () => (system.matches ? "light" : "dark");
let followsSystem = root.dataset.follows === "system";

export const theme = {
  get name() {
    return root.dataset.scheme;
  },
  get look() {
    return looks[theme.name];
  },
  toggle() {
    const next = theme.name === "light" ? "dark" : "light";
    followsSystem = next === systemTheme();
    // Browsers that block storage throw here. The choice then lasts one visit.
    try {
      if (followsSystem) localStorage.removeItem(key);
      else localStorage.setItem(key, next);
    } catch {}
    apply(next);
  },
  onChange(listener) {
    listeners.add(listener);
  },
};

function apply(name) {
  root.dataset.scheme = name;
  for (const listener of listeners) listener();
}
system.addEventListener("change", () => {
  if (followsSystem) apply(systemTheme());
});
