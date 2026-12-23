import { ARROW, INK, line, type Diagram } from "./draw";
import {
  at,
  big,
  box,
  DARK_STEEL,
  dashed,
  divider,
  PALE_WOOD,
  shape,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";

const LIGHT_WOOD = "#f1e3c3";
const BEVEL = (25 * Math.PI) / 180;

/**
 * From the side, its cutting edge at (0, 0) and its flat back along y = 0.
 * The body hangs below the back, so turning it by the bevel angle lays the
 * bevel flat on a level stone.
 */
const THICK = 42;
const chisel =
  shape(
    "M-470 -6 Q-560 -24 -690 -8 Q-712 21 -690 50 Q-560 66 -470 48 Z",
    "#a9713f",
  ) +
  shape("M-440 -8 L-474 -2 L-474 44 L-440 50 Z", "#d9a441") +
  shape(
    `M0 0 L-440 0 L-440 ${THICK} L${-THICK / Math.tan(BEVEL)} ${THICK} Z`,
    STEEL,
  );

function chiselOnStone(): Diagram {
  const stone = (y: number) =>
    box(330, y, 620, 80, "#8fa9b5", 4) + box(290, y + 80, 700, 34, WOOD, 4);
  // 1. the bevel lies on the stone and the flat back faces up
  let y = 440;
  let body = big(40, 70, "1. Bevel flat on the stone", "start", 56);
  body += stone(y) + at(800, y - 3, 25, chisel);
  const heel = 800 - THICK / Math.sin(BEVEL);
  const reach = 200;
  body += stroke(
    `M${heel - reach} ${y - 3} A${reach} ${reach} 0 0 1 ${heel - reach * Math.cos(BEVEL)} ${y - 3 - reach * Math.sin(BEVEL)}`,
    8,
    ARROW,
  );
  body += big(heel - reach - 25, y - 28, "25°", "end", 56);
  body += big(680, 200, "Back faces up", "start");
  body += line(730, 216, 640, y - 86);
  body += big(860, 370, "Bevel", "start") + line(852, 362, 750, y - 6);
  body += divider(40, 595, 1080, 595);
  // 2. turned over: the back lies flat along the stone
  y = 870;
  body += big(40, 685, "2. Turn it over, back flat", "start", 56);
  body +=
    stone(y) + at(756, y - 3, 0, `<g transform="scale(1 -1)">${chisel}</g>`);
  body += big(860, 790, "Bevel", "start") + line(852, 782, 728, y - 24);
  return { width: 1120, height: 1010, body };
}

function copingSawLine(): Diagram {
  const line1 = "M330 80 C330 250 700 250 700 420 C700 520 760 560 860 560";
  let body = `<defs><pattern id="waste" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="30" height="30" fill="${PALE_WOOD}"/><line x1="0" x2="0" y1="0" y2="30" stroke="#c2a56e" stroke-width="7"/></pattern></defs>`;
  body += box(160, 80, 700, 640, PALE_WOOD);
  body += shape(`${line1} L860 80 Z`, "url(#waste)");
  // the cut runs beside the line, in the waste, as far as the blade
  const cut = "M356 90 C356 226 726 232 726 418";
  body += `<path d="${cut}" fill="none" stroke="${INK}" stroke-width="20"/><path d="M356 74 L356 92 ${cut.slice(8)}" fill="none" stroke="#fff" stroke-width="11"/>`;
  body += `<rect x="717" y="404" width="18" height="36" fill="${ARROW}" stroke="${INK}" stroke-width="4"/>`;
  body += stroke(line1, 7);
  body += box(60, 650, 900, 150, DARK_STEEL, 8);
  body += `<text x="510" y="742" font-size="50" font-weight="700" text-anchor="middle" fill="#fff">Vise</text>`;
  body += big(330, 480, "Keep", "middle", 60);
  body +=
    `<rect x="635" y="118" width="200" height="78" rx="8" fill="#fff"/>` +
    big(735, 178, "Waste", "middle", 60);
  body += big(920, 270, "Saw cut", "start") + line(912, 262, 670, 304);
  body += big(920, 430, "Blade", "start") + line(912, 418, 742, 420);
  body += big(920, 580, "Pencil line", "start") + line(912, 566, 810, 554);
  return { width: 1200, height: 830, body };
}

/** Two boards of a box from above, with a square in the corner. */
function squareCheck(): Diagram {
  const panel = (ox: number, lean: number, label: string) => {
    const [x, y] = [ox + 130, 640];
    let out = box(x - 50, y, 440, 50, WOOD);
    out += at(x, y, lean, box(-50, -480, 50, 480, LIGHT_WOOD));
    out += box(x, y - 330, 46, 330, "#e6eaeb");
    out += box(x + 2, y - 48, 270, 48, DARK_STEEL, 4);
    return out + big(ox + 290, 80, label, "middle", 58);
  };
  let body = panel(0, 0, "Square") + panel(610, -6, "Not square");
  body += divider(600, 30, 600, 720);
  body += big(300, 400, "No gap", "start") + line(292, 386, 134, 386);
  body += big(910, 330, "Gap", "start") + line(902, 316, 726, 338);
  return { width: 1200, height: 730, body };
}

/** Drawn at a slant: each step back moves up and to the right. */
function mortiseAndTenon(): Diagram {
  const [dx, dy] = [110, -110];
  const back = (x: number, y: number, k: number) =>
    [x + dx * k, y + dy * k] as const;
  const p = (...points: (readonly [number, number])[]) =>
    `M${points.map(q => q.join(" ")).join(" L")} Z`;
  /** A block's front, top and right-hand side. */
  const block = (x1: number, y1: number, x2: number, y2: number) =>
    shape(p([x1, y1], [x2, y1], back(x2, y1, 1), back(x1, y1, 1)), LIGHT_WOOD) +
    shape(p([x1, y1], [x2, y1], [x2, y2], [x1, y2]), PALE_WOOD) +
    shape(p([x2, y1], back(x2, y1, 1), back(x2, y2, 1), [x2, y2]), WOOD);
  const [face, tip, shoulder] = [290, 640, 780];
  const [a, b] = [400, 580];
  const [near, far] = [1 / 3, 2 / 3];
  let body = block(90, 150, face, 790);
  body += shape(
    p(
      back(face, a, near),
      back(face, a, far),
      back(face, b, far),
      back(face, b, near),
    ),
    "#5a4632",
  );
  // the tenon is the middle third of the rail; the rail stands in front of it
  body += shape(
    p(
      back(tip, a, near),
      back(tip, a, far),
      back(shoulder, a, far),
      back(shoulder, a, near),
    ),
    LIGHT_WOOD,
  );
  body += shape(
    p(
      back(tip, a, near),
      back(shoulder, a, near),
      back(shoulder, b, near),
      back(tip, b, near),
    ),
    PALE_WOOD,
  );
  body += block(shoulder, a - 60, 1000, b + 60);
  for (const [y, k] of [
    [a, near],
    [a, far],
    [b, near],
  ] as const) {
    const [x1, y1] = back(tip, y, k);
    const [x2] = back(face, y, k);
    body += dashed(`M${x1} ${y1} L${x2} ${y1}`, ARROW);
  }
  body += big(440, 770, "Mortise", "start", 54) + line(470, 716, 345, b - 70);
  body += big(630, 250, "Tenon", "middle", 54) + line(650, 270, 710, a - 50);
  // the same piece from the tenon's end, where its shoulder shows
  const [ex, ew] = [1210, 180];
  body += box(ex, a - 60, ew, b - a + 120, "#cf8a4a");
  body += box(ex + ew / 3, a, ew / 3, b - a, PALE_WOOD);
  body += big(ex + ew / 2, 250, "End view", "middle", 54);
  body += big(ex + ew / 2, 770, "Shoulder", "middle", 54);
  body += line(ex + ew / 2, 716, ex + ew / 2, b + 30);
  return { width: 1450, height: 820, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "chisel-bevel-on-stone": chiselOnStone,
  "coping-saw-waste-side": copingSawLine,
  "checking-a-corner": squareCheck,
  "mortise-and-tenon-parts": mortiseAndTenon,
};
