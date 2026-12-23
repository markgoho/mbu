/** Inventing: the parts of a printed patent and a labeled sketch. */
import { type Diagram, INK, text } from "./draw";
import { box, dashed, shape, size, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle") =>
  text(x, y, s, { size: 50, weight: 600, anchor });

function patentParts(): Diagram {
  const page = (x: number, y: number, number: string, names: string[]) =>
    `<rect x="${x}" y="${y}" width="380" height="400" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>` +
    text(x + 26, y + 66, number, { size: 56, weight: 800, anchor: "start" }) +
    names
      .map(
        (name, i) =>
          text(x + 26, y + 150 + i * 130, name, {
            size: 54,
            weight: 700,
            anchor: "start",
          }) +
          stroke(
            Array.from(
              { length: names.length > 1 || name === "Drawings" ? 2 : 7 },
              (_, k) =>
                `M${x + 28} ${y + 182 + i * 130 + k * 28} h${k % 3 === 1 ? 250 : 320}`,
            ).join(" "),
            6,
            "#c5cac2",
          ),
      )
      .join("");
  const drawing =
    stroke("M596 330 h110 l50 -60 h-110 Z v70 h110 v-70 M706 400 l50 -60 v-70", 5);
  return {
    width: 1260,
    height: 900,
    body:
      page(20, 20, "1", ["Title", "Abstract"]) +
      page(440, 20, "2", ["Drawings"]) +
      `<rect x="462" y="190" width="336" height="216" fill="#fff"/>` +
      drawing +
      page(860, 20, "3", ["Background"]) +
      page(230, 470, "4", ["Description"]) +
      page(650, 470, "5", ["Claims"]),
  };
}

function cupHolder(): Diagram {
  return {
    width: 1300,
    height: 860,
    body:
      // Chair arm, clamp and screw.
      box(60, 320, 420, 80, "#cdb489") +
      shape("M400 270 H560 V600 H400 V552 H508 V318 H400 Z", "#aab2b5") +
      stroke("M440 420 V690", 24) +
      stroke("M440 420 V690", 13, "#dfe4e5") +
      box(400, 402, 80, 20, "#7d868a") +
      box(380, 690, 120, 34, "#7d868a", 12) +
      // Cup in its ring.
      shape("M640 210 H880 L846 640 H674 Z", "#8fb0cc") +
      box(560, 400, 340, 52, "#aab2b5", 8) +
      size(655, 160, 865, 160) +
      dashed("M657 180 V398 M863 180 V398") +
      word(760, 134, "3 in.") +
      word(950, 330, "Ring holds", "start") +
      word(950, 390, "the cup", "start") +
      stroke("M944 372 L904 410", 4) +
      word(60, 200, "Chair arm", "start") +
      stroke("M170 220 V326", 4) +
      word(600, 760, "Screw tightens the clamp", "start") +
      stroke("M590 744 L508 712", 4) +
      word(600, 110, "Clamp", "end") +
      stroke("M520 128 L490 264", 4),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "patent-parts-in-order": patentParts,
  "cup-holder-sketch": cupHolder,
};
