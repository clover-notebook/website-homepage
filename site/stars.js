// Shows how many stars a repository has on GitHub. The place stays hidden when
// GitHub doesn't answer, so that nobody reads a wrong number.

const format = new Intl.NumberFormat(document.documentElement.lang, {
  notation: "compact",
});

async function show(place) {
  const address = `https://api.github.com/repos/${place.dataset.stars}`;
  try {
    const response = await fetch(address);
    if (!response.ok) throw new Error(`${address}: ${response.status}`);
    const { stargazers_count: count } = await response.json();
    place.querySelector("span").textContent = format.format(count);
    place.hidden = false;
  } catch (error) {
    console.warn(error);
  }
}

for (const place of document.querySelectorAll("[data-stars]")) show(place);
