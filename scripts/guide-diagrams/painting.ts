import { INK, LINE, type Diagram } from "./draw";
import { colorWheel, HUES } from "./shared/color-wheel";
import { label } from "./shared/figure";
import { arrow, big, box, circle, shape, STEEL, stroke } from "./shared/shop";

function pairs(): Diagram {
  const swatches = (y: number, a: number, b: number) =>
    box(1010, y, 200, 130, HUES[a]!.fill) +
    box(1210, y, 200, 130, HUES[b]!.fill);
  const body =
    `<g transform="translate(20 20)">${colorWheel(450, 445, 215)}</g>` +
    big(1010, 130, "Opposites", "start", 64) +
    label(1010, 200, "blue and orange", 52, "start") +
    swatches(235, 8, 2) +
    big(1010, 550, "Neighbors", "start", 64) +
    label(1010, 620, "blue, blue-green", 52, "start") +
    swatches(655, 8, 9);
  return { width: 1460, height: 940, body };
}

/** One color, five sheens: only the reflection of the lamp changes. */
function sheens(): Diagram {
  const names = ["Flat", "Eggshell", "Satin", "Semi-gloss", "Gloss"];
  const blur = [0, 48, 32, 15, 2];
  const glow = [0, 0.32, 0.55, 0.8, 1];
  const body = names
    .map((name, i) => {
      const y = 40 + i * 178;
      return (
        `<defs><filter id="b${i}" x="-100%" y="-200%" width="300%" height="500%"><feGaussianBlur stdDeviation="${blur[i]}"/></filter><clipPath id="c${i}"><rect x="50" y="${y}" width="640" height="150"/></clipPath></defs>` +
        `<rect x="50" y="${y}" width="640" height="150" fill="#2f7f86"/>` +
        (glow[i]
          ? `<g clip-path="url(#c${i})"><rect x="290" y="${y + 48}" width="170" height="54" rx="27" fill="#fff" opacity="${glow[i]}" filter="url(#b${i})"/></g>`
          : "") +
        `<rect x="50" y="${y}" width="640" height="150" fill="none" stroke="${INK}" stroke-width="5"/>` +
        big(740, y + 94, name, "start", 62)
      );
    })
    .join("");
  return {
    width: 1230,
    height: 940,
    body:
      body +
      label(1130, 120, "Dull", 54) +
      arrow(1130, 160, 1130, 790) +
      label(1130, 870, "Shiny", 54),
  };
}

function leftovers(): Diagram {
  const can = (x: number, y: number, fill: string) =>
    shape(
      `M${x - 90} ${y} V${y + 190} A90 24 0 0 0 ${x + 90} ${y + 190} V${y} Z`,
      STEEL,
    ) +
    `<ellipse cx="${x}" cy="${y}" rx="90" ry="24" fill="${fill}" stroke="${INK}" stroke-width="5"/>`;
  const bits = [-55, -25, 5, 35, 60, -40, 20]
    .map((dx, i) => circle(330 + dx, 130 - (i % 3) * 26, 9, "#cdb489"))
    .join("");
  const bin = (x: number, y: number) =>
    shape(
      `M${x - 100} ${y} H${x + 100} L${x + 80} ${y + 230} H${x - 80} Z`,
      "#7d868a",
    ) +
    box(x - 116, y - 30, 232, 32, "#5b6a73", 8) +
    stroke(
      `M${x - 40} ${y + 40} L${x - 32} ${y + 190} M${x + 40} ${y + 40} L${x + 32} ${y + 190}`,
      6,
    );
  const depot =
    box(210, 750, 240, 170, "#e8d5ad") +
    shape("M180 750 L330 660 L480 750 Z", "#b4472e") +
    box(285, 810, 90, 110, "#fff");
  const drain = `<g transform="translate(330 1110)"><ellipse rx="150" ry="44" fill="#7d868a" stroke="${INK}" stroke-width="5"/>${stroke("M-80 -18 V18 M-40 -26 V26 M0 -28 V28 M40 -26 V26 M80 -18 V18", 10)}${stroke("M-130 -75 L130 75 M130 -75 L-130 75", 18, "#b4472e")}</g>`;
  const body =
    can(330, 190, "#2f7f86") +
    bits +
    arrow(470, 290, 600, 290) +
    bin(760, 190) +
    big(950, 220, "Latex", "start", 64) +
    label(950, 290, "Mix in cat litter.", 50, "start") +
    label(950, 350, "Trash it when dry,", 50, "start") +
    label(950, 410, "if rules allow.", 50, "start") +
    stroke("M40 500 H1370", 4, LINE) +
    can(330, 610, "#b4472e") +
    arrow(450, 710, 570, 710) +
    `<g transform="translate(440 -60)">${depot}</g>` +
    big(950, 640, "Oil-based", "start", 64) +
    label(950, 710, "Take it to hazardous", 50, "start") +
    label(950, 770, "waste drop-off.", 50, "start") +
    stroke("M40 900 H1370", 4, LINE) +
    `<g transform="translate(0 -90)">${drain}</g>` +
    big(620, 1010, "Never down a drain", "start", 64) +
    label(620, 1075, "or on the ground", 50, "start");
  return { width: 1440, height: 1130, body };
}

export const diagrams = {
  "color-pairs-on-the-wheel": pairs,
  "five-paint-sheens": sheens,
  "leftover-paint-where-it-goes": leftovers,
};
