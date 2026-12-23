import { ARROW, INK, type Diagram } from "./draw";
import {
  arrow,
  at,
  BLUE,
  DEEP,
  JACKET,
  label,
  leader,
  WATER,
  waves,
  WOOD,
} from "./shared/water";

/**
 * A one-sail boat from above. `heading` is degrees from straight upwind, with
 * the wind from the top. `out` is how far the boom is let out, to leeward.
 * The crew sits on the windward side.
 */
function sailboat(
  x: number,
  y: number,
  heading: number,
  out: number,
  o: { flap?: boolean; leeward?: 1 | -1; scale?: number } = {},
): string {
  const s = o.leeward ?? (heading >= 0 ? 1 : -1);
  const r = (out * Math.PI) / 180;
  const mast = [0, -34];
  const end = [s * Math.sin(r) * 104, mast[1] + Math.cos(r) * 104];
  const mid = [(mast[0] + end[0]) / 2, (mast[1] + end[1]) / 2];
  // the sail bellies to leeward
  const belly = [mid[0] + s * Math.cos(r) * 26, mid[1] - Math.sin(r) * 26];
  const sail = o.flap
    ? `M0 -34 q-16 18 0 35 t0 35 t0 34`
    : `M${mast.join(" ")} Q${belly.join(" ")} ${end.join(" ")}`;
  const crew = (dy: number) =>
    `<circle cx="${-s * 20}" cy="${dy}" r="13" fill="${JACKET}" stroke="${INK}" stroke-width="4"/>`;
  return at(
    x,
    y,
    `<path d="M0 -84 Q40 -34 34 70 H-34 Q-40 -34 0 -84 Z" fill="#f4efe2" stroke="${INK}" stroke-width="6"/>` +
      crew(22) +
      crew(52) +
      `<path d="${sail}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="${sail}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-34" r="8" fill="${INK}"/>`,
    heading,
    o.scale ?? 1,
  );
}

const wind = (x: number, y: number) =>
  `<path d="M${x - 26} ${y} H${x + 26} V${y + 70} H${x + 56} L${x} ${y + 130} L${x - 56} ${y + 70} H${x - 26} Z" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>` +
  label(x + 76, y + 68, "Wind", { anchor: "start", size: 54, weight: 700 });

function pointsOfSail(): Diagram {
  const cx = 700;
  const cy = 600;
  const r = 390;
  const spot = (deg: number, radius = r) => {
    const a = (deg * Math.PI) / 180;
    return [cx + Math.sin(a) * radius, cy - Math.cos(a) * radius] as const;
  };
  // place on the circle, heading, how far the boom is out
  const boats: [number, number, number][] = [
    [52, 45, 10],
    [74, 68, 25],
    [98, 90, 45],
    [135, 135, 65],
  ];
  const [lx, ly] = spot(-43, 450);
  const [rx, ry] = spot(43, 450);
  const body =
    `<rect width="1400" height="1130" fill="${WATER}"/>` +
    `<path d="M${cx} ${cy} L${lx} ${ly} Q${cx} ${ly - 100} ${rx} ${ry} Z" fill="#f3d3cb" stroke="${ARROW}" stroke-width="5" stroke-dasharray="16 11"/>` +
    wind(cx, 20) +
    label(cx, 330, "No-go", { size: 54, weight: 700 }) +
    label(cx, 388, "zone", { size: 54, weight: 700 }) +
    boats
      .flatMap(([place, deg, out]) => [
        sailboat(...spot(place), deg, out, { scale: 1.1 }),
        sailboat(...spot(-place), -deg, out, { scale: 1.1 }),
      ])
      .join("") +
    sailboat(cx, cy + r, 180, 85, { scale: 1.1 }) +
    label(1110, 350, "Beating", { anchor: "start", size: 50, weight: 700 }) +
    label(1175, 480, "Close", { anchor: "start", size: 50, weight: 700 }) +
    label(1175, 532, "reach", { anchor: "start", size: 50, weight: 700 }) +
    label(1195, 660, "Beam", { anchor: "start", size: 50, weight: 700 }) +
    label(1195, 712, "reach", { anchor: "start", size: 50, weight: 700 }) +
    label(1080, 910, "Broad reach", {
      anchor: "start",
      size: 50,
      weight: 700,
    }) +
    label(cx + 80, 1020, "Running", { anchor: "start", size: 50, weight: 700 });
  return { width: 1400, height: 1130, body };
}

