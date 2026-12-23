/**
 * Draws the exact diagrams for Scout guides: chess boards and archery
 * figures. An image generator can't be trusted with these, so each chess
 * position is played or set up with chess.js and checked before it is drawn.
 *
 * Writes hugo/content/merit-badges/<badge>/guide/images/<id>.png, ready for
 *   BADGE_SLUGS="<badge>" bun run migrate:imagekit -- --only=drg
 *
 *   bun scripts/generate-guide-diagrams.ts [badge] [id]
 */
import { Chess, type Square } from "chess.js";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

type Diagram = { width: number; height: number; body: string };

const INK = "#1f2520";
const MUTED = "#565f57";
const LIGHT = "#f2efe2";
const DARK = "#9aa77c";
const MARK = "#e9b949";
const ARROW = "#b4472e";
const LINE = "#8a9388";

const text = (
  x: number,
  y: number,
  s: string,
  o: { size?: number; weight?: number; anchor?: string; fill?: string } = {},
) =>
  `<text x="${x}" y="${y}" font-size="${o.size ?? 34}" font-weight="${o.weight ?? 500}" text-anchor="${o.anchor ?? "middle"}" fill="${o.fill ?? INK}">${s.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;

const line = (x1: number, y1: number, x2: number, y2: number, o = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="3" ${o}/>`;

// ---------------------------------------------------------------- chess

const GLYPH: Record<string, string> = {
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟",
};

type BoardOptions = {
  x: number;
  y: number;
  size: number;
  title?: string;
  mark?: string[];
  arrows?: [string, string][];
  /** Lowest rank to draw: 5 shows only the top half of the board. */
  from?: number;
};

