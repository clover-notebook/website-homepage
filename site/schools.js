import "./page.js";
import { ourAddress } from "./address.js";
import { checkSchool, findSchools, readSchools } from "./schoolList.js";
import { texts } from "./texts.js";

// The form for schools. A school writes what it would like, and gets a finished
// email in its own email app. So no server gets the data, and the email comes from
// the address of the person who writes, which a form could only claim.

const form = document.getElementById("schools-form");
const fields = form.elements;
const list = document.getElementById("schools-found");
const mistake = form.querySelector(".schools-mistake");
const ready = document.getElementById("schools-ready");
const letter = document.getElementById("schools-letter");
const copy = document.getElementById("schools-copy");
const address = document.getElementById("schools-address");

// The browser knows the names of all countries. Some codes are of groups of
// countries or no longer used.
const notCountries = new Set(
  "AC AN BU CP CQ CS DD DG EA EU EZ FX IC NT QO SU TA TP UK UN XA XB YD YU ZR ZZ".split(
    " ",
  ),
);
const language = document.documentElement.lang;
const namesOf = (language) => {
  const names = new Intl.DisplayNames([language], {
    type: "region",
    fallback: "none",
  });
  return (code) => names.of(code);
};
const nameHere = namesOf(language);
const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const countries = letters
  .flatMap((first) => letters.map((second) => first + second))
  .filter((code) => !notCountries.has(code) && nameHere(code))
  .map((code) => ({ code, name: nameHere(code) }))
  .sort((a, b) => a.name.localeCompare(b.name, language));
for (const { code, name } of countries)
  fields.country.add(new Option(name, code));

// The list is large, so it only comes once someone starts to fill in the form.
// The form also works without it.
let schools;
let loading;
const load = () =>
  (loading ??= fetch(new URL("schools.txt", import.meta.url))
    .then((answer) => {
      if (!answer.ok) throw new Error(`Status ${answer.status}`);
      return answer.text();
    })
    .then((text) => {
      schools = readSchools(text);
    })
    .catch(() => {
      loading = undefined;
    }));
form.addEventListener("focusin", load, { once: true });

let found = [];
let chosen = -1;
function closeList() {
  found = [];
  chosen = -1;
  list.hidden = true;
  fields.school.setAttribute("aria-expanded", "false");
  fields.school.removeAttribute("aria-activedescendant");
}
function suggest() {
  if (!schools || document.activeElement !== fields.school) return;
  closeList();
  found = findSchools(schools, fields.school.value, fields.country.value);
  if (!found.length) return;
  list.replaceChildren(
    ...found.map(({ name, town, domain }, i) => {
      const row = document.createElement("li");
      row.id = `school-${i}`;
      row.role = "option";
      row.ariaSelected = "false";
      const title = document.createElement("bdi");
      title.textContent = name;
      const place = document.createElement("small");
      place.dir = "ltr";
      place.textContent = [town, domain].filter(Boolean).join(" · ");
      row.append(title, place);
      row.onclick = () => take(found[i]);
      return row;
    }),
  );
  list.hidden = false;
  fields.school.setAttribute("aria-expanded", "true");
}
// What the list filled in. Another school can replace it, but never what someone
// wrote or changed.
const filled = {};
function fill(name, value) {
  const field = fields[name];
  if (field.value && field.value !== filled[name]) return;
  field.value = value ?? "";
  // A country that isn't in the list.
  if (field.selectedIndex < 0) field.value = "";
  filled[name] = field.value;
}
function take({ name, country, town, web }) {
  fields.school.value = name;
  fill("country", country);
  fill("town", town);
  fill("web", web);
  closeList();
}
fields.school.addEventListener("input", async () => {
  await load();
  suggest();
});
fields.school.addEventListener("blur", closeList);
fields.school.addEventListener("keydown", (event) => {
  if (!found.length) return;
  if (event.key === "Escape") closeList();
  else if (event.key === "Enter" && chosen >= 0) {
    event.preventDefault();
    take(found[chosen]);
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : chosen < 0 ? 0 : -1;
    chosen = (chosen + step + found.length) % found.length;
    [...list.children].forEach((row, i) => {
      row.ariaSelected = String(i === chosen);
    });
    fields.school.setAttribute("aria-activedescendant", `school-${chosen}`);
  }
});
// Otherwise the field loses its focus, which closes the list before the click.
list.addEventListener("pointerdown", (event) => event.preventDefault());

