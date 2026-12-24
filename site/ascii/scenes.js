import { balloon } from "./scenes/balloon.js";
import { bird } from "./scenes/bird.js";
import { bonsai } from "./scenes/bonsai.js";
import { butterfly } from "./scenes/butterfly.js";
import { chip } from "./scenes/chip.js";
import { clover3d } from "./scenes/clover3d.js";
import { coffee } from "./scenes/coffee.js";
import { dandelion } from "./scenes/dandelion.js";
import { donut } from "./scenes/donut.js";
import { dragonfly } from "./scenes/dragonfly.js";
import { falling } from "./scenes/falling.js";
import { fern } from "./scenes/fern.js";
import { flower } from "./scenes/flower.js";
import { gears } from "./scenes/gears.js";
import { globe } from "./scenes/globe.js";
import { koi } from "./scenes/koi.js";
import { ladybug } from "./scenes/ladybug.js";
import { logo } from "./scenes/logo.js";
import { lotus } from "./scenes/lotus.js";
import { meadow } from "./scenes/meadow.js";
import { mushrooms } from "./scenes/mushrooms.js";
import { network } from "./scenes/network.js";
import { night } from "./scenes/night.js";
import { notebook } from "./scenes/notebook.js";
import { rain } from "./scenes/rain.js";
import { search } from "./scenes/search.js";
import { sorting } from "./scenes/sorting.js";
import { terminal } from "./scenes/terminal.js";
import { title } from "./scenes/title.js";
import { tree } from "./scenes/tree.js";
import { tunnel } from "./scenes/tunnel.js";
import { vines } from "./scenes/vines.js";
import { waves } from "./scenes/waves.js";

// A scene has how many seconds it stays, the moment that represents it
// for people who avoid motion, and create(grid, random), which prepares a
// random version and returns a function that draws one moment.
// To add one, write a module like these, list it here and name it in languages/.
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
};
