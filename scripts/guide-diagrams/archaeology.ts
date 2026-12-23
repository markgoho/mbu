/** Archaeology: where the guide's six example sites are. */
import { type Diagram, INK, text } from "./draw";
import { landPath, place } from "./shared/world";

const SITES: [string, number, number][] = [
  ["Mesa Verde", -108.49, 37.18],
  ["Cahokia", -90.06, 38.66],
  ["Jamestown", -76.78, 37.21],
  ["Lascaux", 1.17, 45.05],
  ["Pompeii", 14.49, 40.75],
  ["Great Zimbabwe", 30.93, -20.27],
];
/** Where each number sits, away from its point. */
const NUMBERS: [number, number][] = [
  [-60, 44],
  [-14, -70],
  [66, 26],
  [-70, 6],
  [44, 64],
  [70, 30],
];

function siteMap(): Diagram {
  const s = 6.4;
  const [left, top] = place(-130, 66, s);
  const width = 1260;
  return {
    width,
    height: 950,
    body:
      `<rect width="${width}" height="680" fill="#dbeaf2"/>` +
      `<svg width="${width}" height="680" viewBox="${left} ${top} ${width} 680"><path d="${landPath(s)}" fill="#efe9d8" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></svg>` +
      SITES.map(([, lon, lat], i) => {
        const [px, py] = place(lon, lat, s);
        const [x, y] = [px - left, py - top];
        const [nx, ny] = [x + NUMBERS[i]![0], y + NUMBERS[i]![1]];
        return (
          `<path d="M${x} ${y} L${nx} ${ny}" stroke="${INK}" stroke-width="4"/>` +
          `<circle cx="${x}" cy="${y}" r="10" fill="#b4472e" stroke="${INK}" stroke-width="3"/>` +
          `<circle cx="${nx}" cy="${ny}" r="33" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
          text(nx, ny + 17, String(i + 1), { size: 50, weight: 800 })
        );
      }).join("") +
      SITES.map(([name], i) =>
        text(
          40 + Math.floor(i / 3) * 620,
          750 + (i % 3) * 76,
          `${i + 1}  ${name}`,
          { size: 54, weight: 600, anchor: "start" },
        ),
      ).join(""),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "six-sites-map": siteMap,
};
