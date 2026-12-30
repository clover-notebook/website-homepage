import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { libraries } from "./docs/pages.js";
import {
  libraryPage,
  overviewPage,
  pictures,
  summaryOf,
} from "./docs/render.js";
import { languages } from "./languages/index.js";
import desktopNews from "./site/desktopNews.js";
import { amountsFor, formatPrice, prices } from "./site/prices.js";
import {
  versionOf,
  versionPage,
  versionScript,
  versionedFiles,
} from "./versions.js";

// Writes the website into dist/: the files of site/, and every page of pages/
// in every language. English is at the root, and the others have a folder each,
// so that search engines find them and a page never shows in English first.

export const website = "https://clover-notebook.net/";
// Shows IndexNow that announce.js speaks for this website, which publishes it
// as a file. It is public by design, not a secret.
export const indexNowKey = "b8726edb29615621cbdfbe4f15d03c10";
const releaseZip =
  "https://github.com/clover-notebook/website-ide/releases/download/v0.3.0/clover-0.3.0-website.zip";
// The newest desktop app. Every installer starts with `desktopFile`.
const desktopVersion = "0.1.0";
const desktopRepository = "https://github.com/clover-notebook/desktop-ide";
const desktopRelease = `${desktopRepository}/releases/tag/v${desktopVersion}`;
const desktopFile = `${desktopRepository}/releases/download/v${desktopVersion}/clover-notebook-${desktopVersion}`;
// The newest extensions for other editors. All of them have the same version.
const extensionsVersion = "0.1.0";
const extensionsReleases =
  "https://github.com/clover-notebook/website-ide/releases";
const extensionsRelease = `${extensionsReleases}/tag/extensions-v${extensionsVersion}`;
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
  "desktop.html": {
    texts: { title: "desktop", description: "desktopDescription" },
    script: "news.js",
  },
  "web-ide.html": {
    texts: { title: "web", description: "webDescription" },
    script: "news.js",
  },
  "story.html": {
    texts: { title: "story", description: "storyDescription" },
    script: "page.js",
  },
  "contact.html": {
    texts: { title: "contact", description: "contactDescription" },
    script: "contact.js",
  },
  "support.html": {
    texts: { title: "support", description: "supportDescription" },
    script: "costs.js",
  },
  "docs/index.html": {
    file: "docs.html",
    texts: { title: "docs", description: "docsDescription" },
    script: "docs.js",
    documentation: overviewPage,
  },
};
for (const { name } of libraries)
  pages[`docs/${name}.html`] = {
    file: "docs-library.html",
    script: "docs.js",
    documentation: (options) => libraryPage(name, options),
    description: summaryOf(name),
  };

// The page of each extension for another editor. `light` says that there is a
// second picture for the light theme. `files` are the downloads, by what their
// button adds to the word "Download".
const extensions = {
  vscode: {
    name: "Visual Studio Code",
    icon: "extension-vscode.svg",
    light: true,
    points: ["typing", "files", "charts"],
    files: {
      ".vsix, 34 MB": `clover-notebook-vscode-${extensionsVersion}.vsix`,
    },
  },
  clion: {
    name: "CLion",
    icon: "extension-clion.svg",
    points: ["stays", "files", "charts"],
    files: { ".zip, 0.3 MB": `clover-notebook-clion-${extensionsVersion}.zip` },
  },
  codeblocks: {
    name: "Code::Blocks",
    icon: "extension-codeblocks.webp",
    points: ["stays", "files", "charts"],
    files: {
      "Windows, 1 MB": `notebooks-${extensionsVersion}-codeblocks-25.03-windows.cbplugin`,
      "Linux, 0.6 MB": `notebooks-${extensionsVersion}-codeblocks-25.03-linux.cbplugin`,
    },
  },
};
for (const extension of Object.keys(extensions))
  pages[`extensions/${extension}.html`] = {
    file: "extension.html",
    title: "{{editors.for}}",
    description: `{{editors.${extension}}}`,
    script: "page.js",
    extension,
  };

const folderOf = (language) => (language === "en" ? "" : `${language}/`);
const addressOf = (language, page) =>
  folderOf(language) + page.replace(/(^|\/)index\.html$/, "$1");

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

