// The contact page. Spam bots search pages and repositories for addresses, so
// this one is never written anywhere. It's put together when a visitor presses
// Run, just as the C program on the page would do it. Change both together.

const who = "contact";
const where = "clover-notebook.net";

export const contactAddress = () => who + String.fromCharCode(64) + where;

function connect(button) {
  const answer = document.getElementById("contact-answer");
  const link = document.getElementById("contact-address");
  const copy = document.getElementById("contact-copy");
  button.onclick = (event) => {
    // A script that clicks on everything gets nothing.
    if (!event.isTrusted) return;
    link.textContent = contactAddress();
    link.href = `mailto:${contactAddress()}`;
    answer.hidden = false;
    link.focus();
  };
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(contactAddress());
      copy.textContent = "Copied";
    } catch {
      // Without access to the clipboard, the visitor can copy the selection.
      getSelection().selectAllChildren(link);
      copy.textContent = "Selected, now copy it";
    }
  };
}

const button = globalThis.document?.getElementById?.("contact-run");
if (button) connect(button);
