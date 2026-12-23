/** Sustainability: city water, plastic codes and world population. */
import { type Diagram, INK, text } from "./draw";
import { arrow, box, circle, shape, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle", px = 50) =>
  text(x, y, s, { size: px, weight: 600, anchor });

function cityWater(): Diagram {
  const river = "M20 880 Q330 820 650 880 T1280 870";
  return {
    width: 1300,
    height: 1000,
    body:
      stroke(river, 96, INK) +
      stroke(river, 86, "#8fc3de") +
      word(650, 900, "River") +
      stroke("M1010 878 H1130 m-30 -22 l30 22 l-30 22", 8) +
      // Treatment plant.
      box(60, 420, 330, 150, "#dfe4e5") +
      circle(150, 495, 48, "#a9d0e6") +
      circle(300, 495, 48, "#a9d0e6") +
      word(225, 330, "Water") +
      word(225, 390, "treatment") +
      // Homes.
      [500, 650].map(x => shape(`M${x} 260 V170 L${x + 60} 110 L${x + 120} 170 V260 Z`, "#f1e3c2")).join("") +
      word(635, 66, "Homes") +
      // Wastewater plant.
      box(910, 420, 330, 150, "#d9cdb8") +
      circle(990, 495, 48, "#b9a27c") +
      circle(1120, 495, 48, "#a9d0e6") +
      word(1075, 330, "Wastewater") +
      word(1075, 390, "treatment") +
      // The order the water moves in.
      arrow(225, 812, 225, 596) +
      arrow(225, 272, 460, 206) +
      arrow(810, 206, 1040, 272) +
      arrow(1075, 590, 1075, 798) +
      word(260, 710, "Taken in", "start") +
      word(1040, 710, "Clean enough", "end") +
      word(1040, 766, "to put back", "end"),
  };
}

function plasticCodes(): Diagram {
  const rows: [string, string, string][] = [
    ["1", "PET", "drink bottles"],
    ["2", "HDPE", "milk jugs"],
    ["3", "PVC", "pipes"],
    ["4", "LDPE", "plastic bags"],
    ["5", "PP", "yogurt cups"],
    ["6", "PS", "foam cups"],
    ["7", "Other", "all the rest"],
  ];
  return {
    width: 960,
    height: 1040,
    body: rows
      .map(([n, name, use], i) => {
        const y = 10 + i * 146;
        return (
          `<rect x="10" y="${y}" width="940" height="134" rx="14" fill="${i < 2 ? "#dcebc9" : "#f5f3ec"}"/>` +
          `<path d="M90 ${y + 18} L148 ${y + 116} H32 Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
          text(90, y + 104, n, { size: 58, weight: 800 }) +
          text(200, y + 86, name, { size: 58, weight: 800, anchor: "start" }) +
          text(430, y + 86, use, { size: 54, anchor: "start" })
        );
      })
      .join(""),
  };
}

function population(): Diagram {
  // Billions of people: UN World Population Prospects 2024, medium variant.
  const past: [number, number][] = [
    [1800, 1],
    [1850, 1.26],
    [1900, 1.65],
    [1927, 2],
    [1950, 2.5],
    [1960, 3],
    [1974, 4],
    [1987, 5],
    [1998, 6],
    [2010, 7],
    [2022, 8],
  ];
  const future: [number, number][] = [
    [2022, 8],
    [2037, 9],
    [2060, 10],
    [2084, 10.3],
    [2100, 10.2],
  ];
  const at = ([year, n]: [number, number]) =>
    [130 + ((year - 1800) / 300) * 1100, 780 - n * 62] as const;
  const path = (points: [number, number][]) =>
    `M${points.map(p => at(p).join(" ")).join(" L")}`;
  const mark = (p: [number, number], a: string, b: string, dx: number, dy: number, anchor: string) => {
    const [x, y] = at(p);
    return (
      circle(x, y, 13, "#fff") +
      text(x + dx, y + dy, a, { size: 52, weight: 800, anchor }) +
      text(x + dx, y + dy + 52, b, { size: 46, anchor })
    );
  };
  return {
    width: 1300,
    height: 900,
    body:
      [2, 4, 6, 8, 10]
        .map(
          n =>
            stroke(`M130 ${780 - n * 62} H1240`, 2, "#d5d9d1") +
            text(106, 797 - n * 62, String(n), { size: 48, anchor: "end" }),
        )
        .join("") +
      stroke("M130 90 V780 H1240", 5) +
      [1800, 1900, 2000, 2100]
        .map(y => {
          const [x] = at([y, 0]);
          return stroke(`M${x} 780 v18`, 5) + text(x, 852, String(y), { size: 48 });
        })
        .join("") +
      stroke(path(past), 11, "#2f74b5") +
      stroke(path(future), 11, "#2f74b5", `stroke-dasharray="6 20"`) +
      mark([1800, 1], "1 billion", "1800", 20, -86, "start") +
      mark([1960, 3], "3 billion", "1960", -30, -60, "end") +
      mark([2022, 8], "8 billion", "2022", -30, -30, "end") +
      mark([2084, 10.3], "10.3 billion", "forecast, 2080s", -10, -92, "end"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "city-water-path": cityWater,
  "seven-plastic-codes": plasticCodes,
  "world-population-curve": population,
};
