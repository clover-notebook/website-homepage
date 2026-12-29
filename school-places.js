// Finds the country, the town and the website of a school in the open list of ROR,
// for update-schools.js. Where the list leaves a doubt, it says nothing: an empty
// field is better than a wrong one.
import { countryOf, plain } from "./site/schoolList.js";

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\d?\./, "");
  } catch {
    return undefined;
  }
};
const add = (map, key, place) => {
  if (!key) return;
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(place);
};

export function readPlaces(organizations) {
  const byDomain = new Map();
  const byName = new Map();
  for (const {
    status,
    types,
    names,
    links,
    domains,
    locations,
  } of organizations) {
    if (status !== "active") continue;
    const isSchool = types.includes("education");
    const web = links.find(({ type }) => type === "website")?.value;
    const { country_code: country, name: town } = locations[0].geonames_details;
    // With several towns, nobody knows which one is meant.
    const place = {
      isSchool,
      country,
      town: locations.length > 1 ? "" : town,
      web,
    };
    // An abbreviation can be the one of many schools.
    place.names = names
      .filter((name) => !name.types.includes("acronym"))
      .map((name) => plain(name.value));
    for (const domain of new Set([...domains, hostOf(web)]))
      add(byDomain, domain, place);
    if (isSchool)
      for (const name of new Set(place.names)) add(byName, name, place);
  }
  return { byDomain, byName };
}

const only = (places) => (places.length === 1 ? places[0] : undefined);

/** The place of the school with this email address, or nothing. */
export function findPlace({ byDomain, byName }, domain, names) {
  const typed = names.map(plain);
  const isNamed = (place) => typed.some((name) => place.names.includes(name));
  // Some schools are there as a hospital or a laboratory.
  const same = [...(byDomain.get(domain) ?? [])];
  if (same.length)
    return (
      only(same.filter(({ isSchool }) => isSchool)) ??
      only(same.filter(isNamed)) ??
      only(same)
    );
  // student.example.edu belongs to example.edu, but a faculty can be elsewhere.
  const parts = domain.split(".");
  const parents = parts
    .slice(1)
    .flatMap((_, i) => [...(byDomain.get(parts.slice(i + 1).join(".")) ?? [])]);
  const parent = only(parents.filter(isNamed));
  if (parent) return parent;
  const country = countryOf(domain);
  if (!country) return undefined;
  return only(
    [...new Set(typed.flatMap((name) => [...(byName.get(name) ?? [])]))].filter(
      (place) => place.country === country,
    ),
  );
}
