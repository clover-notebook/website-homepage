import { bird } from "./scenes/bird.js";
import { butterfly } from "./scenes/butterfly.js";
import { chip } from "./scenes/chip.js";
import { clover3d } from "./scenes/clover3d.js";
import { dandelion } from "./scenes/dandelion.js";
import { falling } from "./scenes/falling.js";
import { fern } from "./scenes/fern.js";
import { flower } from "./scenes/flower.js";
import { gears } from "./scenes/gears.js";
import { globe } from "./scenes/globe.js";
import { logo } from "./scenes/logo.js";
import { meadow } from "./scenes/meadow.js";
import { night } from "./scenes/night.js";
import { rain } from "./scenes/rain.js";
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
};