function board(chess: Chess, o: BoardOptions): string {
  const c = o.size / 8;
  const from = o.from ?? 1;
  const high = (9 - from) * c;
  const at = (square: string): [number, number] => [
    o.x + (square.charCodeAt(0) - 97) * c,
    o.y + (8 - Number(square[1])) * c,
  ];
  let out = "";
  if (o.title)
    out += text(o.x + o.size / 2, o.y - 28, o.title, { size: 54, weight: 700 });
  for (let rank = 8; rank >= from; rank--) {
    for (let file = 0; file < 8; file++) {
      const square = String.fromCharCode(97 + file) + rank;
      const [x, y] = at(square);
      // a1 is dark: file index + rank is odd on dark squares.
      const fill = (file + rank) % 2 === 1 ? DARK : LIGHT;
      out += `<rect x="${x}" y="${y}" width="${c}" height="${c}" fill="${o.mark?.includes(square) ? MARK : fill}"/>`;
      const piece = chess.get(square as Square);
      if (piece) {
        const style =
          piece.color === "w"
            ? `fill="#fff" stroke="${INK}" stroke-width="${c * 0.045}" paint-order="stroke"`
            : `fill="${INK}"`;
        out += `<text class="piece" x="${x + c / 2}" y="${y + c * 0.82}" font-size="${c * 0.92}" text-anchor="middle" ${style}>${GLYPH[piece.type]}\uFE0E</text>`;
      }
    }
  }
  out += `<rect x="${o.x}" y="${o.y}" width="${o.size}" height="${high}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 8; i++) {
    out += text(
      o.x + (i + 0.5) * c,
      o.y + high + 44,
      String.fromCharCode(97 + i),
      { size: 40, fill: MUTED },
    );
    if (8 - i >= from)
      out += text(o.x - 28, o.y + (i + 0.5) * c + 14, String(8 - i), {
        size: 40,
        fill: MUTED,
      });
  }
  for (const [from, to] of o.arrows ?? []) {
    const [ax, ay] = at(from);
    const [bx, by] = at(to);
    const length = Math.hypot(bx - ax, by - ay);
    const ux = (bx - ax) / length;
    const uy = (by - ay) / length;
    out += `<line x1="${ax + c / 2 + ux * c * 0.36}" y1="${ay + c / 2 + uy * c * 0.36}" x2="${bx + c / 2 - ux * c * 0.5}" y2="${by + c / 2 - uy * c * 0.5}" stroke="${ARROW}" stroke-width="${c * 0.09}" opacity=".9" marker-end="url(#head)"/>`;
  }
  return out;
}

type Position = Omit<BoardOptions, "x" | "y" | "size"> & {
  moves?: string;
  fen?: string;
  is?: "checkmate" | "stalemate";
};

function position(p: Position): Chess {
  const chess = new Chess(p.fen);
  for (const move of p.moves?.split(" ") ?? []) chess.move(move);
  if (p.is === "checkmate" && !chess.isCheckmate())
    throw new Error(`Not checkmate: ${chess.fen()}`);
  if (p.is === "stalemate" && !chess.isStalemate())
    throw new Error(`Not stalemate: ${chess.fen()}`);
  return chess;
}

/** One board, two side by side, or a grid two boards wide. */
function boards(...positions: Position[]): Diagram {
  const columns = Math.min(positions.length, 2);
  const size = columns === 1 ? 800 : 700;
  const columnWidth = 820;
  const top = positions.some(p => p.title) ? 100 : 24;
  const high = (size / 8) * (9 - (positions[0]?.from ?? 1));
  const rowHeight = top + high + 84;
  const width = columns === 1 ? 960 : columnWidth * 2;
  return {
    width,
    height: rowHeight * Math.ceil(positions.length / columns),
    body: positions
      .map((p, i) =>
        board(position(p), {
          ...p,
          size,
          x:
            columns === 1 ||
            (i === positions.length - 1 && positions.length % 2 === 1)
              ? (width - size) / 2 + 22
              : (i % 2) * columnWidth + (columnWidth - size) / 2 + 22,
          y: Math.floor(i / 2) * rowHeight + top,
        }),
      )
      .join(""),
  };
}

function scoreSheet(): Diagram {
  const moves = "e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#".split(" ");
  position({ moves: moves.join(" "), is: "checkmate" });
  const x = 70;
  const w = 900;
  const row = 78;
  const top = 190;
  let body = `<rect x="${x - 50}" y="20" width="${w + 100}" height="800" rx="14" fill="#fff" stroke="${LINE}" stroke-width="2"/>`;
  body += text(x, 85, "White: Maya", { anchor: "start", weight: 600 });
  body += text(x + 330, 85, "Black: James", { anchor: "start", weight: 600 });
  body += text(x + w, 85, "Result: 1–0", { anchor: "end", weight: 600 });
  body += `<rect x="${x}" y="${top - 60}" width="${w}" height="60" fill="${LIGHT}"/>`;
  body += text(x + 60, top - 18, "Move", { size: 30, weight: 700 });
  body += text(x + 330, top - 18, "White", { size: 30, weight: 700 });
  body += text(x + 700, top - 18, "Black", { size: 30, weight: 700 });
  for (let i = 0; i < 7; i++) {
    const y = top + i * row;
    body += `<line x1="${x}" x2="${x + w}" y1="${y + row}" y2="${y + row}" stroke="${LINE}" stroke-width="2"/>`;
    body += text(x + 60, y + 52, `${i + 1}`, { fill: MUTED });
    for (const side of [0, 1]) {
      const move = moves[i * 2 + side];
      if (move)
        body += text(x + (side ? 700 : 330), y + 53, move, {
          size: 40,
          weight: 600,
          fill: "#274b8f",
        });
    }
  }
  for (const vx of [120, 520])
    body += `<line x1="${x + vx}" x2="${x + vx}" y1="${top - 60}" y2="${top + 7 * row}" stroke="${LINE}" stroke-width="2"/>`;
  body += `<rect x="${x}" y="${top - 60}" width="${w}" height="${60 + 7 * row}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  return { width: 1040, height: 840, body };
}

