/** Reading: a call number, and where it sits on the shelf. */
import { type Diagram, INK, text } from "./draw";
import { arrow, box } from "./shared/shop";

function callNumbers(): Diagram {
  const books: [string, string, string, number][] = [
    ["595.7", "BUR", "#8fb0cc", 520],
    ["595.76", "HAN", "#cdb98d", 470],
    ["595.78", "LOP", "#e9b949", 540],
    ["597.8", "FRO", "#9cc37a", 490],
    ["598", "ALV", "#e2b9a6", 520],
  ];
  return {
    width: 1300,
    height: 1000,
    body:
      box(270, 20, 760, 170, "#fff", 12) +
      text(650, 88, "Catalog: Butterflies, by Lopez", { size: 48, weight: 600 }) +
      text(650, 158, "595.78 LOP", { size: 64, weight: 800 }) +
      arrow(650, 206, 650, 292) +
      books
        .map(([number, letters, fill, h], i) => {
          const x = 40 + i * 246;
          return (
            box(x, 860 - h, 236, h, fill, 8) +
            box(x + 12, 660, 212, 150, "#fff") +
            text(x + 118, 724, number, { size: 58, weight: 800 }) +
            text(x + 118, 788, letters, { size: 54, weight: 600 })
          );
        })
        .join("") +
      box(10, 860, 1280, 34, "#cdb489") +
      text(650, 966, "Lower numbers on the left, higher on the right", {
        size: 52,
        weight: 600,
        fill: INK,
      }),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "call-number-on-the-shelf": callNumbers,
};
