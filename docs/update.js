import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { sources } from "./pages.js";

// Copies the documentation of the libraries from their own repositories into
// docs/copy/, and records the commits. A branch can be named to try a page
// before it is merged:
//
//   node docs/update.js
//   node docs/update.js clover-libraries=some-branch

const branches = Object.fromEntries(
  process.argv.slice(2).map((choice) => choice.split("=")),
);
const copy = fileURLToPath(new URL("copy/", import.meta.url));
const download = mkdtempSync(join(tmpdir(), "clover-docs-"));
const commits = {};

for (const [repository, paths] of Object.entries(sources)) {
  const clone = join(download, repository);
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  git(
    ...["clone", "--quiet", "--depth", "1"],
    ...["--branch", branches[repository] ?? "main"],
    `https://github.com/clover-notebook/${repository}`,
    clone,
  );
  commits[repository] = git("-C", clone, "rev-parse", "HEAD").trim();
  const target = join(copy, repository);
  rmSync(target, { recursive: true, force: true });
  for (const path of paths) {
    if (!existsSync(join(clone, path)))
      throw new Error(`${repository} has no ${path}`);
    mkdirSync(join(target, path, ".."), { recursive: true });
    cpSync(join(clone, path), join(target, path), { recursive: true });
  }
}
writeFileSync(
  join(copy, "commits.json"),
  JSON.stringify(commits, null, 2) + "\n",
);
rmSync(download, { recursive: true, force: true });

// The IDE runs these programs without asking whether to trust them. Older ones
// stay in the list, so that links people have shared keep working.
const list = new URL("examples.json", import.meta.url);
const { programHashes } = await import("./render.js");
const known = existsSync(list) ? JSON.parse(readFileSync(list)).sha256 : [];
const sha256 = [...new Set([...known, ...programHashes()])].sort();
writeFileSync(list, JSON.stringify({ version: 1, sha256 }, null, 2) + "\n");
console.log(commits);