function championsTimeline(): Diagram {
  // name, born, died, champion from, champion to
  const players: [string, number, number | null, number?, number?][] = [
    ["Wilhelm Steinitz", 1836, 1900, 1886, 1894],
    ["José Raúl Capablanca", 1888, 1942, 1921, 1927],
    ["Bobby Fischer", 1943, 2008, 1972, 1975],
    ["Garry Kasparov", 1963, null, 1985, 2000],
    ["Judit Polgár", 1976, null],
    ["Magnus Carlsen", 1990, null, 2013, 2023],
  ];
  const now = 2026;
  const x = (year: number) => 400 + ((year - 1830) / 200) * 980;
  let body = "";
  for (let year = 1840; year <= 2020; year += 60) {
    body += `<line x1="${x(year)}" x2="${x(year)}" y1="40" y2="640" stroke="#d9dcd3" stroke-width="3"/>`;
    body += text(x(year), 695, String(year), { size: 44, fill: MUTED });
  }
  players.forEach(([name, born, died, from, to], i) => {
    const y = 60 + i * 98;
    body += text(375, y + 46, name.split(" ").at(-1)!, {
      anchor: "end",
      size: 52,
      weight: 600,
    });
    body += `<rect x="${x(born)}" y="${y}" width="${x(died ?? now) - x(born)}" height="60" rx="8" fill="${DARK}"/>`;
    if (from && to)
      body += `<rect x="${x(from)}" y="${y}" width="${x(to) - x(from)}" height="60" fill="${MARK}" stroke="${INK}" stroke-width="3"/>`;
  });
  body += `<rect x="400" y="745" width="56" height="40" rx="4" fill="${DARK}"/>`;
  body += text(475, 781, "Lifetime", { anchor: "start", size: 46 });
  body += `<rect x="780" y="745" width="56" height="40" fill="${MARK}" stroke="${INK}" stroke-width="3"/>`;
  body += text(855, 781, "World champion", { anchor: "start", size: 46 });
  return { width: 1420, height: 830, body };
}

const OPPOSITION = "8/8/4k3/8/3K4/4P3/8/8";

const CHESS: Record<string, () => Diagram> = {
  "chess-starting-position": () =>
    boards({
      mark: ["h1", "d1", "d8"],
    }),
  "chess-back-rank-checkmate": () =>
    boards({
      fen: "4R1k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1",
      is: "checkmate",
      arrows: [["e8", "g8"]],
      mark: ["g8"],
    }),
  "chess-stalemate-corner": () =>
    boards({
      fen: "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
      is: "stalemate",
      mark: ["g8", "g7", "h7"],
    }),
  "chess-score-sheet-example": scoreSheet,
  "chess-players-timeline": championsTimeline,
  "chess-middle-game": () =>
    boards({
      moves:
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Be6 Nf1 Re8",
    }),
  "chess-openings-after-five-moves": () =>
    boards(
      {
        title: "Ruy Lopez",
        moves: "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7",
      },
      {
        title: "French Defense",
        moves: "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7",
      },
      {
        title: "Queen’s Gambit Decl.",
        moves: "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O",
      },
      {
        title: "Sicilian Defense",
        moves: "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6",
      },
    ),
  "chess-scholars-mate-final": () =>
    boards({
      moves: "e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7",
      is: "checkmate",
      mark: ["f7"],
      arrows: [["c4", "f7"]],
    }),
  "chess-isolated-pawn": () =>
    boards({
      fen: "6k1/pp3ppp/4p3/8/3P4/8/PP3PPP/6K1 w - - 0 1",
      mark: ["d4"],
    }),
  "chess-fork-and-pin": () =>
    boards(
      {
        title: "Fork",
        fen: "r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1",
        arrows: [
          ["c7", "a8"],
          ["c7", "e8"],
        ],
        mark: ["a8", "e8"],
      },
      {
        title: "Pin",
        fen: "4k3/8/2n5/1B6/8/8/8/4K3 b - - 0 1",
        arrows: [
          ["b5", "c6"],
          ["c6", "e8"],
        ],
        mark: ["c6"],
      },
    ),
  "chess-king-and-rook-mate": () =>
    boards({
      fen: "R4k2/8/5K2/8/8/8/8/8 b - - 0 1",
      is: "checkmate",
      arrows: [["a8", "f8"]],
      mark: ["e7", "f7", "g7"],
    }),
  "chess-opposition-both-ways": () =>
    boards(
      {
        title: "White first: 1. Ke4",
        fen: `${OPPOSITION} w - - 0 1`,
        moves: "Ke4",
        mark: ["e5"],
      },
      {
        title: "Black first: 1...Kd6",
        fen: `${OPPOSITION} b - - 0 1`,
        moves: "Kd6",
        mark: ["d5"],
      },
    ),
  "chess-five-mate-patterns": () =>
    boards(
      {
        title: "Back-rank mate",
        fen: "3R2k1/5ppp/8/8/8/8/8/6K1 b - - 0 1",
        is: "checkmate",
        from: 5,
      },
      {
        title: "Smothered mate",
        fen: "6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1",
        is: "checkmate",
        from: 5,
      },
      {
        title: "Arabian mate",
        fen: "7k/7R/5N2/8/8/8/8/6K1 b - - 0 1",
        is: "checkmate",
        from: 5,
      },
      {
        title: "Anastasia’s mate",
        fen: "8/4N1pk/8/7R/8/8/8/6K1 b - - 0 1",
        is: "checkmate",
        from: 5,
      },
      {
        title: "Epaulette mate",
        fen: "3rkr2/8/4Q3/8/8/8/8/6K1 b - - 0 1",
        is: "checkmate",
        from: 5,
      },
    ),
};

