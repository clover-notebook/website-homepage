import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, posix } from "node:path";
import { Marked } from "marked";
import { escape, highlight } from "./highlight.js";
import { libraries, overview } from "./pages.js";
import { webpSize } from "./webp.js";

// Turns the Markdown of the libraries into the documentation pages. What each
// part must look like is in the README of this repository.

const copy = new URL("copy/", import.meta.url);
const read = ({ repository, path }) =>
  readFileSync(new URL(`${repository}/${path}`, copy), "utf8");
const marked = new Marked();
const plain = (html) => html.replace(/<[^>]*>/g, "");
// The same names as on GitHub, so that links work in both places.
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_ -]/gu, "")
    .replaceAll(" ", "-");

/** Every picture, by its address below docs/. */
export const pictures = {};
for (const { name, repository, images } of libraries) {
  const folder = new URL(`${repository}/${images}/`, copy);
  if (!existsSync(folder)) continue;
  for (const file of readdirSync(folder))
    if (file.endsWith(".webp"))
      pictures[`images/${name}/${file}`] = new URL(file, folder);
}

/** Where a link in a Markdown file leads on this website, or else on GitHub. */
function resolve(link, { repository, path }) {
  if (link.startsWith("#")) return link;
  const github = /^https:\/\/github\.com\/clover-notebook\//;
  let target = link;
  if (!/^\w+:/.test(link))
    target = `https://github.com/clover-notebook/${repository}/blob/main/${posix.join(posix.dirname(path), link)}`;
  if (!github.test(target)) return target;
  const [address, hash] = target.replace(github, "").split("#");
  const [, folder, file] =
    /^([\w.-]+)\/(?:blob|tree)\/main\/(.*?)\/?$/.exec(address) ?? [];
  const page = libraries.find(
    (library) =>
      library.repository === folder &&
      (library.path === file || library.path === `${file}/README.md`),
  );
  return page ? `${page.name}.html${hash ? `#${hash}` : ""}` : target;
}

