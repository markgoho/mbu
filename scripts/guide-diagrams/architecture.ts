/** Architecture: one floor plan and one green building. */
import { type Diagram, INK, text, WATER } from "./draw";
import { bedroomPlan } from "./shared/plan";
import { shape, stroke } from "./shared/shop";

function floorPlan(): Diagram {
  const cell = (x: number, y: number, w: number, s: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="76" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
    text(x + 22, y + 53, s, { size: 46, anchor: "start" });
  const grid = [
    ...Array.from({ length: 21 }, (_, i) => `M${40 + i * 60} 20 V1180`),
    ...Array.from({ length: 20 }, (_, i) => `M20 ${30 + i * 60} H1260`),
  ].join(" ");
  return {
    width: 1280,
    height: 1200,
    body:
      stroke(grid, 2, "#dbe6ea") +
      `<g transform="translate(220 210)">${bedroomPlan()}</g>` +
      cell(460, 1012, 400, "Bedroom") +
      cell(860, 1012, 380, `1/4" = 1'-0"`) +
      cell(460, 1088, 400, "Your name") +
      cell(860, 1088, 380, "Date"),
  };
}

function greenBuilding(): Diagram {
  const label = (x: number, y: number, s: string, anchor = "middle") =>
    text(x, y, s, { size: 48, weight: 600, anchor });
  const plants = Array.from({ length: 13 }, (_, i) => {
    const x = 640 + i * 31;
    return `M${x} 330 l-7 -30 M${x} 330 v-38 M${x} 330 l8 -28`;
  }).join(" ");
  const wool = Array.from(
    { length: 11 },
    (_, i) => `M252 ${372 + i * 38} q16 10 32 0`,
  ).join(" ");
  const panelLines = [0.2, 0.4, 0.6, 0.8]
    .map(t => `M${250 + 310 * t - 4} ${316 - 116 * t - 10} l8 20`)
    .join(" ");
  return {
    width: 1300,
    height: 950,
    body:
      stroke("M20 806 H1280", 7) +
      // Walls and floor of the cutaway.
      shape("M240 330 H1020 V806 H240 Z", "#faf7ee") +
      shape("M240 344 H296 V806 H240 Z", "#f3dca4") +
      stroke(wool, 5, "#c98b2f") +
      // The left roof slopes to the sun; the right roof is flat and planted.
      shape("M210 350 L610 200 V350 Z", "#d5c3a0") +
      stroke("M250 316 L560 200", 26) +
      stroke("M250 316 L560 200", 16, "#3d6c99") +
      stroke(panelLines, 4, "#fff") +
      shape("M610 330 H1040 V362 H610 Z", "#7a5c3c") +
      stroke(plants, 6, "#5d8a3c") +
      // Large windows and daylight.
      shape("M430 430 H760 V650 H430 Z", "#cfe6f2") +
      stroke("M595 430 V650", 8) +
      // Gutter, downspout and tank.
      stroke("M1040 352 H1092 V560", 22) +
      stroke("M1040 352 H1092 V560", 13, "#aab2b5") +
      shape("M1050 560 H1190 V803 H1050 Z", "#dfe4e5") +
      `<path d="M1053 640 H1187 V800 H1053 Z" fill="${WATER}"/>` +
      stroke("M1053 640 H1187", 5) +
      // Labels.
      label(330, 110, "Solar panels") +
      stroke("M350 128 L402 244", 4) +
      label(840, 220, "Plants on the roof") +
      stroke("M840 238 V286", 4) +
      label(595, 722, "Large windows") +
      label(20, 560, "Thick", "start") +
      label(20, 612, "insulation", "start") +
      stroke("M150 545 H262", 4) +
      label(1120, 880, "Rain tank") +
      stroke("M1120 838 V770", 4),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "bedroom-floor-plan": floorPlan,
  "green-building-cutaway": greenBuilding,
};
