/** Robotics: a design sketch of an arm that moves at two joints. */
import { type Diagram, INK, text } from "./draw";
import { bar, box, circle, curvedArrow, shape, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle") =>
  text(x, y, s, { size: 50, weight: 600, anchor });

function armSketch(): Diagram {
  return {
    width: 1300,
    height: 960,
    body:
      stroke("M20 830 H1280", 7) +
      // Base with the battery low and in the middle.
      box(170, 620, 620, 120, "#dfe4e5", 14) +
      box(330, 660, 250, 80, "#e9b949", 6) +
      circle(270, 760, 68, "#7d868a") +
      circle(690, 760, 68, "#7d868a") +
      circle(270, 760, 16, INK) +
      circle(690, 760, 16, INK) +
      box(790, 650, 52, 58, "#8fb0cc") +
      // Post, two joints and a claw.
      box(330, 470, 90, 150, "#aab2b5") +
      bar("M375 450 L620 210", 44, "#cdb489") +
      bar("M620 210 L900 330", 36, "#cdb489") +
      circle(375, 450, 46, "#e2b9a6") +
      text(375, 468, "1", { size: 54, weight: 800 }) +
      circle(620, 210, 46, "#e2b9a6") +
      text(620, 228, "2", { size: 54, weight: 800 }) +
      shape("M884 306 L930 326 L910 372 L864 352 Z", "#7d868a") +
      stroke("M922 334 q60 6 56 74 M902 366 q-20 56 34 76", 16) +
      curvedArrow("M250 440 A128 128 0 0 1 330 332") +
      curvedArrow("M720 150 A116 116 0 0 1 742 222") +
      // Names.
      word(230, 270, "Shoulder motor") +
      word(700, 90, "Elbow motor") +
      word(1010, 440, "Claw", "start") +
      word(455, 716, "Battery") +
      word(900, 650, "Distance", "start") +
      word(900, 706, "sensor", "start") +
      stroke("M890 676 H846", 4) +
      word(480, 910, "Drive wheels"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "two-joint-arm-sketch": armSketch,
};
