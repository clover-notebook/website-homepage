// The planned skill tree of the academy, for its preview on /academy/. A chapter
// has a sign, a place on the map and the chapters that it builds on: `x` goes
// from 0 to 3, and `row` counts down from the top of the tree. The names are in
// the languages, under `tree.chapters`.

const levels = [
  {
    id: "beginner",
    chapters: [
      { id: "firstPrograms", sign: "main", x: 1.5, row: 0, needs: [] },
      {
        id: "decisions",
        sign: "for",
        x: 1.5,
        row: 1,
        needs: ["firstPrograms"],
      },
      { id: "functions", sign: "f()", x: 1.5, row: 2, needs: ["decisions"] },
      { id: "arrays", sign: "[ ]", x: 1.3, row: 3, needs: ["functions"] },
      { id: "text", sign: '"a"', x: 0.5, row: 4, needs: ["arrays"] },
    ],
  },
  {
    id: "intermediate",
    chapters: [
      { id: "pointers", sign: "*p", x: 1.7, row: 5, needs: ["arrays"] },
      { id: "bits", sign: "0101", x: 3, row: 5, needs: ["functions"] },
      {
        id: "structures",
        sign: "{ }",
        x: 0.45,
        row: 6,
        needs: ["text", "pointers"],
      },
      {
        id: "options",
        sign: "argv",
        x: 1.5,
        row: 6,
        needs: ["text", "pointers"],
      },
      { id: "memory", sign: "heap", x: 2.5, row: 6, needs: ["pointers"] },
      {
        id: "dataStructures",
        sign: "a->b",
        x: 1,
        row: 7,
        needs: ["memory", "structures"],
      },
      {
        id: "files",
        sign: ".csv",
        x: 2.1,
        row: 7,
        needs: ["options", "memory", "bits"],
      },
    ],
  },
  {
    id: "expert",
    chapters: [
      {
        id: "projects",
        sign: ".h",
        x: 1,
        row: 8,
        needs: ["dataStructures", "files"],
      },
      {
        id: "modernC",
        sign: "C23",
        x: 2,
        row: 8,
        needs: ["options", "dataStructures"],
      },
      { id: "fastC", sign: ">>>", x: 2, row: 9, needs: ["modernC"] },
      {
        id: "finalProject",
        sign: "C",
        x: 1,
        row: 10,
        needs: ["projects", "fastC"],
      },
    ],
  },
];

export const treeLevels = levels;
export const treeChapters = levels.flatMap(({ chapters }) => chapters);

const escape = (text) =>
  text.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt()};`);

const medal =
  '<svg viewBox="0 0 44 52" aria-hidden="true"><path d="M14 30 9 50l13-7 13 7-5-20" /><circle cx="22" cy="18" r="15" /><path d="m15 18 5 5 9-10" /></svg>';

/** The tree as lists, one for each level. site/magicTree.js draws the rest. */
export const treeMap = () =>
  levels
    .map(({ id, chapters }) => {
      const first = chapters[0].row;
      const rows = chapters.at(-1).row - first + 1;
      const items = chapters.map(
        ({ id, sign, x, row, needs }) =>
          `<li class="skill" data-id="${id}" data-needs="${needs.join(" ")}" style="--x: ${x}; --row: ${row - first}"><b aria-hidden="true" dir="ltr">${escape(sign)}</b><span>{{tree.chapters.${id}}}</span></li>`,
      );
      return `<section class="skill-level ${id}" style="--rows: ${rows}">
<h3>{{tree.${id}}}</h3>
<ol>
${items.join("\n")}
</ol>
</section>
<p class="skill-exam">${medal}<strong>{{tree.${id}}}</strong> <span>{{tree.certificate}}</span></p>`;
    })
    .join("\n");
