/** Stamp Collecting: a hinge and a mount, seen from the side. */
import { type Diagram, INK, text } from "./draw";
import { box, stroke } from "./shared/shop";

function hingeAndMount(): Diagram {
  const word = (x: number, y: number, s: string, anchor = "middle") =>
    text(x, y, s, { size: 52, weight: 600, anchor });
  const to = (d: string) => stroke(d, 4);
  const page = (x: number) => box(x, 110, 46, 620, "#f1e3c2");
  return {
    width: 1300,
    height: 850,
    body:
      text(320, 66, "Hinge", { size: 62, weight: 800 }) +
      text(1010, 66, "Mount", { size: 62, weight: 800 }) +
      stroke("M712 40 V800", 4, "#c5cac2", `stroke-dasharray="14 12"`) +
      // Hinge: folded at the top, one flap on the page, one on the stamp.
      page(190) +
      stroke("M246 330 V200 Q262 170 284 200 V330", 18) +
      stroke("M246 330 V200 Q262 170 284 200 V330", 10, "#5b9bc4") +
      box(294, 176, 18, 430, "#c8322b") +
      word(410, 240, "Stamp", "start") +
      to("M400 226 L318 236") +
      word(410, 420, "Hinge folds", "start") +
      word(410, 478, "behind it", "start") +
      to("M400 404 L292 326") +
      word(76, 640, "Page") +
      to("M150 620 L186 590") +
      word(320, 810, "Sticks to the back") +
      // Mount: a sleeve with the stamp loose inside it.
      page(840) +
      box(892, 176, 18, 440, INK) +
      box(924, 196, 18, 400, "#c8322b") +
      box(956, 176, 12, 440, "#cfe6f2") +
      stroke("M900 616 H962", 10) +
      word(1040, 240, "Clear front", "start") +
      to("M1030 226 L974 240") +
      word(1040, 400, "Stamp", "start") +
      to("M1030 386 L946 392") +
      word(1040, 560, "Backing", "start") +
      to("M1030 546 L906 530") +
      word(1040, 690, "Page", "start") +
      to("M1030 672 L892 690") +
      word(1010, 810, "Nothing sticks to it"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "hinge-and-mount-side-view": hingeAndMount,
};