const valueOf = (name) => fields[name].value.trim();
const labelOf = (field) =>
  field.closest("label").querySelector("span").textContent;
const shownOf = (field) =>
  field.selectedOptions
    ? field.selectedOptions[0].textContent
    : field.value.trim();

function mistakeIn(field) {
  if (field.name === "email" && field.value) return texts.schools.wrongEmail;
  // A number field is also empty for what isn't a number.
  if (field.name === "students" && (field.value || field.validity.badInput))
    return texts.schools.wrongNumber;
  return texts.schools.missing.replace("{field}", labelOf(field));
}

/** What helps to answer, in English whatever the language of the page is. */
function summary() {
  const { value: country } = fields.country;
  const facts = [fields.role.value, namesOf("en")(country) ?? country];
  if (schools) {
    const { isFound, mail, owner } = checkSchool(
      schools,
      valueOf("school"),
      valueOf("email"),
    );
    facts.push(
      isFound ? "school in the list" : "school not in the list",
      {
        same: "email of this school",
        other: `email of ${owner}`,
        personal: "personal email",
        unknown: "unknown email",
      }[mail],
    );
  } else facts.push("school not checked");
  return `Clover Notebook: ${facts.join(", ")}`;
}

function writeLetter() {
  const lines = [...fields]
    .filter((field) => field.name && field.name !== "message" && field.value)
    .map((field) => {
      const label = labelOf(field);
      return `${label}${/[?？؟]$/.test(label) ? "" : ":"} ${shownOf(field)}`;
    });
  return [...lines, "", valueOf("message"), "", summary()].join("\n");
}

async function copyLetter() {
  try {
    await navigator.clipboard.writeText(letter.textContent);
  } catch {
    return false;
  }
  const before = copy.textContent;
  copy.textContent = texts.copied;
  copy.disabled = true;
  setTimeout(() => {
    copy.textContent = before;
    copy.disabled = false;
  }, 2000);
  return true;
}

function showAddress(before) {
  const link = document.createElement("a");
  link.href = `mailto:${ourAddress()}`;
  link.dir = "ltr";
  link.textContent = ourAddress();
  address.replaceChildren(before, " ", link);
}

form.addEventListener("input", () => {
  mistake.textContent = "";
  ready.hidden = true;
});
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const wrong = [...fields].find(
    (field) =>
      field.willValidate &&
      (!field.checkValidity() || (field.required && !field.value.trim())),
  );
  if (wrong) {
    mistake.textContent = mistakeIn(wrong);
    wrong.focus();
    return;
  }
  await load();
  letter.textContent = writeLetter();
  address.replaceChildren();
  ready.hidden = false;
  ready.scrollIntoView({ block: "start" });
  ready.focus({ preventScroll: true });
});

// Email apps cut links that are too long. Then the text goes through the clipboard.
const longest = 1900;
document.getElementById("schools-open").onclick = async (event) => {
  // A script that clicks on everything gets nothing.
  if (!event.isTrusted) return;
  const subject = `Clover Notebook for schools: ${valueOf("school")}`;
  const linkWith = (body) =>
    `mailto:${ourAddress()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replaceAll("\n", "\r\n"))}`;
  const full = linkWith(letter.textContent);
  const isLong = full.length > longest;
  const isCopied = isLong && (await copyLetter());
  const link = document.createElement("a");
  link.href = isLong ? linkWith(texts.schools.paste) : full;
  link.click();
  if (!isLong) showAddress(texts.schools.ifNothing);
  else showAddress(isCopied ? texts.schools.longCopied : texts.schools.long);
};
copy.onclick = async (event) => {
  if (!event.isTrusted) return;
  // Without access to the clipboard, the visitor can copy the selection.
  if (!(await copyLetter())) getSelection().selectAllChildren(letter);
  showAddress(texts.schools.sendTo);
};

// Until here the button is off: without this script, the form would put what people
// wrote into the address of the page.
form.querySelector("button").disabled = false;
