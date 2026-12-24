// The language menu in the header. Its entries are links, so it also works
// without this script, which remembers the choice and closes the menu.
// The script in pages/redirect.js reads the choice on the next visit.

const key = "clover-homepage-language";
const menu = document.querySelector(".languages");

menu.addEventListener("click", (event) => {
  const link = event.target.closest("[data-language]");
  if (!link) return;
  try {
    localStorage.setItem(key, link.dataset.language);
  } catch {}
  // Stay at the same part of the page.
  link.hash = location.hash;
});
addEventListener("pointerdown", (event) => {
  if (!menu.contains(event.target)) menu.open = false;
});
menu.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget))
    menu.open = false;
});
menu.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menu.open) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});
