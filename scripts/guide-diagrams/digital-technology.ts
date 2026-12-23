/** Digital Technology: sampling, the CPU cycle, and codes that scan. */
import { type Diagram, INK, text } from "./draw";
import { box, circle, curvedArrow, stroke } from "./shared/shop";

/** A real QR code for https://merit-badge.university, one digit a square. */
const QR = [
  "11111110101101110111101111111",
  "10000010101111001100101000001",
  "10111010000000001010101011101",
  "10111010101000110101001011101",
  "10111010011110101111001011101",
  "10000010010001011111101000001",
  "11111110101010101010101111111",
  "00000000111000011100000000000",
  "10110111001111010111101001011",
  "11011100111001110011101110001",
  "01010011001001001110110000110",
  "00101000000000001010101010001",
  "01101010001110110101010001100",
  "00001100100000101111101000111",
  "01001111100001011101110010111",
  "11111001110000101010100010010",
  "11000110011110111010110011010",
  "00100101011100101010100101110",
  "10000011010101111110110110100",
  "00101100110001100111001000100",
  "01011010101001101111111111100",
  "00000000101100011110100011111",
  "11111110100100110101101011010",
  "10000010110111110010100011000",
  "10111010000110000100111110101",
  "10111010100010000110110111010",
  "10111010101000000010000100101",
  "10000010011000110010110111010",
  "11111110101110011011110010010",
];

const word = (x: number, y: number, s: string, anchor = "middle", px = 52) =>
  text(x, y, s, { size: px, weight: 600, anchor });

function sampling(): Diagram {
  const [left, middle, height] = [40, 230, 150];
  const step = 76;
  const n = 16;
  const wave = (x: number) =>
    middle -
    height *
      (0.75 * Math.sin((x - left) / 160) + 0.25 * Math.sin((x - left) / 70));
  const curve = (dy: number) =>
    `M${Array.from({ length: 120 }, (_, i) => {
      const x = left + (i * n * step) / 119;
      return `${x.toFixed(1)} ${(wave(x) + dy).toFixed(1)}`;
    }).join(" L")}`;
  const down = 480;
  return {
    width: 1300,
    height: 1000,
    body:
      word(left, 50, "Sound wave", "start") +
      stroke(curve(20), 9, "#2f74b5") +
      Array.from({ length: n }, (_, i) =>
        circle(
          left + (i + 0.5) * step,
          wave(left + (i + 0.5) * step) + 20,
          12,
          "#e9b949",
        ),
      ).join("") +
      word(left, 500, "Samples: one number for each dot", "start") +
      Array.from({ length: n }, (_, i) => {
        const x = left + (i + 0.5) * step;
        const y = wave(x) + down;
        const base = middle + down + 180;
        return `<rect x="${x - step / 2}" y="${y}" width="${step}" height="${base - y}" fill="#dbe7ee" stroke="${INK}" stroke-width="4"/>${circle(x, y, 12, "#e9b949")}`;
      }).join("") +
      stroke(`M${left} ${middle + down + 180} H${left + n * step}`, 6) +
      word(left, 975, "More samples each second follow the wave better", "start", 48),
  };
}

function cpuCycle(): Diagram {
  const step = (x: number, y: number, name: string, what: string) =>
    `<rect x="${x - 215}" y="${y - 90}" width="430" height="180" rx="24" fill="#e4ecf0" stroke="${INK}" stroke-width="5"/>` +
    text(x, y - 8, name, { size: 64, weight: 800 }) +
    text(x, y + 54, what, { size: 46 });
  return {
    width: 1200,
    height: 830,
    body:
      step(600, 130, "1  Fetch", "get the instruction") +
      step(940, 660, "2  Decode", "work out what it is") +
      step(260, 660, "3  Execute", "do it") +
      curvedArrow("M840 170 Q1010 290 984 536") +
      curvedArrow("M704 690 H512") +
      curvedArrow("M216 550 Q190 290 354 176") +
      word(600, 430, "Again and again"),
  };
}

/** The bars of a UPC-A code, one digit a bar's width: 1 is black. */
export function upc(code: string): string {
  const L = [
    "0001101",
    "0011001",
    "0010011",
    "0111101",
    "0100011",
    "0110001",
    "0101111",
    "0111011",
    "0110111",
    "0001011",
  ];
  const digits = [...code].map(Number);
  const sum = digits
    .slice(0, 11)
    .reduce((total, d, i) => total + d * (i % 2 ? 1 : 3), 0);
  if (digits.length !== 12 || (10 - (sum % 10)) % 10 !== digits[11])
    throw new Error(`Not a UPC-A code: ${code}`);
  const left = digits.slice(0, 6).map(d => L[d]!);
  const right = digits
    .slice(6)
    .map(d => L[d]!.replace(/./g, bit => (bit === "1" ? "0" : "1")));
  return `101${left.join("")}01010${right.join("")}101`;
}

function codes(): Diagram {
  const bars = [...upc("012345678905")]
    .map((bit, i) =>
      bit === "1"
        ? `<rect x="${60 + i * 5}" y="120" width="5" height="300" fill="#000"/>`
        : "",
    )
    .join("");
  const s = 15;
  const squares = QR.flatMap((row, y) =>
    [...row].map((bit, x) =>
      bit === "1"
        ? `<rect x="${760 + x * s}" y="${70 + y * s}" width="${s}" height="${s}" fill="#000"/>`
        : "",
    ),
  ).join("");
  return {
    width: 1300,
    height: 760,
    body:
      `<g shape-rendering="crispEdges">${bars}${squares}</g>` +
      word(297, 484, "0 12345 67890 5", "middle", 52) +
      word(297, 590, "Barcode (UPC)", "middle", 58) +
      word(297, 656, "Read across only") +
      word(297, 716, "Holds 12 digits") +
      word(977, 590, "QR code", "middle", 58) +
      word(977, 656, "Read across and down") +
      word(977, 716, "Holds a web address"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "sound-wave-samples": sampling,
  "cpu-three-step-cycle": cpuCycle,
  "upc-and-qr-code": codes,
};
