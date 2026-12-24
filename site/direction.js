// Which way the arrow keys go through a row: in Arabic the next one is on the
// left.
const next = document.documentElement.dir === "rtl" ? -1 : 1;
export const arrows = { ArrowLeft: -next, ArrowRight: next };
