// Before the first paint, on English pages only: the address without a language
// opens in the language that the visitor chose, or else in the first one of
// their browser that the website has. The other addresses name their language,
// so they always show it. A link from this website never redirects, so that
// English can be chosen in browsers that block storage too. Two redirects at
// once would race, so one for an old address (`otherwise`) comes second.
{
  const others = {{others}};
  const inside = document.referrer.startsWith(location.origin + "/");
  let choice;
  try {
    choice = localStorage.getItem("clover-homepage-language");
  } catch {}
  const wanted = [choice, ...navigator.languages]
    .map((name) => name?.toLowerCase().split("-")[0])
    .find((name) => name === "en" || others.includes(name));
  if (!inside && wanted && wanted !== "en")
    location.replace(
      {{root}} + wanted + "/" + {{page}} + location.search + location.hash,
    );
  else {
    {{otherwise}}
  }
}
