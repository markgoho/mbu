/** A person at a desk from the side, with the positions that prevent strain. */
import { type Diagram, INK, text } from "../draw";
import { box, circle, dashed, size, stroke } from "./shop";

export function deskPosture(): Diagram {
  const word = (x: number, y: number, s: string, anchor = "start") =>
    text(x, y, s, { size: 50, weight: 600, anchor });
  const limb = (d: string, width: number, color: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const [SKIN, SHIRT, PANTS] = ["#d9a07a", "#5fa08d", "#4b5f7d"];
  return {
    width: 1300,
    height: 980,
    body:
      stroke("M260 900 H1280", 6) +
      // Chair.
      stroke("M470 660 V850 M390 880 L470 846 L550 880", 20, "#7d868a") +
      box(370, 636, 230, 36, "#aab2b5", 14) +
      box(368, 340, 36, 290, "#aab2b5", 14) +
      // Person.
      limb("M456 590 H680 V850", 64, PANTS) +
      `<path d="M644 896 V862 H716 Q770 868 772 896 Z" fill="#e9b949" stroke="${INK}" stroke-width="5"/>` +
      limb("M462 340 V580", 84, SHIRT) +
      limb("M474 260 V290", 34, SKIN) +
      circle(484, 206, 66, SKIN) +
      `<path d="M430 246 Q392 130 484 134 Q548 134 552 178 Q500 172 470 186 Q462 220 430 246 Z" fill="#4a3426" stroke="${INK}" stroke-width="5"/>` +
      circle(530, 200, 6, INK) +
      limb("M474 350 V508 H716", 36, SKIN) +
      limb("M474 350 V420", 46, SHIRT) +
      // Desk, keyboard and screen.
      box(700, 540, 500, 24, "#cdb489") +
      box(1150, 564, 26, 336, "#cdb489") +
      box(696, 526, 120, 14, "#7d868a") +
      box(1010, 196, 30, 230, "#51626f", 6) +
      stroke("M1040 330 H1060 V530 M1010 532 H1100", 16, "#7d868a") +
      // What to check.
      dashed("M548 198 H1004", "#2f74b5", 6) +
      word(600, 76, "Top of screen at") +
      word(600, 136, "or just below eye level") +
      size(560, 270, 1004, 270) +
      word(782, 336, "20 to 40 inches", "middle") +
      word(20, 440, "Back") +
      word(20, 498, "supported") +
      stroke("M262 470 L362 470", 4) +
      word(20, 620, "Elbows") +
      word(20, 678, "about 90°") +
      stroke("M200 606 L462 520", 4) +
      word(790, 470, "Wrists", "start") +
      word(790, 520, "straight", "start") +
      stroke("M782 470 L722 496", 4) +
      word(800, 780, "Feet flat") +
      stroke("M850 800 L776 880", 4),
  };
}
