import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { languages } from "./languages/index.js";

// Writes the website into dist/: the files of site/, and every page of pages/
// in every language. English is at the root, and the others have a folder each,
// so that search engines find them and a page never shows in English first.

const website = "https://clover-notebook.net/";
const releaseZip =
  "https://github.com/clover-notebook/website-ide/releases/download/v0.2.0/clover-0.2.0-website.zip";
const folder = new URL("./", import.meta.url);
const read = (file) =>
  readFileSync(new URL(`pages/${file}`, folder), "utf8").trim();

// `texts` names the title and description of a page in `meta`.
const pages = {
  "index.html": {
    texts: {
      title: "home",
      description: "homeDescription",
      short: "homeShort",
    },
    script: "main.js",
  },
  "get.html": {
    texts: { title: "get", description: "getDescription" },
    script: "page.js",
  },
  "story.html": {
    texts: { title: "story", description: "storyDescription" },
    script: "page.js",
  },
  "contact.html": {
    texts: { title: "contact", description: "contactDescription" },
    script: "contact.js",
  },
};

const folderOf = (language) => (language === "en" ? "" : `${language}/`);
const addressOf = (language, page) =>
  folderOf(language) + (page === "index.html" ? "" : page);

/** Fills {{name}} and {{group.name}}. A text can contain such names too. */
function fill(template, texts) {
  return template.replace(/\{\{([\w.]+)\}\}/g, (_, name) => {
    const text = name.split(".").reduce((group, key) => group?.[key], texts);
    if (typeof text !== "string") throw new Error(`There is no text ${name}`);
    return fill(text, texts);
  });
}

/** Keeps C/C++ in the texts on one line. Firefox would split it before the ++. */
function keepTogether(page) {
  const body = page.indexOf("<body");
  return (
    page.slice(0, body) +
    page
      .slice(body)
      .replace(
        /(<[^>]*>)|C\/C\+\+/g,
        (found, tag) => tag ?? `<span class="together">${found}</span>`,
      )
  );
}

function languageLinks(current, page, root) {
  return Object.entries(languages)
    .map(([language, { locale, name, direction }]) => {
      const href = root + addressOf(language, page) || "./";
      const mark = language === current ? ' aria-current="true"' : "";
      return `<li><a href="${href}" data-language="${language}" hreflang="${language}"${mark}><span lang="${locale}" dir="${direction}">${name}</span> <span class="code" dir="ltr">(${language})</span></a></li>`;
    })
    .join("\n");
}

function alternates(page) {
  const link = (hreflang, language) =>
    `<link rel="alternate" hreflang="${hreflang}" href="${website}${addressOf(language, page)}" />`;
  return [
    link("x-default", "en"),
    ...Object.keys(languages).map((language) => link(language, language)),
  ].join("\n");
}

/** Sends a visitor of an English page on to their language. See the file. */
function redirect(page) {
  const others = Object.keys(languages).filter((name) => name !== "en");
  const target = page === "index.html" ? "" : page;
  return `<script>\n${fill(read("redirect.js"), {
    others: JSON.stringify(others),
    page: JSON.stringify(target),
  })}\n</script>`;
}

function render(language, page) {
  const texts = languages[language];
  const { texts: names, script } = pages[page];
  const root = language === "en" ? "" : "../";
  const home = page === "index.html";
  const filled = fill(read("layout.html"), {
    ...texts,
    root,
    main: read(page),
    scriptFile: script,
    scriptTexts: JSON.stringify(texts.script),
    redirect: language === "en" ? redirect(page) : "",
    alternates: alternates(page),
    languageLinks: languageLinks(language, page, root),
    title: texts.meta[names.title],
    description: texts.meta[names.description],
    summary: texts.meta[names.short ?? names.description],
    address: website + addressOf(language, page),
    code: language,
    ide: `https://ide.clover-notebook.net/?lang=${language}`,
    releaseZip,
    home: home ? "" : "index.html",
    brandLink: home ? "#top" : "index.html",
    brandLabel: home ? texts.bar.toTop : texts.bar.toHome,
    storyCurrent: page === "story.html" ? ' aria-current="page"' : "",
  });
  return keepTogether(filled);
}

/** Every page of the website, by its path in dist/. */
export function renderPages() {
  const files = {};
  for (const language of Object.keys(languages))
    for (const page of Object.keys(pages))
      files[folderOf(language) + page] = render(language, page) + "\n";
  return files;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = new URL("dist/", folder);
  rmSync(dist, { recursive: true, force: true });
  cpSync(new URL("site/", folder), dist, { recursive: true });
  const files = renderPages();
  for (const [path, html] of Object.entries(files)) {
    const file = fileURLToPath(new URL(path, dist));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
  console.log(`Wrote ${Object.keys(files).length} pages into dist/`);
}
