import { INK, type Diagram } from "./draw";
import { big, lead, LEAF, leaf, move, path, stroke } from "./shared/field";

const start = "start";
const WATER = "#a9d2e8";

function compostLayers(): Diagram {
  let b = "";
  const layers = [
    ["#b88a57", "Browns: dry leaves"],
    ["#8fb35e", "Greens: scraps, grass"],
    ["#b88a57", "Browns"],
    ["#8fb35e", "Greens"],
    ["#b88a57", "Browns: twigs"],
  ] as const;
  layers.forEach(([fill, name], i) => {
    const y = 90 + i * 140;
    b += path(
      `M190 ${y + 12} Q400 ${y - 16} 640 ${y + 8} T1010 ${y} V${y + 160} H190 Z`,
      fill,
    );
    for (let k = 0; k < 9; k++) {
      const x = 240 + k * 88 + (i % 2) * 20;
      b +=
        i % 2
          ? stroke(
              `M${x} ${y + 46} l10 -20 M${x + 12} ${y + 50} l20 -16`,
              "#4f6f35",
              7,
            )
          : stroke(`M${x} ${y + 40} l34 -10`, "#6b4a30", 8);
    }
    b += big(600, y + 104, name, "middle", 54);
  });
  b +=
    path("M190 790 H1010 V930 H190 Z", "#4a3626") +
    big(600, 880, "Finished compost", "middle", 54, "#fff");
  // slatted sides, with gaps that let air in
  for (const x of [130, 1010]) {
    b += path(`M${x} 50 H${x + 60} V950 H${x} Z`, "#fff");
    for (let y = 60; y < 930; y += 100)
      b += path(`M${x} ${y} H${x + 60} V${y + 64} H${x} Z`, "#cdb489");
  }
  const air = (x1: number, x2: number, y: number) =>
    `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#2c6ea3" stroke-width="14"/><path d="M${x2} ${y - 26} L${x2 + (x2 > x1 ? 38 : -38)} ${y} L${x2} ${y + 26} Z" fill="#2c6ea3"/>`;
  for (const y of [242, 642]) b += air(10, 80, y) + air(1190, 1120, y);
  b +=
    big(60, 210, "Air", "middle", 48, "#2c5478") +
    big(1140, 210, "Air", "middle", 48, "#2c5478");
  return { width: 1200, height: 980, body: b };
}

