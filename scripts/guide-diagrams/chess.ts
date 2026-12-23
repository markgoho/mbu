import { Chess, type Square } from "chess.js";
import {
  ARROW,
  DARK,
  INK,
  LIGHT,
  LINE,
  MARK,
  MUTED,
  text,
  type Diagram,
} from "./draw";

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

export const diagrams: Record<string, () => Diagram> = {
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
