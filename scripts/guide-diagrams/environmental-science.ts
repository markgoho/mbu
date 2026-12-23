/** Environmental Science: a meadow food web and the layers of the soil. */
import { type Diagram, INK, MARK, text } from "./draw";
import { arrow, circle, shape, stroke } from "./shared/shop";

function foodWeb(): Diagram {
  const [W, H] = [290, 96];
  const nodes: Record<string, [number, number, string]> = {
    Sun: [630, 70, MARK],
    Plants: [630, 280, "#cfe3b4"],
    Insects: [240, 480, "#f1e3c2"],
    Mice: [1030, 520, "#f1e3c2"],
    Frogs: [170, 720, "#dbe7ee"],
    Songbirds: [600, 700, "#dbe7ee"],
    Hawks: [630, 940, "#ecc9bb"],
  };
  const eats: [string, string][] = [
    ["Sun", "Plants"],
    ["Plants", "Insects"],
    ["Plants", "Songbirds"],
    ["Plants", "Mice"],
    ["Insects", "Frogs"],
    ["Insects", "Songbirds"],
    ["Frogs", "Hawks"],
    ["Songbirds", "Hawks"],
    ["Mice", "Hawks"],
  ];
  // Stops each arrow at the edge of its boxes.
  const edge = (from: string, to: string, extra: number): [number, number] => {
    const [x1, y1] = nodes[from]!;
    const [x2, y2] = nodes[to]!;
    const [dx, dy] = [x2 - x1, y2 - y1];
    const t = Math.min(
      (W / 2 + extra) / Math.abs(dx || 0.001),
      (H / 2 + extra) / Math.abs(dy || 0.001),
    );
    return [x1 + dx * t, y1 + dy * t];
  };
  return {
    width: 1260,
    height: 1010,
    body:
      eats
        .map(([a, b]) => arrow(...edge(a, b, 10), ...edge(b, a, 26)))
        .join("") +
      Object.entries(nodes)
        .map(
          ([name, [x, y, fill]]) =>
            `<rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="${name === "Sun" ? 48 : 18}" fill="${fill}" stroke="${INK}" stroke-width="5"/>` +
            text(x, y + 18, name, { size: 52, weight: 700 }),
        )
        .join(""),
  };
}

function soilLayers(): Diagram {
  const layer = (y: number, h: number, fill: string) =>
    `<rect x="20" y="${y}" width="720" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="5"/>`;
  const name = (y: number, a: string, b: string) =>
    text(780, y, a, { size: 56, weight: 800, anchor: "start" }) +
    text(780, y + 58, b, { size: 48, anchor: "start" });
  const grass = (x: number) =>
    stroke(`M${x} 160 l-22 -70 M${x} 160 v-96 M${x} 160 l22 -70`, 8, "#4f7d33");
  const root = (x: number) =>
    stroke(
      `M${x} 164 q-10 60 8 120 q10 50 -4 90 M${x} 200 q-40 30 -50 80 M${x + 4} 230 q40 30 48 90`,
      6,
      "#f1e3c2",
    );
  const worm = (d: string) => stroke(d, 20) + stroke(d, 12, "#e0a095");
  return {
    width: 1300,
    height: 960,
    body:
      layer(160, 190, "#5a4230") +
      layer(350, 220, "#c2a377") +
      layer(570, 170, "#8a7a63") +
      layer(740, 200, "#9aa4aa") +
      [110, 260, 420, 560, 680].map(grass).join("") +
      [110, 420, 680].map(root).join("") +
      worm("M200 280 q30 -30 60 0 t60 0") +
      worm("M510 300 q24 -26 50 0 t50 0") +
      [
        [190, 470],
        [330, 420],
        [520, 500],
        [620, 440],
      ]
        .map(([x, y]) => circle(x!, y!, 18, "#aab2b5"))
        .join("") +
      [0, 1, 2, 3, 4]
        .map(
          i =>
            shape(`M${36 + i * 142} 596 l66 -12 l56 26 l-20 40 l-80 6 Z`, "#aab2b5") +
            shape(`M${30 + i * 140} 676 l50 -14 l74 10 l-10 46 l-96 8 Z`, "#aab2b5"),
        )
        .join("") +
      name(236, "Topsoil", "dark, full of life") +
      name(446, "Subsoil", "lighter, fewer roots") +
      name(640, "Broken rock", "weathered pieces") +
      name(830, "Bedrock", "solid rock"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "meadow-food-web": foodWeb,
  "soil-four-layers": soilLayers,
};