// -------------------------------------------------------------- archery

const YELLOW = "#f7d117";
const RED = "#e23b3b";
const BLUE = "#3f9fdc";
const BLACK = "#1d1d1b";
const WHITE = "#ffffff";

function rings(
  cx: number,
  cy: number,
  radius: number,
  colors: string[],
): string {
  // colors run from the outside in
  return colors
    .map((fill, i) => {
      const r = (radius * (colors.length - i)) / colors.length;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${fill === BLACK ? "#fff" : INK}" stroke-width="2"/>`;
    })
    .join("");
}

/** Scores in the rings, from the center out, along the right-hand radius. */
function scores(
  cx: number,
  cy: number,
  radius: number,
  values: string[],
  dark: (i: number) => boolean,
  size = 30,
): string {
  const step = radius / values.length;
  return values
    .map((v, i) =>
      text(i === 0 ? cx : cx + step * (i + 0.5), cy + size * 0.36, v, {
        size,
        weight: 700,
        fill: dark(i) ? "#fff" : INK,
      }),
    )
    .join("");
}

function arrowParts(): Diagram {
  const y = 330;
  let body = "";
  body += `<rect x="230" y="${y - 9}" width="1130" height="18" fill="#b98d57" stroke="${INK}" stroke-width="3"/>`;
  // target point, on the left
  body += `<path d="M230 ${y - 11} L170 ${y - 11} Q135 ${y - 9} 112 ${y} Q135 ${y + 9} 170 ${y + 11} L230 ${y + 11} Z" fill="#aab2b5" stroke="${INK}" stroke-width="3"/>`;
  // crest
  for (const [x, fill] of [
    [1010, RED],
    [1032, YELLOW],
    [1054, RED],
  ] as const)
    body += `<rect x="${x}" y="${y - 9}" width="22" height="18" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;
  // vanes: one index vane up, one of the matching pair down
  body += `<path d="M1130 ${y - 9} Q1180 ${y - 78} 1290 ${y - 80} L1318 ${y - 9} Z" fill="${MARK}" stroke="${INK}" stroke-width="3"/>`;
  body += `<path d="M1130 ${y + 9} Q1180 ${y + 70} 1290 ${y + 72} L1318 ${y + 9} Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`;
  body += `<path d="M1138 ${y + 3} Q1190 ${y + 30} 1290 ${y + 32} L1318 ${y + 3} Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`;
  // nock with its slot
  body += `<path d="M1360 ${y - 10} L1440 ${y - 15} L1440 ${y - 5} L1408 ${y - 4} L1408 ${y + 4} L1440 ${y + 5} L1440 ${y + 15} L1360 ${y + 10} Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>`;
  const label = (x: number, ly: number, tx: number, ty: number, s: string) => {
    body += line(x, ly < y ? ly + 20 : ly - 58, tx, ty);
    body += text(x, ly, s, { size: 60, weight: 700 });
  };
  label(170, 160, 170, y - 14, "Point");
  label(620, 160, 620, y - 12, "Shaft");
  label(1120, 160, 1225, y - 76, "Index fletching");
  label(980, 540, 1043, y + 12, "Crest");
  label(1290, 540, 1262, y + 74, "Fletching");
  label(1500, 160, 1425, y - 18, "Nock");
  return { width: 1600, height: 600, body };
}

function worldArcheryFace(): Diagram {
  const [cx, cy, r] = [450, 450, 425];
  const body =
    rings(cx, cy, r, [
      WHITE,
      WHITE,
      BLACK,
      BLACK,
      BLUE,
      BLUE,
      RED,
      RED,
      YELLOW,
      YELLOW,
    ]) +
    scores(
      cx,
      cy,
      r,
      ["10", "9", "8", "7", "6", "5", "4", "3", "2", "1"],
      i => i === 6 || i === 7,
      36,
    );
  return { width: 900, height: 900, body };
}

