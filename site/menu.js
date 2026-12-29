// The menu of pages on small screens. The browser opens and closes it, also with
// Escape or a tap beside it. This closes it in the two cases that it leaves open.

const menu = document.querySelector("#pages");

const close = () => {
  if (menu.matches(":popover-open")) menu.hidePopover();
};

if (menu.showPopover) {
  // A link to a part of the same page.
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });
  // A turned phone or a wider window, where the links are in the bar itself.
  matchMedia("(max-width: 1320px)").addEventListener("change", close);
}
