/** Cybersecurity: an ethics check, public Wi-Fi, keys and a cipher wheel. */
import { type Diagram, INK, text } from "./draw";
import { deskPosture } from "./shared/desk";
import { arrow, box, circle, dashed, shape, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle", px = 50) =>
  text(x, y, s, { size: px, weight: 600, anchor });

function ethics(): Diagram {
  const ask = (y: number, lines: string[]) =>
    `<rect x="30" y="${y}" width="700" height="180" rx="24" fill="#e4ecf0" stroke="${INK}" stroke-width="5"/>` +
    lines.map((l, i) => word(380, y + 78 + i * 62, l, "middle", 54)).join("");
  const stop = (y: number, answer: string) =>
    arrow(748, y + 90, 930, y + 90) +
    word(836, y + 62, answer) +
    `<path d="M1000 ${y + 14} h90 l60 60 v60 l-60 50 h-90 l-50 -50 v-60 Z" fill="#c8322b" stroke="${INK}" stroke-width="5"/>` +
    text(1050, y + 118, "Stop", { size: 58, weight: 800, fill: "#fff" });
  const next = (y: number, answer: string) =>
    arrow(380, y + 192, 380, y + 264) + word(416, y + 246, answer, "start");
  return {
    width: 1200,
    height: 1130,
    body:
      ask(20, ["Do I have permission?"]).replace('y="98"', 'y="128"') +
      stop(20, "No") +
      next(20, "Yes") +
      ask(300, ["Could it harm someone?"]).replace('y="378"', 'y="408"') +
      stop(300, "Yes") +
      next(300, "No") +
      ask(580, ["Would I do it if my", "family were watching?"]) +
      stop(580, "No") +
      next(580, "Yes") +
      `<rect x="180" y="860" width="400" height="120" rx="60" fill="#cfe3b4" stroke="${INK}" stroke-width="5"/>` +
      word(380, 938, "Go ahead", "middle", 58) +
      word(600, 1080, "Not sure? Stop and ask an adult you trust.", "middle", 52),
  };
}

const laptop = (x: number, y: number) =>
  box(x - 70, y - 90, 140, 92, "#dbe7ee", 8) +
  shape(`M${x - 92} ${y + 4} H${x + 92} L${x + 78} ${y + 26} H${x - 78} Z`, "#aab2b5");

function publicWifi(): Diagram {
  const row = (y: number, title: string, seen: string, safe: boolean) =>
    text(20, y + 50, title, { size: 56, weight: 800, anchor: "start" }) +
    laptop(120, y + 230) +
    word(120, y + 316, "You") +
    (safe
      ? `<path d="M230 ${y + 186} H1010" stroke="${INK}" stroke-width="66"/><path d="M233 ${y + 186} H1007" stroke="#cfe3b4" stroke-width="56"/>`
      : dashed(`M230 ${y + 186} H1010`, INK, 7)) +
    (safe ? word(620, y + 204, "Scrambled", "middle", 48) : "") +
    `<path d="M1060 ${y + 240} a56 56 0 0 1 10 -110 a70 70 0 0 1 124 -4 a58 58 0 0 1 24 114 Z" fill="#e4ecf0" stroke="${INK}" stroke-width="5"/>` +
    word(1140, y + 316, safe ? "VPN server" : "Internet") +
    // Someone else on the same Wi-Fi.
    laptop(540, y + 372) +
    arrow(540, y + (safe ? 226 : 200), 540, y + 270) +
    word(656, y + 342, "Snoop sees", "start") +
    word(656, y + 400, seen, "start", 54);
  return {
    width: 1300,
    height: 920,
    body: row(0, "No protection", "“meet at 7”", false) +
      row(470, "With a VPN", "“x9#Kq!2v”", true),
  };
}

function keys(): Diagram {
  const key = (x: number, y: number, fill: string) =>
    `<path d="M${x} ${y} H${x + 96} v26 M${x + 70} ${y} v22" fill="none" stroke="${INK}" stroke-width="22" stroke-linejoin="round"/><path d="M${x} ${y} H${x + 96} v26 M${x + 70} ${y} v22" fill="none" stroke="${fill}" stroke-width="12"/>` +
    circle(x - 26, y, 32, fill) +
    circle(x - 26, y, 11, "#fff");
  const lock = (x: number, y: number) =>
    `<path d="M${x - 34} ${y} v-34 a34 34 0 0 1 68 0 v34" fill="none" stroke="${INK}" stroke-width="14"/>` +
    box(x - 58, y, 116, 90, "#e9b949", 10) +
    circle(x, y + 40, 12, INK);
  const [GOLD, BLUE, GREEN] = ["#e2b9a6", "#7fb0d8", "#9cc37a"];
  const row = (
    y: number,
    title: string,
    a: [string, string],
    b: [string, string],
  ) =>
    text(20, y + 54, title, { size: 56, weight: 800, anchor: "start" }) +
    key(160, y + 190, a[1]) +
    word(190, y + 296, a[0]) +
    word(190, y + 352, "locks it") +
    arrow(350, y + 190, 520, y + 190) +
    lock(640, y + 160) +
    word(640, y + 330, "Message") +
    arrow(760, y + 190, 930, y + 190) +
    key(1080, y + 190, b[1]) +
    word(1110, y + 296, b[0]) +
    word(1110, y + 352, "opens it");
  return {
    width: 1300,
    height: 850,
    body:
      row(0, "Symmetric: one shared key", ["Shared key", GOLD], ["Same key", GOLD]) +
      stroke("M20 400 H1280", 4, "#c5cac2") +
      row(
        440,
        "Asymmetric: a pair of keys",
        ["Public key", BLUE],
        ["Private key", GREEN],
      ),
  };
}

function cipherWheel(): Diagram {
  const [cx, cy, shift] = [520, 520, 3];
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const ring = (r: number, turn: number, weight: number) =>
    [...alphabet]
      .map((letter, i) => {
        const a = ((i - turn) * 2 * Math.PI) / 26;
        const [x, y] = [cx + r * Math.sin(a), cy - r * Math.cos(a)];
        return `<text transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((a * 180) / Math.PI).toFixed(2)})" y="20" font-size="56" font-weight="${weight}" text-anchor="middle" fill="${INK}">${letter}</text>`;
      })
      .join("");
  const lines = Array.from({ length: 26 }, (_, i) => {
    const a = ((i + 0.5) * 2 * Math.PI) / 26;
    const at = (r: number) =>
      `${(cx + r * Math.sin(a)).toFixed(1)} ${(cy - r * Math.cos(a)).toFixed(1)}`;
    return `M${at(290)} L${at(500)}`;
  }).join(" ");
  return {
    width: 1040,
    height: 1190,
    body:
      circle(cx, cy, 500, "#dbe7ee") +
      circle(cx, cy, 395, "#f6e3ae") +
      stroke(lines, 3, "#8a9388") +
      circle(cx, cy, 290, "#fff") +
      ring(447, 0, 700) +
      ring(342, shift, 700) +
      `<path d="M${cx - 54} ${cy - 496} A500 500 0 0 1 ${cx + 54} ${cy - 496} L${cx + 34} ${cy - 292} A292 292 0 0 0 ${cx - 34} ${cy - 292} Z" fill="none" stroke="#b4472e" stroke-width="10"/>` +
      word(cx, cy - 60, "Outer: message", "middle", 52) +
      word(cx, cy + 6, "Inner: code", "middle", 52) +
      word(cx, cy + 92, "A becomes D", "middle", 52) +
      word(cx, 1140, "SCOUT becomes VFRXW", "middle", 60),
  };
}

function smartHome(): Diagram {
  const devices: [string, string, number, number][] = [
    ["Smart TV", "", 260, 330],
    ["Video", "doorbell", 260, 560],
    ["Game", "console", 260, 790],
    ["Smart", "speaker", 1040, 330],
    ["Smart", "thermostat", 1040, 560],
    ["Phone", "", 1040, 790],
  ];
  return {
    width: 1300,
    height: 960,
    body:
      shape("M40 230 L650 30 L1260 230 V930 H40 Z", "#f7f4ea") +
      devices
        .map(([, , x, y]) =>
          dashed(`M${x < 650 ? x + 170 : x - 170} ${y} L650 560`, "#2f74b5", 8),
        )
        .join("") +
      devices
        .map(
          ([a, b, x, y]) =>
            `<rect x="${x - 170}" y="${y - 85}" width="340" height="170" rx="20" fill="#dbe7ee" stroke="${INK}" stroke-width="5"/>` +
            (b
              ? word(x, y - 10, a, "middle", 54) + word(x, y + 52, b, "middle", 54)
              : word(x, y + 20, a, "middle", 54)),
        )
        .join("") +
      stroke("M590 500 V400 M710 500 V400", 12) +
      `<rect x="540" y="494" width="220" height="132" rx="20" fill="#e9b949" stroke="${INK}" stroke-width="5"/>` +
      text(650, 580, "Router", { size: 58, weight: 800 }),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "desk-posture-from-the-side": deskPosture,
  "one-router-many-devices": smartHome,
  "ethics-three-questions": ethics,
  "public-wifi-with-vpn": publicWifi,
  "one-key-or-two": keys,
  "cipher-wheel-shift-3": cipherWheel,
};
