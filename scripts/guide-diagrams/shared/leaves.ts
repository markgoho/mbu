/** Leaf clues for telling plants apart. Forestry and Nature both use them. */
import { type Diagram } from "../draw";
import { BARK, big, LEAF, leaf, move, stroke } from "./field";

const PALE = "#94b56d";
const twig = (d = "M0 170 V-150") =>
  stroke(d, "#1f2520", 19) + stroke(d, BARK, 11);

const pair = (y: number) =>
  move(5, y, leaf("smooth", 160), 1, 62) +
  move(-5, y, leaf("smooth", 160), 1, -62);

const opposite = () =>
  twig() + pair(100) + pair(-20) + move(0, -140, leaf("smooth", 120));

const alternate = () => {
  let b = twig();
  [120, 45, -30, -105].forEach((y, i) => {
    const side = i % 2 ? -1 : 1;
    b += move(5 * side, y, leaf("smooth", 160), 1, 62 * side);
  });
  return b + move(0, -140, leaf("smooth", 110));
};

const whorled = () => {
  const whorl = (y: number) =>
    [-90, 90, -38, 38]
      .map(turn =>
        move(
          0,
          y,
          leaf("smooth", 150, Math.abs(turn) < 45 ? PALE : LEAF),
          1,
          turn,
        ),
      )
      .join("");
  return twig("M0 170 V-60") + whorl(90) + whorl(-60);
};

/** One leaf made of seven leaflets on one stalk. */
const compound = () => {
  let b = stroke("M0 185 V-70", "#1f2520", 7);
  for (const y of [90, 20, -50])
    for (const s of [-1, 1]) b += move(0, y, leaf("smooth", 135), 1, 68 * s);
  return b + move(0, -62, leaf("smooth", 135));
};

/** Five needles in a bundle would be white pine; this shows two bundles of two. */
const needles = () => {
  let b = twig("M-120 130 L110 20");
  const bundle = (x: number, y: number, turn: number) =>
    move(
      x,
      y,
      stroke("M0 0 C-6 -90 -26 -160 -34 -230", "#1f2520", 13) +
        stroke("M0 0 C6 -90 26 -160 34 -230", "#1f2520", 13) +
        stroke("M0 0 C-6 -90 -26 -160 -34 -230", LEAF, 7) +
        stroke("M0 0 C6 -90 26 -160 34 -230", LEAF, 7) +
        `<rect x="-11" y="-28" width="22" height="34" rx="6" fill="#5e4630" stroke="#1f2520" stroke-width="4"/>`,
      1,
      turn,
    );
  b += bundle(-70, 106, -28) + bundle(50, 48, 18);
  return b;
};

const one = (edge: "smooth" | "toothed" | "lobed") =>
  move(0, 180, leaf(edge, 330));

const cells = {
  opposite: [opposite, "Opposite"],
  alternate: [alternate, "Alternate"],
  whorled: [whorled, "Whorled"],
  compound: [compound, "Compound"],
  needles: [needles, "Needle bundles"],
  smooth: [() => one("smooth"), "Smooth edge"],
  toothed: [() => one("toothed"), "Toothed edge"],
  lobed: [() => one("lobed"), "Lobed"],
} as const;

export function leafClues(ids: (keyof typeof cells)[]): Diagram {
  let body = "";
  ids.forEach((id, i) => {
    const [draw, name] = cells[id];
    const x = 230 + (i % 3) * 440;
    const y = 285 + Math.floor(i / 3) * 560;
    body += move(x, y, draw()) + big(x, y + 255, name, "middle", 54);
  });
  return { width: 1340, height: 560 * Math.ceil(ids.length / 3) + 40, body };
}
