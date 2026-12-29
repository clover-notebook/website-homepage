// Finds a school in the open list (schools.txt), and says what an email address
// tells about it. The list only helps: a school that isn't in it is as welcome.

export const plain = (text) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

// Anyone can have an address at these.
const personal = new Set(
  "gmail.com googlemail.com outlook.com outlook.fr hotmail.com hotmail.fr live.com live.fr msn.com yahoo.com yahoo.fr icloud.com me.com mac.com proton.me protonmail.com pm.me gmx.com gmx.de gmx.net web.de orange.fr wanadoo.fr free.fr sfr.fr laposte.net neuf.fr bbox.fr aol.com mail.com mail.ru yandex.ru qq.com 163.com 126.com zoho.com libero.it".split(
    " ",
  ),
);
// Endings of a country that are used everywhere.
const everywhere = new Set("ac ai cc co eu fm io me tv ws".split(" "));

/** The country of a web address as two letters, or nothing. */
export function countryOf(domain) {
  const end = domain.split(".").at(-1);
  if (end === "edu") return "US";
  if (end === "uk") return "GB";
  return end.length === 2 && !everywhere.has(end)
    ? end.toUpperCase()
    : undefined;
}

export function readSchools(text) {
  const schools = [];
  const byDomain = new Map();
  // Addresses that look like those of a school, but that anyone can get.
  const refused = new Set();
  for (const line of text.split("\n")) {
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("!")) {
      refused.add(line.slice(1));
      continue;
    }
    const [domain, country, town, web, ...names] = line.split("\t");
    const school = {
      domain,
      // Without a place, only the end of the address tells the country.
      country: country || countryOf(domain),
      town,
      web,
      name: names[0],
      names: names.map(plain),
    };
    schools.push(school);
    byDomain.set(domain, school);
  }
  return { schools, byDomain, refused };
}

/** Up to `count` schools whose name has every typed word, the best first. */
export function findSchools({ schools }, typed, country, count = 6) {
  const whole = plain(typed);
  if (whole.length < 2) return [];
  const words = whole.split(" ");
  const score = (name) => {
    if (!words.every((word) => name.includes(word))) return 0;
    let points = 1;
    if (words.every((word) => ` ${name}`.includes(` ${word}`))) points += 2;
    if (name.startsWith(whole)) points += 4;
    if (name === whole) points += 8;
    return points;
  };
  const found = [];
  for (const school of schools) {
    const points = Math.max(...school.names.map(score));
    if (!points) continue;
    const near = country && school.country === country ? 3 : 0;
    const known = school.town ? 0.5 : 0;
    found.push([points + near + known - school.name.length / 200, school]);
  }
  found.sort((a, b) => b[0] - a[0]);
  const best = [];
  for (const [, school] of found) {
    if (best.length === count) break;
    // A school can be there with several addresses, and a name can be the one of
    // several schools. Only different towns are sure to be different schools.
    const isShown = best.some(
      ({ name, town }) =>
        plain(name) === plain(school.name) &&
        (!school.town || town === school.town),
    );
    if (!isShown) best.push(school);
  }
  return best;
}

/**
 * What the list knows. `mail` says whose address it is: of the "same" school, of
 * an "other" one, which is `owner`, a "personal" one, or "unknown".
 */
export function checkSchool({ schools, byDomain, refused }, name, email) {
  const typed = plain(name);
  const isFound = schools.some((school) => school.names.includes(typed));
  const parts = email.trim().toLowerCase().split("@").at(-1).split(".");
  // student.example.edu also belongs to example.edu.
  const ends = parts.map((_, i) => parts.slice(i).join("."));
  if (personal.has(ends[0])) return { isFound, mail: "personal" };
  const owner = ends.map((end) => byDomain.get(end)).find(Boolean);
  if (!owner || ends.some((end) => refused.has(end)))
    return { isFound, mail: "unknown" };
  const isSame = schools.some(
    (school) => school.names.includes(typed) && ends.includes(school.domain),
  );
  return { isFound, mail: isSame ? "same" : "other", owner: owner.name };
}
