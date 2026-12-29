import "./page.js";
import { contactAddress } from "./contactAddress.js";
import { texts } from "./texts.js";

// The contact part of the page about the project. The address appears once a visitor presses Run.

const program = document.getElementById("contact-code");
const answer = document.getElementById("contact-answer");
const link = document.getElementById("contact-address");
const copy = document.getElementById("contact-copy");

document.getElementById("contact-run").onclick = (event) => {
  // A script that clicks on everything gets nothing.
  if (!event.isTrusted) return;
  const address = contactAddress(program.textContent);
  link.textContent = address;
  link.href = `mailto:${address}`;
  answer.hidden = false;
  link.focus();
};
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(link.textContent);
    copy.textContent = texts.copied;
  } catch {
    // Without access to the clipboard, the visitor can copy the selection.
    getSelection().selectAllChildren(link);
    copy.textContent = texts.selected;
  }
};
