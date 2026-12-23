/** Composite Materials: what to wear for work with resin. */
import { type Diagram, INK } from "./draw";
import { label, limb, type Point, pointer, SKIN } from "./shared/figure";
import { box, circle, shape, stroke } from "./shared/shop";

function resinGear(): Diagram {
  const SUIT = "#e4ecf0";
  const GLOVE = "#4f86c6";
  const arm = (side: 1 | -1) => {
    const x = (d: number) => 650 + side * d;
    const forearm: Point[] = [
      [x(170), 590],
      [x(230), 790],
      [x(120), 930],
    ];
    return (
      limb(forearm, 84, SUIT) +
      // The glove goes over the end of the sleeve.
      limb(
        [
          [x(170), 868],
          [x(96), 960],
        ],
        92,
        GLOVE,
      )
    );
  };
  return {
    width: 1300,
    height: 1060,
    body:
      shape("M600 400 H700 V520 H600 Z", SKIN) +
      shape(
        "M500 500 Q650 460 800 500 Q860 530 850 640 L820 1040 H480 L450 640 Q440 530 500 500 Z",
        SUIT,
      ) +
      stroke("M650 520 V1040", 6, "#8a9599") +
      shape("M560 486 L650 560 L740 486 L700 456 H600 Z", "#f4f7f8") +
      arm(-1) +
      arm(1) +
      // Head, hair, goggles and the half-face respirator.
      circle(650, 270, 150, SKIN) +
      shape(
        "M500 262 A150 150 0 0 1 800 262 Q760 180 650 176 Q540 180 500 262 Z",
        "#3a2c25",
      ) +
      stroke("M504 262 H796", 22, "#51626f") +
      box(546, 214, 208, 92, "#d5ebf5", 40) +
      circle(604, 260, 9, INK) +
      circle(696, 260, 9, INK) +
      stroke("M508 316 L590 350 M792 316 L710 350", 14, "#51626f") +
      shape("M650 306 Q720 330 730 388 Q700 432 650 432 Q600 432 570 388 Q580 330 650 306 Z", "#8d979c") +
      circle(650, 386, 22, "#51626f") +
      circle(556, 388, 46, "#d982a8") +
      circle(744, 388, 46, "#d982a8") +
      label(20, 180, "Splash", 54, "start") +
      label(20, 240, "goggles", 54, "start") +
      pointer(236, 214, 556, 250) +
      label(960, 330, "Respirator", 54, "start") +
      label(960, 390, "with filters", 54, "start") +
      pointer(948, 352, 776, 388) +
      label(20, 620, "Coveralls", 54, "start") +
      pointer(274, 612, 500, 640) +
      label(960, 640, "Sleeves", 54, "start") +
      label(960, 700, "in gloves", 54, "start") +
      pointer(948, 690, 838, 852) +
      label(20, 900, "Nitrile", 54, "start") +
      label(20, 960, "gloves", 54, "start") +
      pointer(200, 918, 506, 908),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "resin-work-gear": resinGear,
};
