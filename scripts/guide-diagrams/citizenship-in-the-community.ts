import { INK, LINE, text, type Diagram } from "./draw";

/** Who picks whom in the two most common kinds of city government. */
function cityCharts(): Diagram {
  const looks = {
    voters: `fill="#fff" stroke-width="5"`,
    elected: `fill="#cfe0ee" stroke-width="7"`,
    appointed: `fill="#d5e3c4" stroke-width="6" stroke-dasharray="18 12"`,
  };
  const box = (
    x: number,
    y: number,
    w: number,
    name: string[],
    how: keyof typeof looks,
  ) => {
    const h = how === "voters" ? 110 : 120 + name.length * 60;
    return (
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" stroke="${INK}" ${looks[how]}/>` +
      name
        .map((s, i) =>
          text(x + w / 2, y + 70 + i * 58, s, { size: 54, weight: 700 }),
        )
        .join("") +
      (how === "voters" ? "" : text(x + w / 2, y + h - 34, how, { size: 46 }))
    );
  };
  const down = (x: number, y1: number, y2: number) =>
    `<path d="M${x} ${y1} V${y2} M${x - 16} ${y2 - 24} L${x} ${y2} L${x + 16} ${y2 - 24}" fill="none" stroke="${INK}" stroke-width="7"/>`;
  const body =
    `<path d="M680 20 V1130" stroke="${LINE}" stroke-width="4"/>` +
    text(330, 66, "Mayor-council", { size: 60, weight: 700 }) +
    text(1010, 66, "Council-manager", { size: 60, weight: 700 }) +
    box(70, 110, 520, ["Voters"], "voters") +
    down(170, 220, 340) +
    down(490, 220, 340) +
    box(30, 345, 280, ["Mayor"], "elected") +
    box(350, 345, 290, ["City", "council"], "elected") +
    down(170, 525, 880) +
    box(30, 885, 400, ["Department", "heads"], "appointed") +
    box(750, 110, 520, ["Voters"], "voters") +
    down(1010, 220, 340) +
    box(800, 345, 420, ["City council"], "elected") +
    down(1010, 525, 610) +
    box(800, 615, 420, ["City manager"], "appointed") +
    down(1010, 795, 880) +
    box(810, 885, 400, ["Department", "heads"], "appointed");
  return { width: 1330, height: 1150, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "two-city-government-charts": cityCharts,
};
