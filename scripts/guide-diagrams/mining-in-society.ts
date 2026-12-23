/** Mining in Society: a section through a mine and a made-up mine map. */
import { type Diagram, INK, text } from "./draw";
import { box, circle, shape, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle", fill = INK) =>
  text(x, y, s, { size: 48, weight: 600, anchor, fill });
const BLUE = "#1f5f99";
const flow = (d: string, color: string) => stroke(d, 9, color);
const head = (x: number, y: number, turn: number, color: string) =>
  `<path transform="translate(${x} ${y}) rotate(${turn})" d="M-20 -14 L12 0 L-20 14 Z" fill="${color}"/>`;

function mineSection(): Diagram {
  const open = "#f7f3e6";
  const tunnel = (d: string, width = 62) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 9}"/>`;
  const inside = (d: string, width = 62) =>
    `<path d="${d}" fill="none" stroke="${open}" stroke-width="${width}"/>`;
  const shaft = "M250 230 V890";
  const upper = "M250 480 H1130";
  const lower = "M215 860 H1135";
  const raise = "M1100 230 V890";
  const ramp = "M693 196 L420 350 L640 480 M640 480 L420 660 L640 860";
  return {
    width: 1300,
    height: 960,
    body:
      `<rect y="230" width="1300" height="730" fill="#b9a78a"/>` +
      stroke("M0 230 H1300", 7) +
      shape("M760 520 Q880 400 990 500 Q1060 680 1000 850 Q900 920 800 850 Q700 680 760 520 Z", "#d98f5c") +
      [shaft, upper, lower, raise].map(d => tunnel(d)).join("") +
      tunnel(ramp, 40) +
      tunnel("M370 860 V740", 100) +
      [shaft, upper, lower, raise].map(d => inside(d)).join("") +
      inside(ramp, 40) +
      inside("M370 860 V744", 100) +
      `<rect x="1050" y="226" width="100" height="9" fill="${open}"/><rect x="219" y="226" width="62" height="9" fill="${open}"/><rect x="560" y="170" width="180" height="56" fill="#fff"/><rect x="592" y="225" width="82" height="9" fill="${open}"/>` +
      // Headframe over the shaft and a fan over the air raise.
      stroke("M170 230 L240 60 H270 L330 230 M205 146 H296", 10) +
      circle(255, 60, 26, "#aab2b5") +
      box(1060, 150, 84, 80, "#aab2b5") +
      stroke("M1080 170 L1124 212 M1124 170 L1080 212", 7) +
      // Fresh air in, used air out.
      flow("M250 260 V440 M300 480 H380 M690 480 H1010 M250 560 V810 M470 860 H560 M700 860 H1010", BLUE) +
      head(250, 440, 90, BLUE) +
      head(1020, 480, 0, BLUE) +
      head(250, 810, 90, BLUE) +
      head(1020, 860, 0, BLUE) +
      flow("M1100 820 V270", "#b4472e") +
      head(1100, 270, -90, "#b4472e") +
      // Refuge.
      box(334, 754, 72, 62, "#e9b949") +
      word(370, 802, "R") +
      word(80, 130, "Shaft") +
      word(600, 170, "Ramp") +
      stroke("M604 188 L622 256", 4) +
      word(884, 680, "Ore") +
      word(930, 420, "Tunnel") +
      word(1000, 100, "Used air out") +
      word(110, 290, "Air in", "middle", BLUE) +
      word(560, 940, "R = refuge room"),
  };
}

function mineMap(): Diagram {
  const site = (x: number, y: number, n: number, surface: boolean) =>
    (surface
      ? box(x - 34, y - 34, 68, 68, "#e9b949")
      : circle(x, y, 38, "#fff")) +
    text(x, y + 17, String(n), { size: 50, weight: 800 });
  const rail = "M20 560 L420 470 L820 560 L1280 480";
  const road = "M330 20 L420 330 L620 400 L1280 230";
  const river = "M900 20 Q820 170 930 300 T900 560 T1010 700";
  return {
    width: 1300,
    height: 1130,
    body:
      `<rect x="20" y="20" width="1260" height="680" fill="#eef2e6" stroke="${INK}" stroke-width="5"/>` +
      stroke(river, 20, "#7fb7d6") +
      stroke(road, 18) +
      stroke(road, 9, "#fff") +
      stroke(rail, 6) +
      `<path d="${rail}" fill="none" stroke="${INK}" stroke-width="26" stroke-dasharray="5 34"/>` +
      circle(420, 400, 15, INK) +
      word(396, 392, "City", "end") +
      site(230, 440, 1, true) +
      site(600, 300, 2, true) +
      site(720, 630, 3, false) +
      site(1110, 390, 4, false) +
      site(1010, 150, 5, true) +
      // Key.
      box(50, 740, 60, 60, "#e9b949") +
      word(134, 787, "Surface mine", "start") +
      circle(80, 868, 32, "#fff") +
      word(134, 885, "Underground mine", "start") +
      stroke("M740 770 H840", 18) +
      stroke("M740 770 H840", 9, "#fff") +
      word(870, 787, "Highway", "start") +
      stroke("M740 868 H840", 6) +
      `<path d="M740 868 H840" stroke="${INK}" stroke-width="26" stroke-dasharray="5 26" stroke-dashoffset="-12"/>` +
      word(870, 885, "Railroad", "start") +
      stroke("M740 966 H840", 20, "#7fb7d6") +
      word(870, 983, "River", "start") +
      word(50, 983, "1 limestone, 2 gravel,", "start") +
      word(50, 1043, "3 salt, 4 copper, 5 sand", "start"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "mine-shaft-ramp-air": mineSection,
  "sample-mine-map": mineMap,
};