function nfaaFaces(): Diagram {
  const [cy, r] = [480, 360];
  const [a, b] = [400, 1200] as const;
  let body = text(a, 75, "Field", { size: 64, weight: 700 });
  body += rings(a, cy, r, [BLACK, BLACK, WHITE, WHITE, BLACK]);
  body += `<circle cx="${a}" cy="${cy}" r="${r / 10}" fill="none" stroke="#fff" stroke-width="2"/>`;
  body += scores(
    a,
    cy,
    r,
    ["5", "4", "4", "3", "3"],
    i => i === 0 || i > 2,
    58,
  );
  body += text(b, 75, "Blue indoor", { size: 64, weight: 700 });
  body += rings(b, cy, r, [BLUE, BLUE, BLUE, BLUE, WHITE]);
  body += `<circle cx="${b}" cy="${cy}" r="${r / 10}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  body += scores(b, cy, r, ["5", "4", "3", "2", "1"], () => false, 58);
  return { width: 1600, height: 870, body };
}

function rangeLayout(): Diagram {
  const X = 300;
  const W = 760;
  let body = `<rect x="60" y="30" width="1240" height="1010" fill="#e6ebd9"/>`;
  body += `<rect x="60" y="30" width="1240" height="150" fill="#b9a37c"/>`;
  body += text(680, 122, "Backstop", { size: 56, weight: 700 });
  for (const side of [60, 1080]) {
    body += `<rect x="${side}" y="180" width="220" height="860" fill="#efe2b4"/>`;
    body += text(side + 110, 540, "Safety", { size: 56, weight: 700 });
    body += text(side + 110, 604, "zone", { size: 56, weight: 700 });
  }
  const lanes = [420, 595, 765, 940];
  for (const x of lanes) {
    body += rings(x, 245, 44, [WHITE, BLACK, BLUE, RED, YELLOW]);
    body += `<line x1="${x}" y1="690" x2="${x}" y2="318" stroke="${ARROW}" stroke-width="5" stroke-dasharray="14 12" marker-end="url(#head)"/>`;
    body += `<ellipse cx="${x}" cy="760" rx="34" ry="19" fill="#8a7a55" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="760" r="15" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  }
  const rule = (y: number, name: string) => {
    body += `<line x1="${X}" x2="${X + W}" y1="${y}" y2="${y}" stroke="#fff" stroke-width="10"/><line x1="${X}" x2="${X + W}" y1="${y}" y2="${y}" stroke="${INK}" stroke-width="3"/>`;
    body += line(X + W, y, 1330, y, `stroke-dasharray="6 8"`);
    body += text(1345, y + 18, name, {
      anchor: "start",
      size: 56,
      weight: 700,
    });
  };
  rule(345, "Target line");
  rule(760, "Shooting line");
  rule(930, "Waiting line");
  for (const x of [560, 680, 800])
    body += `<circle cx="${x}" cy="985" r="17" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  return { width: 1720, height: 1070, body };
}

function bowTypes(): Diagram {
  let body = "";
  const limb = (d: string, width: number, fill = "#b98d57") =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const string = (d: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4"/>`;
  // Longbow: one smooth curve, tips straight.
  body += string("M330 90 L330 750");
  body += limb("M330 90 Q190 420 330 750", 18);
  body += `<rect x="246" y="370" width="30" height="100" rx="10" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  // Recurve: the tips bend back, away from the archer.
  body += string("M860 128 L860 712");
  body += limb(
    "M812 78 Q836 92 854 128 Q868 170 800 270 Q752 345 750 420 Q752 495 800 570 Q868 670 854 712 Q836 748 812 762",
    18,
  );
  body += `<path d="M744 320 Q722 420 744 520 L776 520 Q762 470 780 440 L780 400 Q762 370 776 320 Z" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  // Compound: rigid riser, short limbs, a cam at each end, cables.
  body += `<path d="M1262 220 Q1200 420 1262 620" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/>`;
  body +=
    limb("M1262 216 L1362 150", 16, "#7d868a") +
    limb("M1262 624 L1362 690", 16, "#7d868a");
  body += string("M1404 150 L1404 690") + string("M1346 172 L1376 668");
  body += string("M1376 172 L1346 668");
  for (const cy of [150, 690])
    body += `<ellipse cx="1366" cy="${cy}" rx="40" ry="46" fill="#aab2b5" stroke="${INK}" stroke-width="4"/><circle cx="1362" cy="${cy}" r="9" fill="${INK}"/>`;
  body += `<rect x="1210" y="385" width="42" height="90" rx="12" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  const label = (x: number, name: string) => {
    body += text(x, 840, name, { size: 58, weight: 700 });
  };
  label(280, "Longbow");
  label(800, "Recurve bow");
  label(1320, "Compound bow");
  body += text(1470, 70, "Cam", { size: 54, weight: 600 });
  body += line(1430, 90, 1392, 116);
  return { width: 1600, height: 880, body };
}

/** Seen from above. */
function pullingArrows(): Diagram {
  let body = "";
  body += `<rect x="1180" y="120" width="130" height="600" fill="#d8bd7a" stroke="${INK}" stroke-width="3"/>`;
  body += `<rect x="1168" y="160" width="12" height="520" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  body += text(1245, 785, "Target", { size: 54, weight: 700 });
  // the arrow, point buried in the target
  body += `<line x1="720" x2="1168" y1="420" y2="420" stroke="${INK}" stroke-width="16"/><line x1="722" x2="1168" y1="420" y2="420" stroke="#b98d57" stroke-width="10"/>`;
  body += `<path d="M740 412 L860 412 L830 378 L752 378 Z" fill="${MARK}" stroke="${INK}" stroke-width="3"/><path d="M740 428 L860 428 L830 462 L752 462 Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`;
  body += `<line x1="660" x2="560" y1="420" y2="420" stroke="${ARROW}" stroke-width="12" marker-end="url(#head)"/>`;
  body += text(530, 350, "Pull straight", { size: 54, weight: 700 });
  // the archer stands to the side: shoulders, head, two arms
  const skin = "#8a5a3c";
  body += `<path d="M1000 250 Q1040 330 1085 408" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M1000 250 Q1040 330 1085 408" fill="none" stroke="#c9b48a" stroke-width="33" stroke-linecap="round"/>`;
  body += `<path d="M1090 215 Q1140 260 1150 330" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M1090 215 Q1140 260 1150 330" fill="none" stroke="#c9b48a" stroke-width="33" stroke-linecap="round"/>`;
  body += `<ellipse cx="1040" cy="215" rx="92" ry="44" fill="#c9b48a" stroke="${INK}" stroke-width="3"/><circle cx="1040" cy="215" r="36" fill="#3b2a1e" stroke="${INK}" stroke-width="3"/>`;
  body += `<ellipse cx="1155" cy="345" rx="12" ry="30" fill="${skin}" stroke="${INK}" stroke-width="3"/>`;
  body += `<ellipse cx="1090" cy="420" rx="24" ry="20" fill="${skin}" stroke="${INK}" stroke-width="3"/>`;
  body += text(1465, 270, "Palm flat", { size: 54, weight: 700 });
  body += line(1340, 262, 1172, 338);
  body += text(1130, 590, "Grip close to target", {
    size: 54,
    weight: 700,
    anchor: "end",
  });
  body += line(1000, 542, 1082, 444);
  body += text(1090, 90, "Stand to the side", {
    size: 54,
    weight: 700,
    anchor: "end",
  });
  body += line(960, 108, 1010, 172);
  // everyone else
  body += `<line x1="330" x2="330" y1="120" y2="720" stroke="${INK}" stroke-width="3"/>`;
  body += text(330, 90, "Target line", { size: 54, weight: 700 });
  for (const y of [300, 420, 540])
    body += `<ellipse cx="250" cy="${y}" rx="28" ry="52" fill="#c9b48a" stroke="${INK}" stroke-width="3"/><circle cx="250" cy="${y}" r="26" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  body += text(250, 785, "Others wait", { size: 54, weight: 700 });
  return { width: 1600, height: 840, body };
}

/** A hook in an arm, seen from the side. y = 0 is the skin. */
function hookStringMethod(): Diagram {
  const string = `<g fill="none" stroke="#2b6cb0" stroke-width="8" stroke-linecap="round"><ellipse cx="562" cy="-27" rx="27" ry="13" transform="rotate(-40 562 -27)"/><path d="M584 -43 Q680 -56 880 -56"/></g>`;
  const arrow = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ARROW}" stroke-width="14" marker-end="url(#head)"/>`;
  const press = arrow(400, -165, 400, -80);
  const panel = (row: number, step: string, eyeY: number, extra: string) =>
    text(40, row * 400 + 56, step, { anchor: "start", size: 48, weight: 700 }) +
    `<g transform="translate(0 ${row * 400 + 245})">
      <rect x="40" y="0" width="880" height="125" fill="#f0c9ae"/>
      <line x1="40" x2="920" y1="0" y2="0" stroke="${INK}" stroke-width="4"/>
      <path d="M224 ${eyeY} L530 -42 A48 48 0 0 1 530 54 L440 48" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>
      <path d="M404 46 L450 34 L450 61 Z" fill="${INK}"/>
      <path d="M444 46 L482 22" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="207" cy="${eyeY}" r="17" fill="none" stroke="${INK}" stroke-width="11"/>
      ${string}${extra}
    </g>`;
  const body =
    panel(
      0,
      "1. Loop strong line around the bend",
      -84,
      text(130, -70, "Eye", { size: 44 }) +
        text(300, 100, "Barb", { size: 44 }) +
        line(355, 84, 452, 40),
    ) +
    panel(1, "2. Press the shank down and hold it", -46, press) +
    panel(
      2,
      "3. Jerk the line, away from the eye",
      -46,
      press + arrow(640, -110, 810, -110),
    );
  return { width: 960, height: 1190, body };
}