/** The function that a row of a table is about, if it is about one. */
function functionIn(row) {
  const [cell, what] = row;
  const first = cell.tokens.length === 1 ? cell.tokens[0] : undefined;
  if (first?.type === "link" && first.tokens[0]?.type === "codespan") {
    const own = first.href.startsWith("#");
    const name = first.tokens[0].text;
    return { name, id: own ? first.href.slice(1) : name, own, what };
  }
  const name = first?.type === "codespan" && /(\w+)\(/.exec(first.text)?.[1];
  return name ? { name, id: name, own: false, what } : undefined;
}

/** The parts of a page that do not depend on the language of the website. */
function parse(library) {
  const tokens = marked.lexer(read(library));
  const at = tokens.findIndex((token) => token.type === "heading");
  const heading = tokens[at];
  const lead = tokens.slice(at).find((token) => token.type === "paragraph");
  if (heading?.depth !== 1 || !lead)
    throw new Error(`${library.path} needs a title and an introduction`);
  // "plot.h: charts" names the header and says what it is for.
  const [header, purpose = ""] = heading.text.split(/:\s+/);
  const functions = tokens
    .filter((token) => token.type === "table")
    .flatMap((table) => table.rows.map(functionIn).filter(Boolean));
  return {
    ...library,
    header,
    purpose: purpose.charAt(0).toUpperCase() + purpose.slice(1),
    lead,
    functions,
    tokens: tokens.filter((token) => token !== heading),
  };
}
export const documents = libraries.map(parse);

/** The picture of a page for the overview: its first one. */
const firstPicture = (document) =>
  document.tokens.find(
    (token) => token.type === "html" && token.text.includes("<img"),
  );

const isProgram = (code) => /\bmain\s*\(/.test(code);

/** A link that opens a program in the IDE as a new file. */
export const tryLink = (language, name, code) =>
  `https://ide.clover-notebook.net/?lang=${language}#name=${name}&code=${Buffer.from(code + "\n").toString("base64url")}`;

/**
 * Renders Markdown for one page. `folder` leads to the documentation, `texts`
 * are those of the website, and `language` is its language. `onProgram` gets
 * the name and the code of each program.
 */
function createRenderer(source, options) {
  const { language, texts, imageFolder, onProgram } = options;
  // The names of the examples, after the function they belong to.
  let section = source.name;
  const used = new Set();
  function fileName(extension) {
    const base =
      section === "example" ? `${source.name}_example` : section || source.name;
    const stem = base.replaceAll("-", "_");
    let name = stem;
    for (let i = 2; used.has(name); i++) name = `${stem}_${i}`;
    used.add(name);
    return `${name}.${extension}`;
  }

  function image(tag, theme = "") {
    const read = (name) => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];
    const address = read("src") ?? read("srcset");
    const file = `images/${source.name}/${basename(address)}`;
    if (!pictures[file]) throw new Error(`${source.path} misses ${address}`);
    const [width, height] = webpSize(readFileSync(pictures[file]));
    const shown = Number(read("width")) || width;
    return `<img${theme && ` class="${theme}"`} src="${imageFolder}${file}" width="${shown}" height="${Math.round((height * shown) / width)}" loading="lazy" alt="${read("alt") ?? ""}" />`;
  }
  // The website has its own switch between light and dark, so it needs both.
  function html(text) {
    return text
      .replace(/<picture>[^]*?<\/picture>/g, (picture) => {
        const dark = /<source[^>]*dark[^>]*>/.exec(picture)[0];
        const light = /<img[^>]*>/.exec(picture)[0];
        const file = /srcset="([^"]*)"/.exec(dark)[1];
        const both =
          image(light, "on-light") +
          image(light.replace(/src="[^"]*"/, `src="${file}"`), "on-dark");
        return `<div class="result">${both}</div>`;
      })
      .replace(/<img(?![^>]*loading=)[^>]*>/g, (tag) => image(tag));
  }

  const renderer = {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      const id = slug(plain(text));
      if (depth === 2) section = id;
      return `<h${depth} id="${id}">${text} <a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a></h${depth}>\n`;
    },
    code({ text, lang = "" }) {
      const kind = lang.split(" ")[0];
      const colored = ["c", "cpp", "c++"].includes(kind);
      const pre = `<pre tabindex="0"><code>${colored ? highlight(text) : escape(text)}</code></pre>`;
      if (!colored || !isProgram(text))
        return `<div class="listing">${pre}</div>\n`;
      const name = fileName(kind === "c" ? "c" : "cpp");
      onProgram?.(name, text);
      const link = escape(tryLink(language, name, text));
      return `<div class="listing program"><div class="listing-bar"><span dir="ltr">${name}</span><a class="button try" href="${link}" target="clover-ide" title="${texts.tryTitle}">${texts.try}</a></div>${pre}</div>\n`;
    },
    table({ header, rows }) {
      const cells = (row, tag) =>
        row
          .map(
            (cell) =>
              `<${tag}>${this.parser.parseInline(cell.tokens)}</${tag}>`,
          )
          .join("");
      const body = rows.map((row) => {
        const about = functionIn(row);
        const id = about && !about.own ? ` id="${about.id}"` : "";
        return `<tr${id}>${cells(row, "td")}</tr>`;
      });
      return `<div class="table"><table><thead><tr>${cells(header, "th")}</tr></thead><tbody>${body.join("\n")}</tbody></table></div>\n`;
    },
    link({ href, tokens }) {
      return `<a href="${escape(resolve(href, source))}">${this.parser.parseInline(tokens)}</a>`;
    },
    image({ href, text }) {
      return image(`<img src="${href}" alt="${escape(text)}">`);
    },
    html: ({ text }) => html(text),
  };
  const parser = new Marked({ renderer });
  // Double braces stand for a text of the website, but are also valid C.
  const protect = (html) => html.replaceAll("{{", "{&#123;");
  return {
    blocks: (tokens) => protect(parser.parser(tokens)),
    inline: (tokens) =>
      protect(parser.Parser.parseInline(tokens, parser.defaults)),
  };
}

