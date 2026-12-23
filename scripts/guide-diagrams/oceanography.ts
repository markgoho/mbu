import {
  INK,
  PANTS,
  SHIRT,
  SKIN,
  arrow,
  limb,
  shape,
  text,
  type Diagram,
} from "./draw";

const HALO = `paint-order="stroke" stroke="#fff" stroke-width="12" stroke-linejoin="round"`;
const label = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => text(x, y, s, { size, weight: 700, anchor, fill });
const plain = (x: number, y: number, s: string, size = 46, anchor = "middle") =>
  text(x, y, s, { size, anchor });
const halo = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => label(x, y, s, size, anchor, fill).replace("<text ", `<text ${HALO} `);
const draw = (d: string, color = INK, w = 6, more = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  more = "",
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const circle = (x: number, y: number, r: number, fill: string, more = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const lead = (x1: number, y1: number, x2: number, y2: number) =>
  draw(`M${x1} ${y1}L${x2} ${y2}`, INK, 5) + circle(x2, y2, 9, INK);
const EDGE = `stroke="${INK}" stroke-width="5"`;
const WATER = "#a9d6ea";
const SAND = "#ead6a0";

/** Waves get closer together and taller as the bottom rises, then break. */
function breakers(): Diagram {
  const level = 330;
  const points: [number, number][] = [
    [0, 24],
    [130, -26],
    [290, 24],
    [450, -28],
    [595, 26],
    [730, -44],
    [835, 30],
    [920, -80],
    [985, 30],
  ];
  let d = `M0 ${level + 24}`;
  for (let i = 1; i < points.length; i++) {
    const [a, c] = [points[i - 1]!, points[i]!];
    const m = (a[0] + c[0]) / 2;
    d += `C${m} ${level + a[1]} ${m} ${level + c[1]} ${c[0]} ${level + c[1]}`;
  }
  // The last wave curls over toward the beach.
  d +=
    "C1010 340 1020 220 1080 204C1140 196 1168 236 1160 280C1140 246 1100 250 1096 290C1094 330 1130 352 1180 352L1290 350V760H0Z";
  let b =
    shape(d, WATER) +
    shape("M0 730C300 720 620 640 860 520S1140 372 1400 300V760H0Z", SAND);
  const y = level - 98;
  b +=
    draw(`M130 ${level - 50}V${y - 20}M450 ${level - 50}V${y - 20}`, INK, 5) +
    draw(
      `M146 ${y}H434M168 ${y - 14}L146 ${y}L168 ${y + 14}M412 ${y - 14}L434 ${y}L412 ${y + 14}`,
      INK,
      6,
    );
  b +=
    label(290, y - 30, "wavelength", 50) +
    label(820, 190, "closer, taller", 50) +
    label(1130, 160, "breaks", 50);
  b += arrow(40, 70, 240, 70, 20) + label(290, 88, "toward shore", 50, "start");
  b +=
    label(60, 560, "deep: base", 48, "start") +
    label(60, 616, "moves freely", 48, "start");
  b += halo(760, 660, "shallow: bottom slows it", 48, "start");
  return { width: 1400, height: 760, body: b };
}

/** A typical warm-ocean profile: a mixed layer, a thermocline, then cold. */
function ctd(): Diagram {
  let b =
    rect(0, 200, 700, 800, WATER) +
    rect(0, 560, 700, 440, "#7fb6d3") +
    rect(0, 780, 700, 220, "#5a93b5");
  b +=
    shape("M60 130H470L430 236H110Z", "#c9573f") +
    rect(130, 50, 130, 80, "#fff", EDGE) +
    rect(150, 70, 30, 30, "#a9d3ea") +
    rect(205, 70, 30, 30, "#a9d3ea");
  b += draw("M400 130V50L540 40V80", INK, 10) + draw("M540 80V700", INK, 5);
  b += rect(480, 700, 120, 190, "none", `stroke="${INK}" stroke-width="8"`);
  for (const x of [492, 520, 548, 576])
    b += rect(x, 716, 16, 110, "#e6e9ea", `stroke="${INK}" stroke-width="3"`);
  b += rect(498, 842, 84, 32, "#f0b84a", EDGE);
  b +=
    halo(510, 420, "cable", 50, "end") +
    halo(436, 776, "water bottles", 48, "end") +
    draw("M450 760H490", INK, 5) +
    halo(436, 876, "sensors", 48, "end") +
    draw("M450 860H494", INK, 5);
  b +=
    rect(780, 200, 520, 800, "#fff", EDGE) +
    draw(
      "M1240 200V330C1240 460 960 480 900 620S852 860 846 1000",
      "#d9583b",
      12,
    );
  b +=
    label(1040, 60, "Temperature", 54) +
    plain(800, 170, "cold", 48, "start") +
    plain(1290, 170, "warm", 48, "end");
  b +=
    label(1210, 300, "warm top", 48, "end") +
    label(1050, 580, "cools fast", 48, "start") +
    label(920, 880, "cold, steady", 48, "start");
  b += arrow(740, 330, 740, 960, 14) + halo(770, 300, "deeper", 46, "end");
  return { width: 1320, height: 1010, body: b };
}

/** Each wave carries sand up at an angle, and it drains straight back down. */
function fromAbove(): string {
  let b =
    rect(0, 0, 1400, 300, SAND) +
    rect(0, 300, 1400, 420, WATER) +
    rect(0, 200, 1400, 100, "#d6bd82");
  b += `<clipPath id="sea"><rect x="0" y="300" width="1400" height="420"/></clipPath><g clip-path="url(#sea)">`;
  // Crests lie at right angles to the way the waves travel.
  for (let i = -5; i < 6; i++)
    b += draw(
      `M${i * 260} 300L${i * 260 + 1200} 780`,
      "#fff",
      8,
      `opacity="0.75"`,
    );
  b +=
    "</g>" +
    rect(250, 610, 900, 60, "#d9c999", `rx="30"`) +
    label(700, 656, "offshore bar", 48);
  let d = "M130 330";
  for (let i = 0; i < 5; i++) d += `L${270 + i * 190} 190V330`;
  b += draw(d, "#b3402a", 10);
  for (let i = 0; i < 6; i++)
    b += circle(i ? 80 + i * 190 : 130, 330, 14, "#7a4a21");
  b +=
    label(40, 100, "sand moves along", 50, "start") +
    arrow(510, 82, 1100, 82, 26) +
    label(1360, 160, "beach", 50, "end");
  b +=
    halo(1360, 420, "littoral current", 48, "end") +
    arrow(1000, 470, 1350, 470, 22);
  b +=
    arrow(150, 580, 214, 420, 22) +
    halo(250, 520, "waves arrive at an angle", 48, "start");
  return b;
}

/** The six features the page asks a model to show. */
function fromSide(): string {
  let b = rect(640, 330, 760, 290, "#dcedf5") + rect(860, 420, 540, 200, WATER);
  b += shape(
    "M0 130H210L236 296C330 300 370 262 430 268S560 310 640 330L720 396H880L960 470C1020 520 1060 440 1130 446S1220 540 1400 560V620H0Z",
    SAND,
  );
  b +=
    draw("M640 330H1400", "#2f74b5", 6, `stroke-dasharray="20 14"`) +
    draw("M890 420H1400", "#2f74b5", 7);
  b +=
    label(110, 90, "cliff", 50) +
    label(430, 220, "berm", 50) +
    label(1390, 306, "high waterline", 48, "end") +
    label(1390, 396, "low waterline", 48, "end");
  b +=
    lead(700, 480, 790, 402) +
    halo(520, 526, "low-tide terrace", 48) +
    lead(1120, 540, 1130, 456) +
    halo(1060, 590, "offshore bar", 48);
  return b;
}

function littoral(): Diagram {
  const b =
    label(20, 54, "From above", 54, "start") +
    `<g transform="translate(0 80)">${fromAbove()}</g>` +
    label(20, 872, "From the side", 54, "start") +
    `<g transform="translate(0 890)">${fromSide()}</g>`;
  return { width: 1400, height: 1510, body: b };
}

function plankton(): Diagram {
  const GREEN = "#b9d58c";
  // Copepod: one eye, long antennae, forked tail.
  let b =
    `<g transform="translate(230 300)">` +
    draw(
      "M-20 -150C-90 -190 -160 -150 -200 -60M20 -150C90 -190 160 -150 200 -60M-60 -10L-100 40M60 -10L100 40M-56 24L-90 76M56 24L90 76",
      INK,
      7,
    );
  b +=
    shape(
      "M0 -180C70 -170 80 -60 56 40C44 90 20 110 0 112C-20 110 -44 90 -56 40C-80 -60 -70 -170 0 -180Z",
      "#f0c6a4",
    ) + draw("M-64 -40H64M-60 0H60M-52 44H52", INK, 4);
  b +=
    shape("M-18 110H18L14 200H-14Z", "#f0c6a4") +
    draw("M-8 200L-46 262M8 200L46 262M-6 200L-20 270M6 200L20 270", INK, 6) +
    circle(0, -138, 15, "#b3261e") +
    "</g>";
  // Diatoms: a chain of glass boxes, and a round one with spokes.
  b += `<g transform="translate(700 300)">`;
  for (let i = 0; i < 4; i++)
    b +=
      rect(-150 + i * 76, -150, 68, 90, GREEN, `rx="14" ${EDGE}`) +
      circle(-128 + i * 76, -118, 9, "#5d7f35") +
      circle(-104 + i * 76, -92, 9, "#5d7f35");
  b +=
    circle(0, 90, 110, GREEN, EDGE) +
    circle(0, 90, 90, "none", `stroke="${INK}" stroke-width="4"`);
  for (let i = 0; i < 24; i++)
    b += `<path d="M0 -26V-84" transform="translate(0 90) rotate(${i * 15})" stroke="#5d7f35" stroke-width="4"/>`;
  b += "</g>";
  // Ceratium: one long horn up, two down, and a groove around the middle.
  b +=
    `<g transform="translate(1170 300)">` +
    shape(
      "M-14 -200L14 -200C18 -120 40 -60 84 -20C96 10 90 34 80 50C100 110 96 160 76 200C66 150 50 110 24 84H-20C-50 110 -70 150 -92 178C-104 130 -100 90 -84 50C-94 30 -96 6 -84 -20C-40 -60 -18 -120 -14 -200Z",
      "#dcc98a",
    ) +
    draw("M-88 4C-30 30 30 30 90 4M-88 26C-30 52 30 52 90 26", INK, 5) +
    "</g>";
  b +=
    label(230, 640, "Copepod", 54) +
    plain(230, 700, "tiny animal", 48) +
    label(700, 640, "Diatoms", 54) +
    plain(700, 700, "glassy shells", 48) +
    label(1170, 640, "Dinoflagellate", 54) +
    plain(1170, 700, "horns, a groove", 48);
  return { width: 1400, height: 730, body: b };
}

function secchi(): Diagram {
  let b =
    rect(0, 0, 1300, 480, "#eef6fa") +
    rect(0, 480, 1300, 560, "#9fcbd6") +
    rect(0, 700, 1300, 340, "#6fa3a8") +
    rect(0, 850, 1300, 190, "#4f8288");
  b +=
    rect(60, 440, 30, 600, "#8a6438", EDGE) +
    rect(400, 440, 30, 600, "#8a6438", EDGE) +
    rect(0, 400, 500, 40, "#b98d57", EDGE);
  // Kneeling on the dock in a life jacket, looking straight down the line.
  b +=
    limb(
      [
        [262, 330],
        [400, 356],
      ],
      56,
      PANTS,
    ) +
    limb(
      [
        [400, 366],
        [250, 384],
      ],
      40,
      PANTS,
    );
  b +=
    shape(
      "M218 336C206 250 236 190 300 172L372 196C374 250 340 316 320 344Z",
      "#e8722c",
    ) + draw("M228 280L352 256", INK, 7);
  b +=
    circle(392, 130, 58, SKIN, EDGE) +
    shape(
      "M340 136C330 70 380 56 420 72C446 84 452 104 450 112C410 100 380 110 366 150Z",
      "#4a3423",
    ) +
    circle(428, 146, 7, INK);
  b +=
    limb(
      [
        [326, 216],
        [430, 276],
        [556, 300],
      ],
      36,
      SHIRT,
    ) + circle(570, 304, 22, SKIN, EDGE);
  b += draw("M570 304V760", INK, 6);
  for (let y = 360; y < 740; y += 60) b += rect(556, y, 28, 14, "#c8322b");
  b += `<g transform="translate(570 780)"><ellipse rx="118" ry="34" fill="#fff" ${EDGE}/><path d="M0 0L0 -34A118 34 0 0 1 118 0ZM0 0L0 34A118 34 0 0 1 -118 0Z" fill="${INK}"/></g>`;
  b +=
    label(660, 250, "life jacket", 50, "start") +
    lead(650, 234, 292, 236) +
    label(680, 386, "marks on the line", 50, "start") +
    lead(670, 370, 588, 367) +
    halo(680, 540, "read depth at the surface", 48, "start") +
    lead(670, 524, 584, 484);
  b +=
    halo(740, 766, "lower it until it", 50, "start") +
    halo(740, 826, "just disappears", 50, "start");
  return { width: 1300, height: 1040, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "ctd-and-temperature-profile": ctd,
  "breaker-builds-and-breaks": breakers,
  "three-common-plankton": plankton,
  "secchi-disk-from-dock": secchi,
  "littoral-drift-and-beach-shape": littoral,
};
