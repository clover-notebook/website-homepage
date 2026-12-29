// Writes site/schools.txt: the names of schools and what their email addresses end
// with, from JetBrains' open list, and their towns and websites from ROR, the open
// list of research organizations. Both have mostly universities, so a school that is
// missing can be as real. For newer lists, change the commits and the name of the
// file, and run `node update-schools.js`.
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
import { findPlace, readPlaces } from "./school-places.js";

const commit = "c33b028649f984ef0ad16729bf243ab360843502";
const rorCommit = "a63a96024ffd0f20fb3c8495ca88a36464b29979";
const rorFile = "v2.17-2026-12-14-ror-data";
const folder = mkdtempSync(join(tmpdir(), "schools-"));
const download = (name, url) => {
  const path = join(folder, name);
  execFileSync("curl", ["-fsSL", "-o", path, url]);
  return path;
};
const archive = download(
  "swot.tar.gz",
  `https://codeload.github.com/JetBrains/swot/tar.gz/${commit}`,
);
execFileSync("tar", ["xzf", archive, "-C", folder]);
const rorArchive = download(
  "ror.zip",
  `https://raw.githubusercontent.com/ror-community/ror-data/${rorCommit}/${rorFile}.zip`,
);
execFileSync("unzip", ["-q", rorArchive, `${rorFile}.json`, "-d", folder]);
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
const places = readPlaces(JSON.parse(read(folder, `${rorFile}.json`)));
let known = 0;
const lines = schools.map(([domain, ...names]) => {
  const place = findPlace(places, domain, names);
  if (place) known++;
  const { country = "", town = "", web = "" } = place ?? {};
  return [domain, country, town, web, ...names].join("\t");
});
const license = read(root, "LICENSE.txt").trim().split("\n");

writeFileSync(
  new URL("site/schools.txt", import.meta.url),
  [
    `# From https://github.com/JetBrains/swot, commit ${commit}`,
    ...license.map((line) => `# ${line}`.trimEnd()),
    "#",
    `# Countries, towns and websites from https://ror.org, ${rorFile} (CC0),`,
    "# whose towns come from https://www.geonames.org (CC BY 4.0)",
    "#",
    "# Email address, country, town, website, names",
    ...lines,
    ...[...refused].sort().map((domain) => `!${domain}`),
  ].join("\n") + "\n",
);
rmSync(folder, { recursive: true });
console.log(
  `${schools.length} schools, ${known} with a place, ${refused.size} refused addresses`,
);
