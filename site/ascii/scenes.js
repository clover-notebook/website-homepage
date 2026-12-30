import { aurora } from "./scenes/aurora.js";
import { balloon } from "./scenes/balloon.js";
import { banner } from "./scenes/banner.js";
import { bird } from "./scenes/bird.js";
import { blackHole } from "./scenes/blackHole.js";
import { bonsai } from "./scenes/bonsai.js";
import { bubbles } from "./scenes/bubbles.js";
import { butterfly } from "./scenes/butterfly.js";
import { chip } from "./scenes/chip.js";
import { clover3d } from "./scenes/clover3d.js";
import { cloverField } from "./scenes/cloverField.js";
import { coffee } from "./scenes/coffee.js";
import { cradle } from "./scenes/cradle.js";
import { dandelion } from "./scenes/dandelion.js";
import { donut } from "./scenes/donut.js";
import { dragon } from "./scenes/dragon.js";
import { dragonfly } from "./scenes/dragonfly.js";
import { falling } from "./scenes/falling.js";
import { fern } from "./scenes/fern.js";
import { ferrisWheel } from "./scenes/ferrisWheel.js";
import { fireworks } from "./scenes/fireworks.js";
import { flower } from "./scenes/flower.js";
import { gears } from "./scenes/gears.js";
import { glassClover } from "./scenes/glassClover.js";
import { globe } from "./scenes/globe.js";
import { harp } from "./scenes/harp.js";
import { koi } from "./scenes/koi.js";
import { ladybug } from "./scenes/ladybug.js";
import { lanterns } from "./scenes/lanterns.js";
import { laptop } from "./scenes/laptop.js";
import { livingCode } from "./scenes/livingCode.js";
import { logo } from "./scenes/logo.js";
import { lotus } from "./scenes/lotus.js";
import { magnets } from "./scenes/magnets.js";
import { meadow } from "./scenes/meadow.js";
import { mushrooms } from "./scenes/mushrooms.js";
import { network } from "./scenes/network.js";
import { night } from "./scenes/night.js";
import { notebook } from "./scenes/notebook.js";
import { octopus } from "./scenes/octopus.js";
import { owl } from "./scenes/owl.js";
import { peacock } from "./scenes/peacock.js";
import { plasma } from "./scenes/plasma.js";
import { puzzleCube } from "./scenes/puzzleCube.js";
import { rain } from "./scenes/rain.js";
import { sandGarden } from "./scenes/sandGarden.js";
import { search } from "./scenes/search.js";
import { snowGlobe } from "./scenes/snowGlobe.js";
import { sorting } from "./scenes/sorting.js";
import { spiderWeb } from "./scenes/spiderWeb.js";
import { starlings } from "./scenes/starlings.js";
import { terminal } from "./scenes/terminal.js";
import { title } from "./scenes/title.js";
import { tree } from "./scenes/tree.js";
import { tunnel } from "./scenes/tunnel.js";
import { vines } from "./scenes/vines.js";
import { waves } from "./scenes/waves.js";
import { willow } from "./scenes/willow.js";

// A scene has how many seconds it stays, the moment that represents it
// for people who avoid motion, and create(grid, random), which prepares a
// random version and returns a function that draws one moment.
// To add one, write a module like these, list it here and name it in languages/.
// The top of the home page then plays it, unless it is in `lowerScenes` too.
export const scenes = {
  logo,
  clover3d,
  butterfly,
  flower,
  dandelion,
  fern,
  bird,
  globe,
  chip,
  tunnel,
  tree,
  rain,
  title,
  night,
  gears,
  terminal,
  sorting,
  waves,
  vines,
  falling,
  meadow,
  koi,
  dragonfly,
  ladybug,
  mushrooms,
  bonsai,
  lotus,
  balloon,
  coffee,
  donut,
  notebook,
  network,
  search,
  aurora,
  cloverField,
  livingCode,
  blackHole,
  glassClover,
  peacock,
  snowGlobe,
  lanterns,
  laptop,
  dragon,
  ferrisWheel,
  willow,
  owl,
  plasma,
  cradle,
  sandGarden,
  magnets,
  banner,
  bubbles,
  fireworks,
  starlings,
  puzzleCube,
  harp,
  octopus,
  spiderWeb,
};

// The home page and the page of the web IDE have a large animation each, and
// none plays in both. These are for the web IDE. What the footer plays stays
// out of this list.
export const lowerScenes = [
  "night",
  "butterfly",
  "tree",
  "falling",
  "flower",
  "bird",
  "chip",
  "koi",
  "ladybug",
  "bonsai",
  "balloon",
  "coffee",
  "donut",
  "network",
  "search",
  "glassClover",
  "peacock",
  "snowGlobe",
  "lanterns",
  "dragon",
  "willow",
  "plasma",
  "sandGarden",
  "banner",
  "fireworks",
  "puzzleCube",
  "octopus",
];

export const topScenes = Object.keys(scenes).filter(
  (id) => !lowerScenes.includes(id),
);
