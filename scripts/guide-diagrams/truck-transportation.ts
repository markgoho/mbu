import { INK, text, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import { truckNoZones } from "./shared/road";

/** The main boxes of a bill of lading, with what each one tells the driver. */
function billOfLading(): Diagram {
  const [w, h] = [1000, 1210];
  const box = (
    x: number,
    y: number,
    wide: number,
    tall: number,
    title: string,
    lines: string[],
  ) =>
    `<rect x="${x}" y="${y}" width="${wide}" height="${tall}" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
    text(x + 22, y + 52, title, { size: 44, weight: 700, anchor: "start" }) +
    lines
      .map((s, i) =>
        text(x + 22, y + 108 + i * 52, s, { size: 42, anchor: "start" }),
      )
      .join("");
  const body =
    `<rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="#f2efe2" stroke="${INK}" stroke-width="6"/>` +
    text(w / 2, 88, "BILL OF LADING", { size: 60, weight: 700 }) +
    box(50, 130, 440, 240, "Shipper (from)", [
      "Oak Street Tools",
      "Dayton, Ohio",
    ]) +
    box(510, 130, 440, 240, "Consignee (to)", [
      "Lakeside Hardware",
      "Erie, Pa.",
    ]) +
    box(50, 390, 580, 240, "Goods", ["1 pallet, 12 cartons", "hand tools"]) +
    box(650, 390, 300, 240, "Weight", ["500 lb"]) +
    box(50, 650, 900, 180, "Freight charges", ["Paid by: shipper (prepaid)"]) +
    box(50, 850, 440, 300, "Shipper signs", ["", ""]) +
    box(510, 850, 440, 300, "Driver signs", ["", ""]) +
    `<path d="M80 1050 H460 M540 1050 H920" stroke="${INK}" stroke-width="4"/>` +
    text(80, 1105, "Date", { size: 42, anchor: "start" }) +
    text(540, 1105, "Date", { size: 42, anchor: "start" });
  return { width: w, height: h, body };
}

/** A palletized load, ready for a forklift. */
function palletLoad(): Diagram {
  const [x, y, s] = [330, 150, 110];
  const cartons = Array.from({ length: 5 }, (_, row) =>
    Array.from(
      { length: 4 },
      (_, col) =>
        `<rect x="${x + col * s}" y="${y + row * s}" width="${s}" height="${s}" fill="#d8b487" stroke="${INK}" stroke-width="4"/><path d="M${x + col * s} ${y + row * s + 52} h${s}" stroke="#b98f5c" stroke-width="7"/>`,
    ).join(""),
  ).join("");
  const wrap = Array.from(
    { length: 11 },
    (_, i) =>
      `<path d="M${x - 12} ${y + 30 + i * 52} L${x + 4 * s + 12} ${y + 5 + i * 52}" stroke="#5c94b8" stroke-width="5" opacity=".75"/>`,
  ).join("");
  const py = y + 5 * s;
  const post = (px: number) =>
    `<rect x="${px}" y="${y - 8}" width="26" height="${5 * s + 8}" fill="#e9b949" stroke="${INK}" stroke-width="4"/>`;
  const body =
    `<rect x="0" y="${py + 104}" width="1100" height="60" fill="#d9dad6"/><path d="M0 ${py + 104} H1100" stroke="${INK}" stroke-width="5"/>` +
    cartons +
    post(x - 14) +
    post(x + 4 * s - 12) +
    `<rect x="${x + 135}" y="${y + 190}" width="170" height="130" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${x + 155} ${y + 222} h130 M${x + 155} ${y + 250} h95" stroke="${INK}" stroke-width="6"/><path d="M${x + 160} ${y + 302} v-28 m14 28 v-28 m10 28 v-28 m18 28 v-28 m12 28 v-28 m16 28 v-28 m10 28 v-28 m20 28 v-28" stroke="${INK}" stroke-width="6"/>` +
    wrap +
    `<rect x="${x - 25}" y="${py}" width="${4 * s + 50}" height="24" fill="#b98f5c" stroke="${INK}" stroke-width="4"/><rect x="${x - 25}" y="${py + 80}" width="${4 * s + 50}" height="24" fill="#b98f5c" stroke="${INK}" stroke-width="4"/>` +
    [x - 25, x + 190, x + 4 * s - 35]
      .map(
        px =>
          `<rect x="${px}" y="${py + 24}" width="60" height="56" fill="#9a7442" stroke="${INK}" stroke-width="4"/>`,
      )
      .join("") +
    label(20, 90, "Edge", 50, "start") +
    label(20, 146, "guards", 50, "start") +
    pointer(185, 130, x - 2, 230) +
    label(20, 400, "Stretch", 50, "start") +
    label(20, 456, "wrap", 50, "start") +
    pointer(205, 410, x + 50, 428) +
    label(810, 330, "Shipping", 50, "start") +
    label(810, 386, "label", 50, "start") +
    pointer(800, 345, x + 295, 390) +
    label(810, 640, "Pallet", 50, "start") +
    pointer(800, 640, x + 4 * s + 15, py + 12) +
    label(20, 640, "Fork", 50, "start") +
    label(20, 696, "openings", 50, "start") +
    pointer(232, 690, x + 100, py + 52);
  return { width: 1100, height: py + 150, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "truck-no-zones-overhead": truckNoZones,
  "bill-of-lading-boxes": billOfLading,
  "pallet-load-ready": palletLoad,
};
