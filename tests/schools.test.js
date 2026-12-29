import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { renderPages } from "../build.js";
import { ourAddress } from "../site/address.js";
import {
  checkSchool,
  countryOf,
  findSchools,
  readSchools,
} from "../site/schoolList.js";

const root = new URL("../", import.meta.url);
const list = readSchools(
  readFileSync(new URL("site/schools.txt", root), "utf8"),
);
const small = readSchools(
  [
    "# A comment",
    "leeds.ac.uk\tUniversity of Leeds",
    "univ-exemple.fr\tUniversité d’Exemple\tExample University",
    "example.edu\tExample University",
    "!alumni.example.edu",
  ].join("\n"),
);

test("our email address is in no page and no file of the website", () => {
  assert.match(ourAddress(), /^contact.clover-notebook\.net$/);
  const pages = Object.entries(renderPages());
  const files = readdirSync(root, { recursive: true, withFileTypes: true })
    .filter(
      (file) =>
        file.isFile() &&
        /\.(html|js|css|md|json|txt|yml)$/.test(file.name) &&
        !/node_modules|[\\/]dist|[\\/]\.git([\\/]|$)/.test(file.parentPath),
    )
    .map((file) => [
      file.name,
      readFileSync(`${file.parentPath}/${file.name}`, "utf8"),
    ]);
  assert.ok(files.length > 50);
  for (const [name, text] of [...pages, ...files])
    assert.ok(!text.includes(ourAddress()), name);
});

test("the list of schools is complete and keeps its license", () => {
  assert.ok(list.schools.length > 20000);
  assert.ok(list.refused.size > 1000);
  assert.match(
    readFileSync(new URL("site/schools.txt", root), "utf8"),
    /^# The MIT License/m,
  );
});

test("a school is found by any words of its name, without accents", () => {
  const names = (...search) =>
    findSchools(small, ...search).map(({ name }) => name);
  assert.deepEqual(names("universite exemple"), ["Université d’Exemple"]);
  assert.deepEqual(names("leeds uni"), ["University of Leeds"]);
  assert.deepEqual(names("l"), []);
  assert.deepEqual(names("nowhere"), []);
  // The whole name first, then the country that was chosen.
  assert.equal(names("example university")[0], "Example University");
  assert.equal(names("university", "GB")[0], "University of Leeds");
  assert.equal(findSchools(list, "university").length, 6);
});

test("an email address shows which school it belongs to", () => {
  const check = (name, email) => checkSchool(small, name, email);
  assert.deepEqual(check("University of Leeds", "ada@LEEDS.ac.uk"), {
    isFound: true,
    mail: "same",
    owner: "University of Leeds",
  });
  assert.equal(
    check("université d'exemple", "a@etu.univ-exemple.fr").mail,
    "same",
  );
  assert.equal(check("University of Leeds", "a@example.edu").mail, "other");
  assert.equal(check("University of Leeds", "a@gmail.com").mail, "personal");
  assert.deepEqual(check("My school", "a@my-school.org"), {
    isFound: false,
    mail: "unknown",
  });
  // Anyone who once studied there can have this one.
  assert.equal(
    check("Example University", "a@alumni.example.edu").mail,
    "unknown",
  );
});

test("a web address names its country only when it's certain", () => {
  assert.equal(countryOf("leeds.ac.uk"), "GB");
  assert.equal(countryOf("example.edu"), "US");
  assert.equal(countryOf("univ-exemple.fr"), "FR");
  assert.equal(countryOf("school.io"), undefined);
  assert.equal(countryOf("school.org"), undefined);
});