function tackAndJibe(): Diagram {
  const w = 640;
  const h = 1000;
  const panel = (i: number, name: string, body: string) =>
    at(
      i * w,
      0,
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="${WATER}"/>` +
        label(40, 78, name, { anchor: "start", size: 60, weight: 700 }) +
        wind(400, 24) +
        body,
    );
  const body =
    panel(
      0,
      "Tack",
      sailboat(200, 850, 45, 12) +
        sailboat(400, 580, 0, 0, { flap: true }) +
        sailboat(230, 300, -45, 12) +
        arrow("M288 790 Q370 740 392 690", 13) +
        arrow("M396 482 Q380 420 318 380", 13) +
        label(480, 610, "Bow", { anchor: "start", size: 46 }) +
        leader(478, 590, 408, 508),
    ) +
    panel(
      1,
      "Jibe",
      sailboat(210, 300, 145, 70) +
        sailboat(330, 580, 180, 12) +
        sailboat(210, 850, -145, 70) +
        arrow("M276 384 Q318 430 326 478", 13) +
        arrow("M326 690 Q318 740 276 778", 13) +
        label(450, 500, "Stern", { anchor: "start", size: 46 }) +
        leader(446, 486, 352, 512),
    );
  return { width: w * 2, height: h, body };
}

function parts(): Diagram {
  const name = (
    s: string,
    x: number,
    y: number,
    tx: number,
    ty: number,
    anchor: "start" | "end",
  ) =>
    label(x, y, s, { size: 52, weight: 600, anchor }) +
    leader(x + (anchor === "start" ? -10 : 10), y - 17, tx, ty);
  const body =
    `<rect y="905" width="1500" height="275" fill="${WATER}"/>` +
    // fins, then the hull over them
    `<path d="M690 900 L720 1130 H800 L800 900 Z" fill="${DEEP}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M385 830 L368 1075 H424 L436 850 Z" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>` +
    // sails
    `<path d="M748 130 V740 H400 Q500 400 748 130 Z" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M778 250 L1090 800 Q900 790 790 750 Q800 500 778 250 Z" fill="#dfe9f2" stroke="${INK}" stroke-width="6"/>` +
    `<line x1="764" y1="100" x2="1118" y2="822" stroke="${INK}" stroke-width="5"/>` +
    `<rect x="752" y="90" width="22" height="750" fill="#aab2b5" stroke="${INK}" stroke-width="5"/>` +
    `<rect x="380" y="738" width="376" height="20" fill="#aab2b5" stroke="${INK}" stroke-width="5"/>` +
    // mainsheet from the boom to the hull
    `<path d="M560 758 L548 850" stroke="${INK}" stroke-width="13"/><path d="M560 758 L548 850" stroke="#f2c230" stroke-width="7"/>` +
    // tiller, from the head of the rudder forward over the stern
    `<path d="M408 846 L526 804" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M408 846 L526 804" stroke="${WOOD}" stroke-width="11" stroke-linecap="round"/>` +
    `<path d="M430 838 Q800 860 1130 820 Q1080 930 960 950 H470 Q436 910 430 838 Z" fill="${BLUE}" stroke="${INK}" stroke-width="7"/>` +
    waves(0, 372, 905) +
    waves(1070, 1500, 905) +
    name("Mast", 940, 130, 763, 170, "start") +
    name("Mainsail", 380, 330, 640, 480, "end") +
    name("Jib", 1100, 470, 870, 600, "start") +
    name("Boom", 300, 640, 440, 748, "end") +
    name("Tiller", 250, 760, 470, 808, "end") +
    name("Stern", 250, 870, 438, 868, "end") +
    name("Rudder", 250, 1040, 395, 1020, "end") +
    label(585, 650, "Mainsheet", { size: 52, weight: 600 }) +
    leader(590, 668, 562, 768) +
    name("Centerboard", 900, 1090, 760, 1050, "start") +
    name("Hull", 1160, 1000, 960, 905, "start") +
    name("Bow", 1240, 800, 1118, 832, "start");
  return { width: 1500, height: 1180, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "points-of-sail-drawn": pointsOfSail,
  "tack-and-jibe": tackAndJibe,
  "sailboat-parts-drawn": parts,
};