const FISHING: Record<string, () => Diagram> = {
  "hook-removal-string-method": hookStringMethod,
};

const ARCHERY: Record<string, () => Diagram> = {
  "pulling-arrows-from-above": pullingArrows,
  "arrow-parts-labeled": arrowParts,
  "world-archery-target-face": worldArcheryFace,
  "nfaa-target-faces": nfaaFaces,
  "archery-range-layout": rangeLayout,
  "bow-types-drawn": bowTypes,
};

// --------------------------------------------------------------- output

const BADGES = { chess: CHESS, archery: ARCHERY, fishing: FISHING };

async function findChrome(): Promise<string> {
  const cache = path.join(homedir(), ".cache/ms-playwright");
  const found = [
    ...new Bun.Glob(
      "chromium_headless_shell-*/*/chrome-headless-shell",
    ).scanSync({ cwd: cache, absolute: true }),
  ].sort();
  if (!found.length)
    throw new Error("No headless Chrome: bunx playwright install chromium");
  return found.at(-1)!;
}

const [onlyBadge, onlyId] = process.argv.slice(2);
const chrome = await findChrome();
const work = await mkdtemp(path.join(tmpdir(), "guide-diagrams-"));
const font = Buffer.from(
  await Bun.file(
    "hugo/_vendor/github.com/markgoho/uni-theme/static/assets/fonts/Figtree-VariableFont_wght.woff2",
  ).arrayBuffer(),
).toString("base64");

