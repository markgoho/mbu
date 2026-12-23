import { LINE, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  bar,
  big,
  box,
  curvedArrow,
  DARK_STEEL,
  shape,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";

const CLAY = "#b98a6a";
const SHOE = "#5b6a73";
const JEANS = "#9fb0bd";

const pot = (x: number) =>
  shape(
    `M${x - 52} 172 C${x - 74} 120 ${x - 50} 90 ${x - 44} 64 H${x + 44} C${x + 50} 90 ${x + 74} 120 ${x + 52} 172 Z`,
    CLAY,
  );
const wheelHead = (x: number) => pot(x) + box(x - 110, 172, 220, 24, STEEL, 6);

/** A lower leg with the sole flat on (x, y). The toe points left. */
const foot = (x: number, y: number) =>
  bar(`M${x + 74} ${y - 190} L${x + 26} ${y - 50}`, 50, JEANS) +
  shape(
    `M${x + 52} ${y} H${x - 78} Q${x - 86} ${y - 30} ${x - 40} ${y - 40} L${x + 2} ${y - 62} L${x + 50} ${y - 46} Z`,
    SHOE,
  );

const turning = (x: number, y: number) =>
  curvedArrow(
    `M${x + 120} ${y} C${x + 150} ${y + 46} ${x - 60} ${y + 50} ${x - 108} ${y + 12}`,
  );

/** Every wheel turns a level head on an upright shaft. Only the drive differs. */
function wheels(): Diagram {
  const [a, b, c] = [270, 800, 1330];
  const frame = (x: number) =>
    box(x - 190, 250, 380, 26, WOOD) +
    box(x - 186, 276, 26, 500, WOOD) +
    box(x + 160, 276, 26, 500, WOOD);
  const body =
    // Kick wheel: the foot pushes the top of the flywheel.
    frame(a) +
    bar(`M${a} 196 V776`, 16, DARK_STEEL) +
    box(a - 150, 660, 300, 60, STEEL, 8) +
    wheelHead(a) +
    foot(a + 90, 658) +
    // Treadle wheel: a bar pushes a crank in the shaft.
    frame(b) +
    bar(`M${b} 196 V530 H${b - 44} V610 H${b} V776`, 16, DARK_STEEL) +
    box(b - 150, 690, 300, 50, STEEL, 8) +
    wheelHead(b) +
    bar(`M${b - 44} 570 H${b + 150}`, 20, WOOD) +
    // A strap from the table holds up the far end of the bar.
    bar(`M${b + 142} 276 V584`, 8, STEEL) +
    foot(b + 96, 556) +
    // Electric wheel: a motor and belt, with a pedal for speed.
    box(c - 170, 250, 340, 26, STEEL) +
    box(c - 166, 276, 26, 500, DARK_STEEL) +
    box(c + 140, 276, 26, 500, DARK_STEEL) +
    bar(`M${c - 40} 196 V420`, 16, DARK_STEEL) +
    wheelHead(c - 40) +
    box(c - 100, 380, 120, 26, STEEL, 6) +
    bar(`M${c + 84} 330 V400`, 14, DARK_STEEL) +
    box(c + 62, 380, 44, 26, STEEL, 6) +
    stroke(`M${c - 100} 393 H${c + 106}`, 9, "#24302a") +
    box(c + 40, 290, 90, 78, "#7d9a5b", 10) +
    stroke(`M${c + 112} 730 C${c + 150} 640 ${c + 40} 480 ${c + 60} 366`, 7) +
    shape(`M${c - 20} 776 L${c - 20} 756 L${c + 120} 720 V776 Z`, DARK_STEEL) +
    foot(c + 60, 738) +
    [a, b].map(x => turning(x, x === a ? 742 : 758)).join("") +
    big(a, 706, "Flywheel", "middle", 46) +
    big(b, 731, "Flywheel", "middle", 46) +
    label(b - 28, 430, "Crank", 50, "end") +
    pointer(b - 90, 446, b - 46, 540) +
    label(c + 180, 345, "Motor", 50, "start") +
    pointer(c + 172, 330, c + 122, 330) +
    label(c - 126, 600, "Speed", 50, "start") +
    label(c - 126, 655, "pedal", 50, "start") +
    big(a, 890, "Kick wheel", "middle", 58) +
    big(b, 890, "Treadle wheel", "middle", 58) +
    big(c, 890, "Electric wheel", "middle", 58) +
    stroke("M535 40 V910 M1065 40 V910", 4, LINE);
  return { width: 1690, height: 930, body };
}

export const diagrams = { "how-three-wheels-turn": wheels };
