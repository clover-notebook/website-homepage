// Writes site/schools.txt: the names of schools and what their email addresses end
// with, from JetBrains' open list. It has universities and other schools with higher
// education, so a school that is missing can be as real. Change the commit for a
// newer list, and run `node update-schools.js`.
import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";

const commit = "c33b028649f984ef0ad16729bf243ab360843502";
const folder = mkdtempSync(join(tmpdir(), "schools-"));
const archive = join(folder, "swot.tar.gz");
execFileSync("curl", [
  "-fsSL",
  "-o",
  archive,
  `https://codeload.github.com/JetBrains/swot/tar.gz/${commit}`,
]);
execFileSync("tar", ["xzf", archive, "-C", folder]);
const root = join(folder, `swot-${commit}`);
const domains = join(root, "lib", "domains");
const read = (...path) => readFileSync(join(...path), "utf8");

// Addresses that anyone can get. They say nothing about a person.
const refused = new Set(
  ["abused.txt", "stoplist.txt"].flatMap((name) =>
    read(domains, name).split(/\s+/).filter(Boolean),
  ),
);
// lib/domains/uk/ac/leeds.txt has the names of leeds.ac.uk.
const schools = readdirSync(domains, { recursive: true, withFileTypes: true })
  .filter(
    (file) =>
      file.isFile() &&
      file.name.endsWith(".txt") &&
      file.parentPath !== domains,
  )
  .map((file) => {
    const path = relative(domains, join(file.parentPath, file.name));
    const domain = path.slice(0, -4).split(sep).reverse().join(".");
    const names = read(file.parentPath, file.name)
      .split("\n")
      .map((name) => name.replace(/\s+/g, " ").trim())
      .filter((name) => name && !/https?:/.test(name));
    return [domain, ...[...new Set(names)].slice(0, 2)];
  })
  .filter(([domain, name]) => name && !refused.has(domain))
  .sort(([a], [b]) => (a < b ? -1 : 1));
const license = read(root, "LICENSE.txt").trim().split("\n");

writeFileSync(
  new URL("site/schools.txt", import.meta.url),
  [
    `# From https://github.com/JetBrains/swot, commit ${commit}`,
    ...license.map((line) => `# ${line}`.trimEnd()),
    ...schools.map((school) => school.join("\t")),
    ...[...refused].sort().map((domain) => `!${domain}`),
  ].join("\n") + "\n",
);
rmSync(folder, { recursive: true });
console.log(`${schools.length} schools, ${refused.size} refused addresses`);
