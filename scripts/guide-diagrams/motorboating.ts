import { INK, type Diagram } from "./draw";
import { arrow, at, label, WATER } from "./shared/water";

/** A motorboat from above, bow up, about 170 long. */
const boat = (fill: string) =>
  `<rect x="-13" y="72" width="26" height="24" rx="5" fill="#3a4147" stroke="${INK}" stroke-width="4"/><path d="M0 -92 Q46 -40 42 76 H-42 Q-46 -40 0 -92 Z" fill="${fill}" stroke="${INK}" stroke-width="6"/><path d="M-27 -18 Q0 -36 27 -18 V58 H-27 Z" fill="#f4efe2" stroke="${INK}" stroke-width="4"/>`;
const A = "#e9b949";
const B = "#3f7fb5";

/** Who does what when two boats meet, and the marks of a channel. */
function rules(): Diagram {
  const w = 640;
  const h = 680;
  const panel = (i: number, name: string, body: string) =>
    at(
      (i % 2) * w,
      Math.floor(i / 2) * h,
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="${WATER}"/>` +
        label(w / 2, 72, name, { size: 52, weight: 700 }) +
        body,
    );
  const red = (y: number) =>
    `<path d="M${490} ${y - 56} L${522} ${y + 40} H${458} Z" fill="#c8453a" stroke="${INK}" stroke-width="6"/>`;
  const green = (y: number) =>
    `<rect x="${118}" y="${y - 44}" width="60" height="84" fill="#3c9a5f" stroke="${INK}" stroke-width="6"/>`;
  const body =
    panel(
      0,
      "Meeting",
      at(320, 560, boat(A)) +
        at(320, 200, boat(B), 180) +
        arrow("M322 448 C324 400 420 420 430 300", 13) +
        arrow("M318 312 C316 360 220 340 210 460", 13),
    ) +
    panel(
      1,
      "Crossing",
      at(180, 540, boat(A)) +
        at(340, 280, boat(B), -90) +
        arrow("M236 280 H130", 13) +
        arrow("M182 430 C190 350 500 420 520 200", 13) +
        label(420, 580, "Gives way", { size: 48 }) +
        label(330, 180, "Keeps going", { size: 48 }),
    ) +
    panel(
      2,
      "Passing",
      at(250, 300, boat(B)) +
        arrow("M250 192 V130", 13) +
        at(250, 556, boat(A)) +
        arrow("M260 446 C290 400 440 440 446 200", 13) +
        label(470, 580, "Keeps clear", { size: 48 }),
    ) +
    panel(
      3,
      "Coming in from sea",
      green(230) +
        red(230) +
        green(430) +
        red(430) +
        at(320, 440, boat(A)) +
        arrow("M320 330 V190", 13) +
        label(148, 560, "Green", { size: 48 }) +
        label(490, 560, "Red", { size: 48 }),
    );
  return { width: w * 2, height: h * 2, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "boat-traffic-rules": rules,
};
