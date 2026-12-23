import { arrow, DARK, INK, LIGHT, MARK, text, type Diagram } from "./draw";

function healthFairFlow(): Diagram {
  const bold = { size: 52, weight: 700 } as const;
  const zone = (x: number, y: number, name: string, fill = LIGHT) =>
    `<rect x="${x}" y="${y}" width="340" height="230" rx="14" fill="${fill}" stroke="${INK}" stroke-width="5"/>` +
    text(x + 170, y + 66, name, bold);
  const table = (x: number, y: number, w = 100) =>
    `<rect x="${x}" y="${y}" width="${w}" height="44" rx="6" fill="#c89b62" stroke="${INK}" stroke-width="4"/>`;
  const chair = (x: number, y: number) =>
    `<rect x="${x}" y="${y}" width="40" height="40" rx="8" fill="${DARK}" stroke="${INK}" stroke-width="4"/>`;
  let body = "";
  body += zone(20, 120, "Check-in") + table(100, 250, 180);
  body += zone(450, 120, "Waiting");
  for (const y of [220, 280])
    for (const x of [500, 570, 640, 710]) body += chair(x, y);
  body += zone(880, 120, "Screening");
  for (const x of [915, 1085]) body += table(x, 240) + chair(x + 30, 294);
  // privacy: a curtain closes the open side
  body += zone(880, 480, "Privacy") + table(930, 610) + chair(1080, 612);
  body += `<path d="M868 495 q-16 12 0 25 t0 25 t0 25 t0 25 t0 25 t0 25 t0 25 t0 25" fill="none" stroke="${INK}" stroke-width="7"/>`;
  body += zone(20, 480, "Help desk", MARK) + table(100, 610, 180);
  body += text(190, 50, "Enter", bold) + arrow(190, 64, 190, 104, 13);
  body += arrow(368, 235, 428, 235, 14) + arrow(798, 235, 858, 235, 14);
  body += arrow(1050, 360, 1050, 456, 14);
  body += arrow(850, 595, 700, 595, 14) + text(610, 613, "Exit", bold);
  return { width: 1240, height: 730, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "health-fair-visitor-flow": healthFairFlow,
};