/** Tells Google which name to show for the website. It reads only the home page. */
function siteName(language, page) {
  if (language !== "en" || page !== "index.html") return "";
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Clover Notebook",
    url: website,
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

/**
 * The script that sends a visitor on: from an English page to their language,
 * see the file, or else from an old address to its new one, with `otherwise`.
 */
function redirect(language, page, root, otherwise = "") {
  if (language !== "en")
    return otherwise && `<script>\n${otherwise}\n</script>`;
  const others = Object.keys(languages).filter((name) => name !== "en");
  return `<script>\n${fill(read("redirect.js"), {
    others: JSON.stringify(others),
    root: JSON.stringify(root),
    page: JSON.stringify(addressOf("en", page)),
    otherwise,
  })}\n</script>`;
}

// Where the icons come from. Their licenses and rules ask for these words, so
// they are the same in every language. guide/updates.md says what each maker allows.
const iconCredits = [
  'Copyright © 2026 JetBrains s.r.o. CLion and the CLion logo are trademarks of <a href="https://www.jetbrains.com/">JetBrains s.r.o.</a>',
  'Extensions symbol, recolored, from <a href="https://github.com/microsoft/vscode-codicons">Codicons</a> by Microsoft, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.',
  'Code::Blocks icon from <a href="https://www.codeblocks.org/">Code::Blocks</a>, <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL v3</a>.',
].join(" ");

/** The icons that lead to the pages of the extensions, except `current`. */
const extensionLinks = (base, root, current) =>
  Object.entries(extensions)
    .filter(([id]) => id !== current)
    .map(
      ([id, { name, icon }]) =>
        `<li><a href="${base}extensions/${id}.html"><img draggable="false" src="${root}icons/${icon}" width="96" height="96" loading="lazy" alt="" />${name}</a></li>`,
    )
    .join("\n");

/** What the page of an extension shows. */
function extensionTexts(id, base, root) {
  const { name, icon, light, points, files } = extensions[id];
  const picture = `editor-${id}`;
  return {
    name,
    picture,
    icon,
    text: `{{editors.${id}}}`,
    image: `{{editors.${id}Image}}`,
    needs: `{{editors.${id}Needs}}`,
    install: `{{editors.${id}Install}}`,
    version: `v${extensionsVersion}`,
    downloads: Object.entries(files)
      .map(
        ([label, file]) =>
          `<a class="button" href="${extensionsReleases}/download/extensions-v${extensionsVersion}/${file}">{{hero.download}} <small dir="ltr">${label}</small></a>`,
      )
      .join("\n"),
    shot: light ? `data-shot="${picture}"` : "",
    points: points
      .map(
        (point) =>
          `<div><h2>{{editors.${point}}}</h2><p>{{editors.${point}Text}}</p></div>`,
      )
      .join("\n"),
    others: extensionLinks(base, root, id),
  };
}

/** Parts that have a page of their own now. Old links still lead to them. */
const movedParts = {
  "index.html": {
    "#sponsor": "support.html#sponsor",
    "#about": "story.html#about",
    "#private": "web-ide.html#private",
    "#libraries": "web-ide.html#libraries",
    "#custom": "web-ide.html#custom",
  },
  "story.html": {
    "#sponsor": "support.html#sponsor",
    "#contact": "contact.html",
  },
};
const leadOn = (page) =>
  Object.entries(movedParts[page] ?? {})
    .map(
      ([part, target]) =>
        `if (location.hash === "${part}") location.replace("${target}");`,
    )
    .join("\n");

/**
 * get.html had both editions, and links from the apps, GitHub and elsewhere
 * still name it. It leads to the page of the edition that a link was about.
 */
const leadToEdition = `{
  const { hash } = location;
  const news = hash.replace(/^#news-/, "");
  const desktop = ${JSON.stringify(desktopNews.map(({ id }) => id))};
  if (hash === "#desktop" || hash === "#desktop-news" || desktop.includes(news))
    location.replace("desktop.html" + (hash === "#desktop" ? "" : hash));
  else if (hash.startsWith("#website") || news !== hash)
    location.replace("web-ide.html" + (hash === "#website" ? "" : hash));
  else location.replace("./#get");
}`;

/** The page of the planned academy is gone. The form for schools was on it. */
const leadToSchools = `location.replace(
  location.hash === "#schools" ? "../contact.html#schools" : "../",
);`;

const oldPages = {
  "get.html": { file: "get.html", lead: leadToEdition },
  "academy/index.html": { file: "academy.html", lead: leadToSchools },
};

/** The button to a repository, with its stars. `site/stars.js` counts them. */
const gitHubButton = (name) =>
  read("github-button.html")
    .trim()
    .replaceAll("{{repository}}", `clover-notebook/${name}`);

function render(language, page) {
  const texts = languages[language];
  const {
    file = page,
    texts: names,
    script,
    documentation,
    extension,
  } = pages[page];
  // `base` leads to the pages in the same language, `root` to the shared files.
  const base = page.includes("/") ? "../" : "";
  const root = language === "en" ? base : `../${base}`;
  const home = page === "index.html";
  const doc = documentation?.({
    language,
    texts: texts.docs,
    imageFolder: `${root}docs/`,
  });
  const title = names
    ? texts.meta[names.title]
    : (pages[page].title ?? `${doc.header} · Clover Notebook`);
  const description = names
    ? texts.meta[names.description]
    : pages[page].description;
  const filled = fill(read("layout.html"), {
    ...texts,
    root,
    base,
    doc,
    editor: extension && extensionTexts(extension, base, root),
    extensionLinks: extensionLinks(base, root),
    iconCredits,
    main: read(file),
    scriptFile: script,
    scriptTexts: JSON.stringify({
      ...texts.script,
      editions: { desktop: texts.bar.desktop, website: texts.bar.web },
    }),
    redirect: redirect(language, page, root, leadOn(page)),
    alternates: alternates(page),
    siteName: siteName(language, page),
    price: Object.fromEntries(
      Object.entries(amountsFor(texts.locale)).map(([name, amount]) => [
        name,
        formatPrice(texts.locale, amount),
      ]),
    ),
    // How long the bar of each cost is, beside the longest one.
    part: Object.fromEntries(
      Object.entries(prices).map(([name, price]) => [
        name,
        `${Math.round((price / Math.max(...Object.values(prices))) * 100)}%`,
      ]),
    ),
    languageLinks: languageLinks(language, page, root),
    title,
    description,
    summary: names?.short ? texts.meta[names.short] : description,
    address: website + addressOf(language, page),
    code: language,
    ide: `https://ide.clover-notebook.net/?lang=${language}`,
    desktopGitHub: gitHubButton("desktop-ide"),
    websiteGitHub: gitHubButton("website-ide"),
    releaseZip,
    desktopRelease,
    desktopFile,
    extensionsRelease,
    home: home ? "" : `${base}index.html`,
    brandLink: home ? "#top" : `${base}index.html`,
    brandLabel: home ? texts.bar.toTop : texts.bar.toHome,
    desktopCurrent: page === "desktop.html" ? ' aria-current="page"' : "",
    webCurrent: page === "web-ide.html" ? ' aria-current="page"' : "",
    // On the page about the web IDE, the button opens the web IDE itself.
    startLink: page === "web-ide.html" ? "{{ide}}" : `${base}web-ide.html`,
    docsCurrent: documentation ? ' aria-current="page"' : "",
    supportCurrent: page === "support.html" ? ' aria-current="page"' : "",
    contactCurrent: page === "contact.html" ? ' aria-current="page"' : "",
    storyCurrent: page === "story.html" ? ' aria-current="page"' : "",
  });
  return keepTogether(filled);
}

/** The pictures of the documentation, by their path in dist/. */
export const documentationPictures = Object.fromEntries(
  Object.entries(pictures).map(([path, file]) => [`docs/${path}`, file]),
);

/** Every page of the website, by its path in dist/. */
export function renderPages() {
  const files = {};
  for (const language of Object.keys(languages))
    for (const page of Object.keys(pages))
      files[folderOf(language) + page] = render(language, page) + "\n";
  return files;
}

/** Old addresses, which only lead on. No menu or search engine lists them. */
export function renderOldPages() {
  const files = {};
  for (const [language, texts] of Object.entries(languages))
    for (const [page, { file, lead }] of Object.entries(oldPages)) {
      const base = page.includes("/") ? "../" : "";
      const root = language === "en" ? base : `../${base}`;
      files[folderOf(language) + page] =
        fill(read(file), {
          ...texts,
          redirect: redirect(language, page, root, lead),
        }) + "\n";
    }
  return files;
}

/** What search engines read first: every page, and where that list is. */
export function searchFiles() {
  const addresses = Object.keys(languages).flatMap((language) =>
    Object.keys(pages).map((page) => website + addressOf(language, page)),
  );
  return {
    [`${indexNowKey}.txt`]: indexNowKey,
    "robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${website}sitemap.xml\n`,
    "sitemap.xml": [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...addresses.map((address) => `  <url><loc>${address}</loc></url>`),
      "</urlset>\n",
    ].join("\n"),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = new URL("dist/", folder);
  rmSync(dist, { recursive: true, force: true });
  const site = new URL("site/", folder);
  cpSync(site, dist, { recursive: true });
  const version = versionOf(site);
  for (const path of versionedFiles(site))
    if (path.endsWith(".js"))
      writeFileSync(
        new URL(path, dist),
        versionScript(readFileSync(new URL(path, site), "utf8"), version),
      );
  for (const [path, file] of Object.entries(documentationPictures))
    cpSync(file, new URL(path, dist));
  // The IDE reads it to recognize the programs of the documentation.
  cpSync(new URL("docs/examples.json", folder), new URL("examples.json", dist));
  const files = renderPages();
  for (const [path, text] of Object.entries({
    ...files,
    ...renderOldPages(),
    ...searchFiles(),
  })) {
    const file = fileURLToPath(new URL(path, dist));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(
      file,
      path.endsWith(".html") ? versionPage(text, version) : text,
    );
  }
  console.log(`Wrote ${Object.keys(files).length} pages into dist/`);
}
