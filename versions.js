import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";

// Browsers keep every file for ten minutes. After an update, they could join a
// new page with scripts or styles from before, which don't know what is new on
// it. So the pages, and the scripts among themselves, name these files with the
// version of all of them, and a new version is always downloaded.

/** The scripts and styles of a folder, by their path in it. */
export const versionedFiles = (folder) =>
  readdirSync(folder, { recursive: true })
    .map((path) => path.replaceAll("\\", "/"))
    .filter((path) => /\.(js|css)$/.test(path))
    .sort();

/** A short name for the contents of all scripts and styles of a folder. */
export function versionOf(folder) {
  const hash = createHash("sha256");
  for (const path of versionedFiles(folder))
    hash.update(path).update(readFileSync(new URL(path, folder)));
  return hash.digest("hex").slice(0, 10);
}

/** Adds the version to the scripts and styles that a page loads. */
export const versionPage = (html, version) =>
  html.replace(
    /(<script type="module" src="|<link rel="stylesheet" href=")([^"]+)(?=")/g,
    `$1$2?v=${version}`,
  );

/** Adds the version to the other scripts that a script loads. */
export const versionScript = (code, version) =>
  code.replace(
    /(\bfrom\s*|\bimport\s*\(?\s*)"(\.[^"]+\.js)"/g,
    `$1"$2?v=${version}"`,
  );

/** A page as it was before `versionPage`. */
export const withoutVersion = (html) =>
  html.replace(/(\.(?:js|css))\?v=[\da-f]+(?=")/g, "$1");