try {
  for (const [badge, diagrams] of Object.entries(BADGES)) {
    if (onlyBadge && badge !== onlyBadge) continue;
    const outDir = `hugo/content/merit-badges/${badge}/guide/images`;
    await mkdir(outDir, { recursive: true });
    for (const [id, draw] of Object.entries(diagrams)) {
      if (onlyId && id !== onlyId) continue;
      const { width, height, body } = draw();
      const html = path.join(work, `${id}.html`);
      const shot = path.join(work, `${id}.png`);
      await Bun.write(
        html,
        `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Figtree;src:url(data:font/woff2;base64,${font});font-weight:300 900}body{margin:0;background:#fff}svg{display:block;font-family:Figtree,sans-serif}.piece{font-family:"DejaVu Sans"}</style><svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><marker id="head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${ARROW}"/></marker></defs>${body}</svg>`,
      );
      const run = Bun.spawnSync([
        chrome,
        "--disable-gpu",
        "--hide-scrollbars",
        `--window-size=${width},${height}`,
        `--screenshot=${shot}`,
        `file://${html}`,
      ]);
      if (run.exitCode !== 0) throw new Error(run.stderr.toString());
      await sharp(shot)
        .png({ compressionLevel: 9 })
        .toFile(path.join(outDir, `${id}.png`));
      console.log(`${badge}/${id} ${width}x${height}`);
    }
  }
} finally {
  await rm(work, { recursive: true });
}
