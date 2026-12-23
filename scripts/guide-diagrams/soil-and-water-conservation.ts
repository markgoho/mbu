import { type Diagram } from "./draw";
import { big, path, stroke } from "./shared/field";

/** The main flow, top to bottom, with sludge off to the side. Source: EPA. */
function treatmentPlant(): Diagram {
  let b = "";
  const steps = [
    ["Screens and grit tank", "Catch trash and sand", "#e3dcd3"],
    ["Primary settling", "Solids sink, grease floats", "#e6cfa5"],
    ["Aeration tank", "Microbes use air, eat waste", "#c9dfae"],
    ["Secondary clarifier", "Microbes settle out", "#cfe3ec"],
    ["Disinfection", "Chlorine or UV kills germs", "#d9d3ea"],
  ] as const;
  const arrow = (d: string) =>
    stroke(d, "#fff", 22) +
    `<path d="${d}" fill="none" stroke="#b4472e" stroke-width="13" marker-end="url(#head)"/>`;
  b += big(400, 70, "Wastewater in", "middle", 54);
  steps.forEach(([name, note, fill], i) => {
    const y = 150 + i * 220;
    b += arrow(`M400 ${y - 62} V${y - 18}`);
    b +=
      path(`M40 ${y} H760 V${y + 150} H40 Z`, fill) +
      big(400, y + 64, name, "middle", 54) +
      big(400, y + 122, note, "middle", 46);
  });
  b +=
    arrow("M400 1186 V1236") +
    big(400, 1310, "Clean water to a river", "middle", 54);
  b += path("M940 520 H1330 V810 H940 Z", "#c7a77a");
  b +=
    big(1135, 600, "Sludge", "middle", 54) +
    big(1135, 664, "digester", "middle", 54) +
    big(1135, 740, "Solids break down", "middle", 40);
  b += arrow("M764 445 H1080 V502");
  b += arrow("M764 885 H1080 V832");
  b +=
    big(900, 420, "Sludge", "middle", 46) +
    big(900, 948, "Sludge", "middle", 46);
  return { width: 1370, height: 1340, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "treatment-plant-flow": treatmentPlant,
};
