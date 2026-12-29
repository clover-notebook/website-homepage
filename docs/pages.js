// The documentation pages, in the order they are listed. Each is written as
// Markdown in the repository of its library, and `docs/update.js` copies it.
const own = (name) => ({
  name,
  repository: "clover-libraries",
  path: `${name}/README.md`,
  images: `${name}/images`,
});
const inBrowser = (name) => ({
  name,
  repository: "web-ide-libraries",
  path: `docs/clover/${name}.md`,
  images: "docs/images",
});

export const ownLibraries = [
  own("plot"),
  own("stats"),
  own("picture"),
  own("sound"),
  own("soundfont"),
  own("microui_raylib"),
];
// Small versions of well-known libraries. They exist only in the IDE.
export const browserLibraries = [inBrowser("raylib"), inBrowser("sdl")];
export const libraries = [...ownLibraries, ...browserLibraries];

// The list of the other libraries, which their own authors document.
export const overview = {
  repository: "web-ide-libraries",
  path: "docs/README.md",
};

/** What to copy from each repository. */
export const sources = {
  "clover-libraries": ownLibraries.flatMap(({ path, images }) =>
    // A library without a result to show has no pictures.
    [path, images],
  ),
  "web-ide-libraries": [
    overview.path,
    ...browserLibraries.map(({ path }) => path),
    "docs/images",
  ],
};
