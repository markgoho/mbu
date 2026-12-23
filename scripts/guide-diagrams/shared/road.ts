import { INK } from "../draw";
import { at, label, pointer } from "./figure";

export const ROAD = "#d9dad6";
export const GRASS = "#c3d1ab";
export const YELLOW = "#d9a400";
const BODY = "#a9b7c0";
export const HIDDEN = "#f1b6a3";

/** Stripes for the places a driver can't see. Needed once in a drawing. */
export const hatch = `<defs><pattern id="hidden" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="${HIDDEN}"/><path d="M0 0 V22" stroke="#b4472e" stroke-width="7"/></pattern></defs>`;

export const zone = (d: string) =>
  `<path d="${d}" fill="url(#hidden)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;

/** A car from above, pointing up: 6 by 15 feet, 10 px to a foot. */
export const carAbove = (fill = BODY) =>
  `<rect x="-30" y="-75" width="60" height="150" rx="18" fill="${fill}" stroke="${INK}" stroke-width="4"/>
  <path d="M-23 -30 Q0 -42 23 -30 L19 -12 L-19 -12 Z M-20 48 L20 48 L23 60 Q0 66 -23 60 Z" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <path d="M-30 -14 l-9 3 v7 l9 -1 Z M30 -14 l9 3 v7 l-9 -1 Z" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;

/** A tractor-trailer from above, pointing up: 8.5 by 70 feet, front at y = 0. */
const truckAbove = `<rect x="-42" y="160" width="84" height="540" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M-42 230 H42 M-42 300 H42 M-42 370 H42 M-42 440 H42 M-42 510 H42 M-42 580 H42 M-42 650 H42" stroke="#c9cec7" stroke-width="3"/>
  <rect x="-20" y="135" width="40" height="40" fill="#777" stroke="${INK}" stroke-width="4"/>
  <path d="M-34 60 Q-34 0 0 0 Q34 0 34 60 Z" fill="${BODY}" stroke="${INK}" stroke-width="5"/>
  <rect x="-42" y="56" width="84" height="84" rx="10" fill="${BODY}" stroke="${INK}" stroke-width="5"/>
  <path d="M-34 66 Q0 54 34 66 L30 86 L-30 86 Z" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <path d="M-42 66 l-15 5 v14 l15 -3 Z M42 66 l15 5 v14 l-15 -3 Z" fill="${BODY}" stroke="${INK}" stroke-width="3"/>`;

/** The four no-zones around a truck. 10 px to a foot, lanes 12 feet wide. */
export function truckNoZones() {
  const [w, h, left] = [1100, 1420, 330];
  const lane = (n: number) => left + n * 120;
  const x = lane(1) + 60;
  const top = 270;
  const body =
    hatch +
    `<rect x="${left}" width="480" height="${h}" fill="${ROAD}"/>
    <path d="M${left} 0 V${h} M${lane(4)} 0 V${h}" stroke="${INK}" stroke-width="6"/>
    <path d="M${lane(1)} 0 V${h} M${lane(2)} 0 V${h} M${lane(3)} 0 V${h}" stroke="#fff" stroke-width="7" stroke-dasharray="60 50"/>` +
    zone(`M${x - 52} ${top} V${top - 200} H${x + 52} V${top} Z`) +
    zone(`M${x - 52} ${top + 700} V${top + 1000} H${x + 52} V${top + 700} Z`) +
    zone(
      `M${x - 44} ${top + 90} L${lane(0) + 6} ${top + 160} V${top + 470} H${x - 44} Z`,
    ) +
    zone(
      `M${x + 44} ${top + 40} L${lane(4) - 6} ${top + 230} V${top + 700} H${x + 44} Z`,
    ) +
    at(x, top, truckAbove) +
    label(20, 120, "Front", 54, "start", 700) +
    label(20, 180, "20 ft", 54, "start") +
    pointer(170, 145, x - 20, 150) +
    label(20, 560, "Left side", 54, "start", 700) +
    label(20, 620, "1 lane", 54, "start") +
    pointer(262, 575, lane(0) + 55, 600) +
    label(840, 560, "Right side", 54, "start", 700) +
    label(840, 620, "2 lanes", 54, "start") +
    pointer(828, 575, lane(3) + 50, 640) +
    label(20, 1120, "Behind", 54, "start", 700) +
    label(20, 1180, "30 ft", 54, "start") +
    pointer(215, 1125, x - 20, 1130);
  return { width: w, height: h, body };
}
