import { INK, text, type Diagram } from "./draw";
import { arrow } from "./shared/figure";

const lines = (
  x: number,
  y: number,
  rows: string[],
  anchor: "start" | "middle" | "end" = "middle",
) => rows.map((s, i) => text(x, y + i * 58, s, { size: 48, anchor })).join("");

/** Two checks between each pair of branches. */
function checks(): Diagram {
  const branch = (
    x: number,
    y: number,
    name: string,
    job: string,
    fill: string,
  ) =>
    `<rect x="${x}" y="${y}" width="460" height="190" rx="22" fill="${fill}" stroke="${INK}" stroke-width="6"/>` +
    text(x + 230, y + 88, name, { size: 66, weight: 700 }) +
    text(x + 230, y + 150, job, { size: 48 });
  const body =
    branch(520, 30, "Congress", "makes laws", "#cfe0ee") +
    branch(30, 960, "President", "carries out laws", "#f3dfa8") +
    branch(1010, 960, "Courts", "interpret laws", "#d5e3c4") +
    arrow("M560 236 L215 942") +
    arrow("M345 948 L675 244") +
    arrow("M940 236 L1285 942") +
    arrow("M1155 948 L825 244") +
    arrow("M506 1020 H992") +
    arrow("M994 1095 H508") +
    lines(350, 480, ["Overrides", "vetoes,", "impeaches"], "end") +
    lines(560, 610, ["Vetoes", "bills"], "start") +
    lines(945, 610, ["Strike", "down laws"], "end") +
    lines(1150, 480, ["Senate", "confirms", "judges"], "start") +
    lines(750, 922, ["Picks judges,", "pardons"]) +
    lines(750, 1165, ["Strike down", "illegal orders"]);
  return { width: 1500, height: 1250, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "branches-check-each-other": checks,
};