const sourceLink = ({ repository, path }) =>
  `https://github.com/clover-notebook/${repository}/blob/main/${path}`;

/** The list of libraries beside a page, with the functions of that page. */
function sidebar(current) {
  const entries = documents.map((document) => {
    const { name, header, functions } = document;
    if (document !== current)
      return `<li><a href="${name}.html">${header}</a></li>`;
    const inside = functions
      .map(({ name, id }) => `<li><a href="#${id}">${name}</a></li>`)
      .join("");
    return `<li><a href="${name}.html" aria-current="page">${header}</a><ul>${inside}</ul></li>`;
  });
  return `<ul>${entries.join("\n")}</ul>`;
}

/** What `pages/docs-library.html` needs. */
export function libraryPage(name, options) {
  const document = documents.find((one) => one.name === name);
  const render = createRenderer(document, options);
  return {
    header: document.header,
    purpose: document.purpose,
    sidebar: sidebar(document),
    content: render.blocks(document.tokens),
    source: sourceLink(document),
  };
}

/**
 * What the IDE compares a linked program with, to know that it is one of ours:
 * the name and the code exactly as in the link.
 */
export const hashOf = (name, code) =>
  createHash("sha256").update(`${name}\0${code}`).digest("hex");

/** The hashes of all programs that have a Try it button. */
export function programHashes() {
  const hashes = [];
  for (const document of documents)
    createRenderer(document, {
      texts: {},
      imageFolder: "",
      onProgram: (name, code) => hashes.push(hashOf(name, `${code}\n`)),
    }).blocks(document.tokens);
  return hashes;
}

/** The introduction of a library as plain text, for search engines. */
export const summaryOf = (name) =>
  escape(
    documents
      .find((one) => one.name === name)
      .lead.text.replace(/\[([^\]]*)\]\([^)]*\)|[*`]/g, "$1"),
  );

/** What `pages/docs.html` needs: every function, and the other libraries. */
export function overviewPage(options) {
  const card = (document) => {
    const { name, header, purpose, lead, functions } = document;
    const render = createRenderer(document, options);
    const picture = firstPicture(document);
    const rows = functions.map(
      ({ name: title, id, what }) =>
        `<li data-function><a href="${name}.html#${id}"><code>${title}</code></a> <span>${render.inline(what.tokens)}</span></li>`,
    );
    return `<article data-library>
      <div>
        <h3><a href="${name}.html">${header}</a></h3>
        <p>${purpose}</p>
        ${picture ? `<a class="preview" href="${name}.html" tabindex="-1" aria-hidden="true">${render.blocks([picture])}</a>` : ""}
      </div>
      <ul class="functions">${rows.join("\n")}</ul>
    </article>`;
  };
  const cards = (repository) =>
    documents
      .filter((document) => document.repository === repository)
      .map(card)
      .join("\n");
  const render = createRenderer({ ...overview, name: "overview" }, options);
  const tokens = marked.lexer(read(overview));
  /** The blocks below a heading, up to the next one. */
  const below = (title) => {
    const start = tokens.findIndex(
      (token) => token.type === "heading" && token.text === title,
    );
    if (start < 0) throw new Error(`${overview.path} has no "${title}"`);
    const rest = tokens.slice(start + 1);
    const end = rest.findIndex((token) => token.type === "heading");
    return render.blocks(end < 0 ? rest : rest.slice(0, end));
  };
  return {
    own: cards("clover-libraries"),
    browser: cards("web-ide-libraries"),
    others: below("Third-party libraries"),
    standard: below("Standard C"),
  };
}