function bucketHydroponics(): Diagram {
  let b = "";
  const cx = 600;
  // bucket, cut away
  b += path("M340 420 H860 L820 1090 H380 Z", "#dfe3e2", 9);
  b += path("M352 610 H848 L814 1080 H386 Z", WATER, 4);
  b += path("M316 372 H884 V424 H316 Z", "#8b9698");
  // net pot through the lid
  b += path(
    `M${cx - 120} 366 H${cx + 120} L${cx + 84} 620 H${cx - 84} Z`,
    "#4d5658",
  );
  for (let y = 400; y < 610; y += 42)
    for (let x = cx - 60; x <= cx + 60; x += 40)
      b += `<circle cx="${x + (((y - 400) / 42) % 2) * 14 - 7}" cy="${y}" r="17" fill="#c98556" stroke="${INK}" stroke-width="3"/>`;
  for (const [dx, l] of [
    [-64, 250],
    [-34, 320],
    [-6, 350],
    [24, 330],
    [60, 260],
  ] as const)
    b +=
      stroke(
        `M${cx + dx * 0.8} 616 C${cx + dx * 1.3} ${680} ${cx + dx * 0.7} ${740} ${cx + dx * 1.7} ${590 + l}`,
        "#fff",
        15,
      ) +
      stroke(
        `M${cx + dx * 0.8} 616 C${cx + dx * 1.3} ${680} ${cx + dx * 0.7} ${740} ${cx + dx * 1.7} ${590 + l}`,
        "#9b7d4f",
        7,
      );
  // lettuce
  for (const turn of [-72, 72, -44, 44, -16, 16])
    b += move(
      cx,
      372,
      leaf("smooth", 250, Math.abs(turn) < 30 ? "#a6c878" : LEAF),
      1,
      turn,
    );
  // air: pump outside, tube through the lid, stone at the bottom
  const tube =
    "M1080 372 V330 Q1080 290 1040 290 H820 Q790 290 790 330 V1040 H690";
  b += stroke(tube, INK, 21) + stroke(tube, "#fff", 12);
  b += path("M570 1020 H700 V1066 H570 Z", "#77706a");
  for (const [x, y] of [
    [590, 990],
    [640, 960],
    [680, 985],
    [735, 900],
    [700, 830],
    [460, 930],
    [750, 760],
  ] as const)
    b += `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  // the pump stands above the water, so water cannot run back into it
  b += path(
    "M930 460 H1240 V486 H930 Z M940 486 V1130 H966 V486 M1204 486 V1130 H1230 V486",
    "#cdb489",
  );
  b += path("M1000 372 H1170 V460 H1000 Z", "#e9b949");
  b += `<line x1="1000" y1="236" x2="880" y2="236" stroke="#b4472e" stroke-width="13" marker-end="url(#head)"/>`;
  b += big(950, 200, "Air", "middle", 50);
  b += big(1085, 552, "Air pump", "middle", 50);
  const left = (y: number, s: string, to: [number, number]) =>
    big(290, y, s, "end", 50) + lead([302, y - 16], to);
  b += left(300, "Lid", [350, 396]);
  b += left(480, "Clay pellets", [540, 470]);
  b += left(570, "Net pot", [506, 540]);
  b += left(690, "Roots", [556, 760]);
  b += left(860, "Nutrient", [420, 880]) + big(290, 916, "water", "end", 50);
  b += left(1080, "Air stone", [600, 1044]);
  return { width: 1260, height: 1160, body: b };
}

/** Plants by depth, in a tub with a shelf. All three grow wild in the U.S. */
function waterGardenZones(): Diagram {
  let b = "";
  b += path("M150 330 H1250 L1190 980 H210 Z", "#c9c5ba", 9);
  b += path("M172 380 H1228 L1176 960 H226 Z", WATER, 4);
  b += path("M214 890 H1182 L1176 960 H226 Z", "#b98d5e", 4);
  // the shelf
  b += path("M880 600 H1206 L1190 780 H880 Z", "#c9c5ba");
  // duckweed
  for (let i = 0; i < 13; i++) {
    const x = 270 + i * 32;
    b +=
      stroke(`M${x} 384 V${412 + (i % 3) * 8}`, "#5a7a3a", 4) +
      `<ellipse cx="${x}" cy="378" rx="17" ry="9" fill="${LEAF}" stroke="${INK}" stroke-width="3"/>`;
  }
  // hornwort: whorls of fine leaves up a stem
  for (const [x, h] of [
    [340, 340],
    [470, 390],
    [600, 310],
  ] as const) {
    b += stroke(`M${x} 850 V${850 - h}`, "#4f7337", 9);
    for (let y = 836; y > 850 - h; y -= 32)
      b += stroke(
        `M${x} ${y} l-46 -24 M${x} ${y} l46 -24 M${x} ${y} l-24 -34 M${x} ${y} l24 -34`,
        "#5f8a42",
        6,
      );
  }
  // pickerelweed in a pot on the shelf
  b += path("M960 500 H1140 L1122 600 H978 Z", "#b5653f");
  const heart =
    "M0 0 C-30 -40 -70 -96 -52 -136 C-40 -158 -12 -152 0 -132 C12 -152 40 -158 52 -136 C70 -96 30 -40 0 0 Z";
  for (const [dx, h, turn] of [
    [-60, 270, 168],
    [62, 280, 192],
    [-20, 200, 172],
  ] as const) {
    b +=
      stroke(`M${1050 + dx * 0.3} 500 L${1050 + dx} ${500 - h}`, INK, 15) +
      stroke(`M${1050 + dx * 0.3} 500 L${1050 + dx} ${500 - h}`, "#6f9a4c", 8);
    b += move(1050 + dx, 500 - h - 128, path(heart, LEAF), 1, turn);
  }
  b +=
    stroke("M1064 500 L1080 100", INK, 15) +
    stroke("M1064 500 L1080 100", "#6f9a4c", 8);
  for (let i = 0; i < 9; i++)
    for (const s of [-1, 1])
      b += `<circle cx="${1080 + s * 13}" cy="${40 + i * 15}" r="12" fill="#7d74c4" stroke="${INK}" stroke-width="3"/>`;
  b +=
    big(40, 90, "Floating:", start, 52) +
    big(40, 152, "duckweed", start, 52) +
    lead([170, 172], [360, 372]);
  b +=
    big(1190, 220, "Edge:", start, 52) +
    big(1190, 282, "pickerelweed", start, 52) +
    lead([1178, 236], [1118, 226]);
  b +=
    big(620, 1060, "Underwater: hornwort", "middle", 52) +
    lead([540, 1012], [478, 760]);
  b += big(1040, 705, "Shelf", "middle", 50);
  return { width: 1530, height: 1090, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "compost-layers": compostLayers,
  "bucket-hydroponics": bucketHydroponics,
  "water-garden-zones": waterGardenZones,
};
