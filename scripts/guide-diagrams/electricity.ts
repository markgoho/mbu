import { ARROW, INK, line, MARK, MUTED, text, type Diagram } from "./draw";

type Point = readonly [number, number];

const DEAD = "#8a9388";
const big = (x: number, y: number, s: string, anchor = "middle", size = 50) =>
  text(x, y, s, { size, weight: 700, anchor });
const stroke = (d: string, width: number, color = INK, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const dot = (x: number, y: number, r = 11, fill = INK) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="4"/>`;

function head(x: number, y: number, angle: number, size = 1): string {
  return `<path d="M-20 -21 L22 0 L-20 21 Z" fill="${ARROW}" stroke="#fff" stroke-width="3" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})"/>`;
}

/**
 * A circuit that is solved, not just drawn. Every part joins two points, and
 * wires that share a point are connected. The current in each part decides
 * which wires are live, which way the arrows point and how bright a lamp is,
 * so a picture of a circuit that can't work can't be drawn.
 */
export class Circuit {
  private parts: {
    a: Point;
    b: Point;
    ohms: number;
    volts: number;
    draw: (amps: number) => string;
  }[] = [];
  /** The current through each lamp, in the order they were added. */
  lamps: number[] = [];

  private add(
    a: Point,
    b: Point,
    ohms: number,
    draw: (amps: number) => string,
    volts = 0,
  ): this {
    this.parts.push({ a, b, ohms, volts, draw });
    return this;
  }

  /** `arrows` lists the stretches (from 0) that get a direction arrow. */
  wire(points: Point[], arrows: number[] = []): this {
    return this.add(points[0]!, points.at(-1)!, 0.001, amps => {
      const live = Math.abs(amps) > 0.01;
      let out = stroke(
        `M${points.map(p => p.join(" ")).join(" L")}`,
        live ? 11 : 6,
        live ? ARROW : DEAD,
      );
      if (live)
        for (const i of arrows) {
          const [p, q] = [points[i]!, points[i + 1]!];
          const angle =
            (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI +
            (amps < 0 ? 180 : 0);
          out += head((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, angle);
        }
      return out;
    });
  }

  /** The long, thin plate is +. Upright, with + on top. */
  battery(x: number, y: number): this {
    return this.add(
      [x, y - 16],
      [x, y + 16],
      0.001,
      () =>
        `<rect x="${x - 20}" y="${y - 12}" width="40" height="24" fill="#fff"/>` +
        `<line x1="${x - 52}" x2="${x + 52}" y1="${y - 16}" y2="${y - 16}" stroke="${INK}" stroke-width="7"/>` +
        `<line x1="${x - 28}" x2="${x + 28}" y1="${y + 16}" y2="${y + 16}" stroke="${INK}" stroke-width="16"/>` +
        big(x - 46, y - 34, "+", "middle", 54) +
        big(x - 46, y + 66, "−", "middle", 54),
      10,
    );
  }

  /** A switch lying along x, 130 wide. */
  switch(x: number, y: number, closed: boolean): this {
    return this.add([x, y], [x + 130, y], closed ? 0.001 : 1e12, amps => {
      const live = Math.abs(amps) > 0.01;
      return (
        stroke(
          closed
            ? `M${x} ${y} L${x + 130} ${y}`
            : `M${x} ${y} L${x + 112} ${y - 76}`,
          11,
          live ? ARROW : INK,
        ) +
        dot(x, y, 12, "#fff") +
        dot(x + 130, y, 12, "#fff")
      );
    });
  }

  /** From the common contact to whichever throw is chosen. */
  throwTo(common: Point, chosen: Point, other: Point): this {
    return this.add(common, chosen, 0.001, amps => {
      const live = Math.abs(amps) > 0.01;
      return (
        stroke(
          `M${common.join(" ")} L${chosen.join(" ")}`,
          11,
          live ? ARROW : INK,
        ) +
        [common, chosen, other].map(p => dot(p[0], p[1], 12, "#fff")).join("")
      );
    });
  }

  /** Terminals 50 either side of the center, along x or y. */
  lamp(x: number, y: number, along: "x" | "y"): this {
    const r = 50;
    const [a, b]: Point[] =
      along === "x"
        ? [
            [x - r, y],
            [x + r, y],
          ]
        : [
            [x, y - r],
            [x, y + r],
          ];
    const index = this.lamps.push(0) - 1;
    return this.add(a!, b!, 10, amps => {
      const i = Math.abs(amps);
      this.lamps[index] = i;
      const fill = i > 0.65 ? "#ffd93b" : i > 0.1 ? "#fff3b8" : "#d5d8d2";
      const c = r * Math.SQRT1_2;
      let out = `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="7"/>`;
      out += stroke(
        `M${x - c} ${y - c} L${x + c} ${y + c} M${x + c} ${y - c} L${x - c} ${y + c}`,
        6,
      );
      if (i > 0.1) {
        const [from, to, wide] = i > 0.65 ? [66, 98, 9] : [64, 76, 5];
        for (let k = 0; k < 8; k++) {
          // Rays skip the two directions the wires come from.
          if (k % 4 === (along === "x" ? 0 : 2)) continue;
          const t = (k * Math.PI) / 4;
          out += stroke(
            `M${x + from * Math.cos(t)} ${y + from * Math.sin(t)} L${x + to * Math.cos(t)} ${y + to * Math.sin(t)}`,
            wide,
            "#c98a00",
          );
        }
      }
      return out;
    });
  }

  /** A socket with no bulb in it. */
  emptySocket(x: number, y: number, along: "x" | "y"): this {
    const [a, b]: Point[] =
      along === "x"
        ? [
            [x - 50, y],
            [x + 50, y],
          ]
        : [
            [x, y - 50],
            [x, y + 50],
          ];
    return this.add(
      a!,
      b!,
      1e12,
      () =>
        `<circle cx="${x}" cy="${y}" r="50" fill="#fff" stroke="${DEAD}" stroke-width="5" stroke-dasharray="12 12"/>` +
        dot(a![0], a![1], 9, "#fff") +
        dot(b![0], b![1], 9, "#fff"),
    );
  }

  /** Anything else, drawn by the caller. */
  part(a: Point, b: Point, ohms: number, draw: (amps: number) => string): this {
    return this.add(a, b, ohms, draw);
  }

  /** Solves for the current in each part, then draws them all. */
  draw(): string {
    const keys = [
      ...new Set(this.parts.flatMap(p => [p.a.join(), p.b.join()])),
    ];
    const at = (p: Point) => keys.indexOf(p.join());
    const n = keys.length;
    // Conductance matrix; a tiny leak keeps unconnected points solvable.
    const m = keys.map((_, i) =>
      Array.from({ length: n + 1 }, (_, j) => (i === j ? 1e-9 : 0)),
    );
    for (const p of this.parts) {
      const [i, j, g] = [at(p.a), at(p.b), 1 / p.ohms];
      m[i]![i]! += g;
      m[j]![j]! += g;
      m[i]![j]! -= g;
      m[j]![i]! -= g;
      m[i]![n]! += p.volts * g;
      m[j]![n]! -= p.volts * g;
    }
    for (let c = 0; c < n; c++) {
      let pivot = c;
      for (let r = c + 1; r < n; r++)
        if (Math.abs(m[r]![c]!) > Math.abs(m[pivot]![c]!)) pivot = r;
      [m[c], m[pivot]] = [m[pivot]!, m[c]!];
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = m[r]![c]! / m[c]![c]!;
        for (let k = c; k <= n; k++) m[r]![k]! -= f * m[c]![k]!;
      }
    }
    const v = m.map((row, i) => row[n]! / row[i]!);
    return this.parts
      .map(p => p.draw((v[at(p.a)]! - v[at(p.b)]! + p.volts) / p.ohms))
      .join("");
  }

  /** Draws, and throws if the lamps don't do what the picture is meant to show. */
  expect(...levels: ("bright" | "dim" | "dark")[]): string {
    const body = this.draw();
    const got = this.lamps.map(i =>
      i > 0.65 ? "bright" : i > 0.1 ? "dim" : "dark",
    );
    if (got.join() !== levels.join())
      throw new Error(`Lamps are ${got.join()}, not ${levels.join()}`);
    return body;
  }
}

const divider = (x1: number, y1: number, x2: number, y2: number) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d9dcd3" stroke-width="5"/>`;

/** One loop, with the switch open and then closed. */
function switchLoop(): Diagram {
  const panel = (ox: number, closed: boolean) => {
    const [l, r, t, b] = [ox + 90, ox + 490, 220, 620];
    const c = new Circuit()
      .wire(
        [
          [l, 404],
          [l, t],
          [l + 130, t],
        ],
        [0],
      )
      .switch(l + 130, t, closed)
      .wire(
        [
          [l + 260, t],
          [r, t],
          [r, 370],
        ],
        [0],
      )
      .lamp(r, 420, "y")
      .wire(
        [
          [r, 470],
          [r, b],
          [l, b],
          [l, 436],
        ],
        [1],
      )
      .battery(l, 420);
    return (
      big(
        ox + 290,
        66,
        closed ? "Switch closed" : "Switch open",
        "middle",
        56,
      ) +
      c.expect(closed ? "bright" : "dark") +
      big(l + 75, 440, "Battery", "start") +
      big(r - 20, 560, closed ? "Bulb on" : "Bulb off", "end")
    );
  };
  return {
    width: 1220,
    height: 670,
    body: panel(0, false) + divider(610, 30, 610, 640) + panel(620, true),
  };
}

function rheostat(): Diagram {
  const panel = (oy: number, share: number, title: string, bright: boolean) => {
    const [l, r, y, b] = [100, 960, oy + 330, oy + 530];
    const [from, to] = [230, 710];
    const teeth = 12;
    const step = (to - from) / teeth;
    // the slider rests on the peak of a zigzag
    const peak = Math.round(share * teeth - 0.25);
    const slider = from + (peak + 0.25) * step;
    const zigzag = (x1: number, x2: number) => {
      const points: string[] = [`${x1} ${x1 === from ? y : y - 34}`];
      for (let i = 0; i < teeth; i++)
        for (const [at, dy] of [
          [0.25, -34],
          [0.75, 34],
        ] as const) {
          const x = from + (i + at) * step;
          if (x > x1 && x <= x2) points.push(`${x} ${y + dy}`);
        }
      if (x2 === to) points.push(`${to} ${y}`);
      return `M${points.join(" L")}`;
    };
    const ohms = (length: number) => (20 * length) / (to - from);
    const c = new Circuit()
      .battery(l, oy + 430)
      .wire([
        [l, oy + 414],
        [l, y],
        [from, y],
      ])
      .part([slider, y - 34], [to, y], ohms(to - slider), () =>
        stroke(zigzag(slider, to), 7, DEAD),
      )
      .part([from, y], [slider, y - 34], ohms(slider - from), () =>
        stroke(zigzag(from, slider), 12, ARROW),
      )
      .wire(
        [
          [slider, y - 34],
          [slider, oy + 190],
          [r, oy + 190],
          [r, oy + 310],
        ],
        [1],
      )
      .lamp(r, oy + 360, "y")
      .wire(
        [
          [r, oy + 410],
          [r, b],
          [l, b],
          [l, oy + 446],
        ],
        [1],
      );
    return (
      big(40, oy + 70, title, "start", 56) +
      c.expect(bright ? "bright" : "dim") +
      `<path d="M${slider - 26} ${y - 92} L${slider + 26} ${y - 92} L${slider} ${y - 36} Z" fill="${INK}"/>` +
      dot(to, y, 9, "#fff") +
      big(slider - 45, y - 70, "Slider", "end") +
      big(600, y + 105, "Resistive strip") +
      big(l + 75, oy + 450, "Battery", "start") +
      big(r - 75, oy + 480, "Bulb", "end")
    );
  };
  return {
    width: 1080,
    height: 1180,
    body:
      panel(0, 0.18, "Short path: bright", true) +
      divider(40, 590, 1040, 590) +
      panel(600, 0.86, "Long path: dim", false),
  };
}

function spdt(): Diagram {
  const panel = (oy: number, up: boolean) => {
    const [l, r, b] = [110, 970, oy + 540];
    const common: Point = [330, oy + 260];
    const a: Point = [480, oy + 170];
    const z: Point = [480, oy + 350];
    const c = new Circuit()
      .battery(l, oy + 380)
      .wire([[l, oy + 364], [l, oy + 260], common], [1])
      .wire([a, [720, oy + 170]], [0])
      .wire([z, [720, oy + 350]], [0])
      .throwTo(common, up ? a : z, up ? z : a)
      .lamp(770, oy + 170, "x")
      .lamp(770, oy + 350, "x")
      .wire(
        [
          [820, oy + 170],
          [r, oy + 170],
          [r, oy + 350],
        ],
        [1],
      )
      .wire([
        [820, oy + 350],
        [r, oy + 350],
      ])
      .wire(
        [
          [r, oy + 350],
          [r, b],
          [l, b],
          [l, oy + 396],
        ],
        [1],
      );
    return (
      c.expect(
        ...(up ? (["bright", "dark"] as const) : (["dark", "bright"] as const)),
      ) +
      dot(r, oy + 350, 10) +
      big(common[0] - 5, common[1] + (up ? 66 : -40), "Common") +
      big(a[0], a[1] - 34, "A") +
      big(z[0], z[1] + 68, "B") +
      big(770, oy + 58, "Bulb A") +
      big(770, oy + 506, "Bulb B") +
      big(l + 75, oy + 400, "Battery", "start")
    );
  };
  return {
    width: 1080,
    height: 1210,
    body: panel(0, true) + divider(40, 595, 1040, 595) + panel(625, false),
  };
}

function threeWay(): Diagram {
  const panel = (oy: number, up: boolean) => {
    const [l, r, b, m] = [110, 1090, oy + 530, oy + 260];
    const one: Point = [250, m];
    const two: Point = [830, m];
    const [a1, b1]: Point[] = [
      [390, oy + 180],
      [390, oy + 340],
    ];
    const [a2, b2]: Point[] = [
      [690, oy + 180],
      [690, oy + 340],
    ];
    const c = new Circuit()
      .battery(l, oy + 400)
      .wire([[l, oy + 384], [l, m], one], [0])
      .wire([a1!, a2!], [0])
      .wire([b1!, b2!], [0])
      .throwTo(one, a1!, b1!)
      .throwTo(two, up ? a2! : b2!, up ? b2! : a2!)
      .wire([two, [r, m], [r, oy + 330]], [0])
      .lamp(r, oy + 380, "y")
      .wire(
        [
          [r, oy + 430],
          [r, b],
          [l, b],
          [l, oy + 416],
        ],
        [1],
      );
    return (
      big(
        40,
        oy + 66,
        up ? "Same traveler: light on" : "Different travelers: light off",
        "start",
        56,
      ) +
      c.expect(up ? "bright" : "dark") +
      big(275, oy + 435, "Switch 1", "start") +
      big(810, oy + 435, "Switch 2", "end") +
      big(540, oy + 142, "Traveler") +
      big(540, oy + 318, "Traveler")
    );
  };
  return {
    width: 1220,
    height: 1190,
    body: panel(0, true) + divider(40, 592, 1180, 592) + panel(620, false),
  };
}

function seriesParallel(): Diagram {
  const [T, B, M] = [190, 510, 350];
  const series = (ox: number, oy: number, removed: boolean) => {
    const [l, r] = [ox + 90, ox + 610];
    const c = new Circuit()
      .battery(l, oy + M)
      .wire([
        [l, oy + M - 16],
        [l, oy + T],
        [l + 80, oy + T],
      ])
      .switch(l + 80, oy + T, true)
      .wire(
        [
          [l + 210, oy + T],
          [l + 370, oy + T],
        ],
        [0],
      )
      .lamp(l + 420, oy + T, "x")
      .wire([
        [l + 470, oy + T],
        [r, oy + T],
        [r, oy + M - 50],
      ]);
    if (removed) c.emptySocket(r, oy + M, "y");
    else c.lamp(r, oy + M, "y");
    c.wire(
      [
        [r, oy + M + 50],
        [r, oy + B],
        [l, oy + B],
        [l, oy + M + 16],
      ],
      [1],
    );
    return removed ? c.expect("dark") : c.expect("dim", "dim");
  };
  const parallel = (ox: number, oy: number, removed: boolean) => {
    const [l, p, r] = [ox + 90, ox + 380, ox + 615];
    const c = new Circuit()
      .battery(l, oy + M)
      .wire([
        [l, oy + M - 16],
        [l, oy + T],
        [l + 80, oy + T],
      ])
      .switch(l + 80, oy + T, true)
      .wire(
        [
          [l + 210, oy + T],
          [p, oy + T],
        ],
        [0],
      )
      .wire([
        [p, oy + T],
        [p, oy + M - 50],
      ])
      .wire(
        [
          [p, oy + T],
          [r, oy + T],
          [r, oy + M - 50],
        ],
        [0],
      )
      .lamp(p, oy + M, "y");
    if (removed) c.emptySocket(r, oy + M, "y");
    else c.lamp(r, oy + M, "y");
    c.wire([
      [p, oy + M + 50],
      [p, oy + B],
    ])
      .wire(
        [
          [r, oy + M + 50],
          [r, oy + B],
          [p, oy + B],
        ],
        [1],
      )
      .wire(
        [
          [p, oy + B],
          [l, oy + B],
          [l, oy + M + 16],
        ],
        [0],
      );
    return (
      (removed ? c.expect("bright") : c.expect("bright", "bright")) +
      dot(p, oy + T, 10) +
      dot(p, oy + B, 10)
    );
  };
  const S = 730;
  const R = 590;
  let body = series(0, 0, false) + parallel(S, 0, false);
  body += series(0, R, true) + parallel(S, R, true);
  body += big(350, 70, "Series: both dim", "middle", 58);
  body += big(S + 350, 70, "Parallel: both bright", "middle", 58);
  body += big(350, R + 70, "One out: all dark", "middle", 58);
  body += big(S + 350, R + 70, "One out: other stays lit", "middle", 58);
  body += divider(S - 5, 30, S - 5, 1140) + divider(40, 575, 1420, 575);
  return { width: 1460, height: 1160, body };
}

function bell(): Diagram {
  const A = 850; // the armature's resting line
  const c = new Circuit();
  let body = "";
  // gong and coil core sit behind the wires
  body += `<circle cx="660" cy="720" r="125" fill="#d9c27a" stroke="${INK}" stroke-width="7"/>${dot(660, 720, 13)}`;
  body += `<rect x="470" y="398" width="330" height="44" fill="#9aa3a6" stroke="${INK}" stroke-width="5"/>`;
  c.battery(110, 480)
    .wire(
      [
        [110, 464],
        [110, 150],
        [250, 150],
      ],
      [1],
    )
    // the push button, held down: its bar bridges both contacts
    .part([250, 150], [390, 150], 0.001, () => {
      return (
        stroke("M250 128 L390 128", 12, ARROW) +
        stroke("M320 128 L320 66", 9) +
        stroke("M285 62 L355 62", 18) +
        dot(250, 150, 12, "#fff") +
        dot(390, 150, 12, "#fff")
      );
    })
    .wire(
      [
        [390, 150],
        [520, 150],
        [520, 385],
      ],
      [0],
    )
    .part([520, 385], [740, 385], 5, () => {
      let turns = "";
      for (let x = 520; x <= 740; x += 27.5)
        turns += stroke(`M${x} 385 L${x - 12} 455`, 15, ARROW);
      return turns;
    })
    .wire(
      [
        [740, 385],
        [740, 190],
        [A, 190],
      ],
      [0],
    )
    // the armature: a spring at the top carries the current to the contact
    .part([A, 190], [A + 6, 320], 0.001, () =>
      stroke(`M${A} 190 L${A} 340`, 11, ARROW),
    )
    .part([A + 6, 320], [A + 50, 320], 0.001, () => "")
    .wire(
      [
        [A + 50, 320],
        [1185, 320],
        [1185, 890],
        [110, 890],
        [110, 496],
      ],
      [1, 2],
    );
  body += c.draw();
  // fixed post, iron armature, hammer
  body += `<rect x="${A - 46}" y="150" width="92" height="42" fill="#5a4632" stroke="${INK}" stroke-width="5"/>`;
  body += stroke(`M${A} 480 L${A} 720`, 9);
  body += `<rect x="${A - 15}" y="345" width="30" height="150" fill="#9aa3a6" stroke="${INK}" stroke-width="5"/>`;
  body += `<circle cx="${A}" cy="720" r="32" fill="${INK}"/>`;
  // contact screw, its tip on the spring
  body += `<path d="M${A + 6} 320 L${A + 34} 304 L${A + 120} 304 L${A + 120} 336 L${A + 34} 336 Z" fill="${MARK}" stroke="${INK}" stroke-width="5"/><rect x="${A + 120}" y="292" width="24" height="56" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`;
  body += big(185, 500, "Battery", "start");
  body += big(400, 88, "Push button", "start");
  body += big(455, 440, "Coil", "end");
  body +=
    big(A + 45, 440, "Iron", "start") + big(A + 45, 494, "armature", "start");
  body += big(910, 262, "Contact screw", "start", 46);
  body += big(A + 45, 738, "Hammer", "start");
  body += big(515, 738, "Gong", "end");
  return { width: 1240, height: 940, body };
}

/** A dry cell on its side, with + at the right-hand end. */
const cell = (x: number, y: number, w: number, h: number) =>
  `<rect x="${x + w}" y="${y + h * 0.3}" width="20" height="${h * 0.4}" fill="#aab2b5" stroke="${INK}" stroke-width="5"/>` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#4d5a5f" stroke="${INK}" stroke-width="5"/>` +
  `<rect x="${x + w * 0.7}" y="${y}" width="${w * 0.3}" height="${h}" rx="10" fill="${MARK}" stroke="${INK}" stroke-width="5"/>` +
  text(x + w * 0.85, y + h / 2 + 24, "+", { size: 70, weight: 700 }) +
  text(x + w * 0.12, y + h / 2 + 22, "−", {
    size: 70,
    weight: 700,
    fill: "#fff",
  });

function electromagnet(): Diagram {
  const y = 250;
  let body = "";
  // nail: head on the left, point on the right
  body += `<rect x="200" y="${y - 24}" width="740" height="48" fill="#aab2b5" stroke="${INK}" stroke-width="5"/>`;
  body += `<rect x="172" y="${y - 58}" width="30" height="116" rx="8" fill="#aab2b5" stroke="${INK}" stroke-width="5"/>`;
  body += `<path d="M938 ${y - 24} L1050 ${y} L938 ${y + 24} Z" fill="#aab2b5" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // Every turn crosses the front from top to bottom, then goes behind.
  // The two free ends leave from the bottom.
  const turn = (x: number) =>
    stroke(`M${x} ${y - 36} L${x - 16} ${y + 36}`, 25, INK) +
    stroke(`M${x} ${y - 36} L${x - 16} ${y + 36}`, 18, ARROW);
  const wire = (d: string) => stroke(d, 19, INK) + stroke(d, 12, ARROW);
  // + end: up behind the nail at the right, over the top and down the front
  body += wire(`M704 610 L880 610 L880 ${y + 30}`);
  body += wire(`M394 610 L300 610 L300 ${y + 36}`);
  body += `<rect x="864" y="${y - 24}" width="32" height="48" fill="#aab2b5"/>`;
  body += line(860, y - 24, 900, y - 24) + line(860, y + 24, 900, y + 24);
  for (let x = 316; x <= 880; x += 28.2) body += turn(x);
  body += cell(400, 545, 280, 130);
  body += head(880, 450, -90) + head(300, 450, 90);
  // paper clips hanging from the point
  for (const [cx, cy, tilt] of [
    [975, y + 74, 8],
    [1030, y + 66, -14],
  ] as const)
    body += `<g transform="translate(${cx} ${cy}) rotate(${tilt})">${stroke("M-14 40 L-14 -42 A14 14 0 0 1 14 -42 L14 50 A11 11 0 0 1 -8 50 L-8 -26 A8 8 0 0 1 8 -26 L8 34", 5)}</g>`;
  body += big(540, 520, "Battery");
  body += big(600, 130, "Coil of insulated wire") + line(600, 150, 600, y - 48);
  body += big(150, 130, "Iron nail") + line(150, 150, 215, y - 26);
  body += big(1030, 460, "Paper clips");
  return { width: 1200, height: 710, body };
}

function motor(): Diagram {
  const y = 330;
  let body = "";
  body += `<rect x="150" y="640" width="900" height="44" rx="8" fill="#cdb489" stroke="${INK}" stroke-width="5"/>`;
  // magnet under the coil
  body += `<rect x="480" y="566" width="240" height="72" rx="8" fill="#7d868a" stroke="${INK}" stroke-width="5"/>`;
  // coil of several turns, in the plane of the page
  for (const r of [178, 166, 154, 142])
    body += `<circle cx="600" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="600" cy="${y}" r="${r}" fill="none" stroke="#c8722c" stroke-width="7"/>`;
  // its two straight ends, resting in the supports
  const end = (x1: number, x2: number) =>
    stroke(`M${x1} ${y} L${x2} ${y}`, 20, INK) +
    stroke(`M${x1} ${y} L${x2} ${y}`, 13, "#c8722c");
  body += end(215, 424) + end(776, 985);
  // left end: bare metal all round; right end: bare on its lower half only
  body += `<rect x="215" y="${y - 7}" width="140" height="14" fill="#fff"/>`;
  body += `<rect x="845" y="${y}" width="140" height="7" fill="#fff"/>`;
  for (const x of [285, 915]) {
    // a wire loop, seen edge-on: the axle passes through and rests on its bottom
    const post = `M${x} 640 L${x} ${y + 26}`;
    const front = `M${x} ${y - 62} A20 38 0 0 0 ${x} ${y + 14}`;
    const back = `M${x} ${y - 62} A20 38 0 0 1 ${x} ${y + 14}`;
    body += stroke(post, 17, INK) + stroke(post, 10, "#aab2b5");
    body += stroke(front, 15, INK) + stroke(front, 9, "#aab2b5");
    body += stroke(back, 15, INK) + stroke(back, 9, "#aab2b5");
    // the axle in front of the far side of the loop
    const [top, bottom] = x === 285 ? ["#fff", "#fff"] : ["#c8722c", "#fff"];
    body += `<rect x="${x}" y="${y - 10}" width="34" height="20" fill="${INK}"/><rect x="${x}" y="${y - 7}" width="34" height="7" fill="${top}"/><rect x="${x}" y="${y}" width="34" height="7" fill="${bottom}"/>`;
  }
  // battery
  const wire = (d: string) => stroke(d, 11, ARROW);
  body +=
    wire("M285 640 L285 770 L456 770") + wire("M915 640 L915 770 L764 770");
  body += cell(460, 705, 280, 130);
  body += head(850, 770, 0) + head(915, 725, -90, 0.9);
  body += head(360, 770, 0) + head(285, 725, 90, 0.9);
  // spin about the axle
  body += stroke(`M1040 ${y + 62} A34 72 0 1 0 1034 ${y - 60}`, 11, ARROW);
  body += head(1040, y - 56, 200, 1);
  body += big(1130, y - 70, "Spin");
  body += big(600, y + 18, "Coil");
  body += text(600, 619, "Magnet", { size: 48, weight: 700, fill: "#fff" });
  body += big(240, 560, "Support", "end") + big(960, 560, "Support", "start");
  body += big(600, 900, "Battery");
  body += big(285, 200, "All bare") + line(285, 218, 240, y - 14);
  body += big(935, 200, "Half bare") + line(935, 218, 965, y + 3);
  return { width: 1240, height: 925, body };
}

function breakers(): Diagram {
  const panel = (
    x: number,
    name: string,
    at: number,
    arrow: "up" | "down" | "",
    below: string,
  ) => {
    let out = big(x, 66, name, "middle", 52);
    out += `<rect x="${x - 95}" y="100" width="190" height="450" rx="14" fill="#3c4447" stroke="${INK}" stroke-width="5"/>`;
    out += `<rect x="${x - 42}" y="180" width="84" height="290" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    out += text(x, 160, "ON", { size: 48, weight: 700, fill: "#fff" });
    out += text(x, 530, "OFF", { size: 48, weight: 700, fill: "#fff" });
    const y = 325 + at * 95;
    out += `<rect x="${x - 58}" y="${y - 40}" width="116" height="80" rx="10" fill="${at === 0 ? MARK : "#aab2b5"}" stroke="${INK}" stroke-width="6"/>`;
    if (arrow) {
      const [from, to] = arrow === "up" ? [470, 220] : [325, 430];
      out += stroke(`M${x + 130} ${from} L${x + 130} ${to}`, 14, ARROW);
      out += head(x + 130, to, arrow === "up" ? -90 : 90, 1.5);
    }
    return out + big(x, 620, below, "middle", 52);
  };
  return {
    width: 1320,
    height: 660,
    body:
      panel(150, "Working", -1, "", "On") +
      panel(460, "Tripped", 0, "", "Middle") +
      panel(770, "First", 1, "down", "Fully off") +
      panel(1110, "Then", -1, "up", "Back on"),
  };
}

function roomPlan(): Diagram {
  const [L, T, R, B] = [90, 80, 1090, 780];
  let body = `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="#fff" stroke="${INK}" stroke-width="22"/>`;
  // window in the top wall
  body += `<rect x="450" y="${T - 12}" width="280" height="24" fill="#fff" stroke="${INK}" stroke-width="5"/>${line(450, T, 730, T)}`;
  body += big(590, T + 72, "Window");
  // door at the lower left, hinged at its bottom end and swinging in
  body += `<rect x="${L - 13}" y="560" width="26" height="170" fill="#fff"/>`;
  body += stroke(`M${L} 730 L${L + 170} 730`, 8);
  body += stroke(
    `M${L} 560 A170 170 0 0 1 ${L + 170} 730`,
    4,
    MUTED,
    `stroke-dasharray="10 10"`,
  );
  body += big(L + 195, 715, "Door", "start");
  const tag = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="36" fill="${MARK}" stroke="${INK}" stroke-width="4"/>${big(x, y + 17, "12", "middle", 46)}`;
  const outlet = (x: number, y: number, upright: boolean) => {
    const [w, h] = upright ? [40, 74] : [74, 40];
    return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  };
  // switch by the door, joined to the ceiling light
  body += stroke(
    "M160 480 Q360 330 545 430",
    6,
    ARROW,
    `stroke-dasharray="20 16"`,
  );
  body +=
    `<circle cx="590" cy="440" r="48" fill="#fff" stroke="${INK}" stroke-width="7"/>` +
    stroke("M556 406 L624 474 M624 406 L556 474", 6);
  body += tag(690, 440);
  body += big(132, 505, "S", "middle", 76) + tag(205, 535);
  body += outlet(270, T + 32, false) + tag(270, T + 100);
  body += outlet(L + 32, 280, true) + tag(L + 105, 280);
  body += outlet(R - 32, 420, true) + tag(R - 105, 420);
  body += outlet(760, B - 32, false) + tag(760, B - 100);
  // key
  body +=
    `<circle cx="135" cy="870" r="32" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    stroke("M112 847 L158 893 M158 847 L112 893", 5) +
    big(185, 888, "Light", "start");
  body += big(370, 894, "S", "middle", 68) + big(405, 888, "Switch", "start");
  body += outlet(655, 870, false) + big(710, 888, "Outlet", "start");
  body += tag(945, 870) + big(995, 888, "Breaker", "start", 50);
  return { width: 1220, height: 930, body };
}

function gridFlow(): Diagram {
  let body = "";
  const ground = (y: number) => line(30, y, 1370, y, `stroke-width="5"`);
  const G1 = 400;
  const G2 = 930;
  body += ground(G1) + ground(G2);
  // a finned tank with bushings
  const transformer = (x: number, g: number, bushing: number) => {
    let out = `<rect x="${x - 60}" y="${g - 120}" width="120" height="120" fill="#9fb0b5" stroke="${INK}" stroke-width="6"/>`;
    for (const dx of [-30, 0, 30]) out += line(x + dx, g - 105, x + dx, g - 15);
    for (const dx of [-32, 32])
      out += `<rect x="${x + dx - 9}" y="${g - 120 - bushing}" width="18" height="${bushing}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    return out;
  };
  const tower = (x: number, g: number, h: number) =>
    stroke(
      `M${x - 44} ${g} L${x} ${g - h} L${x + 44} ${g} M${x - 34} ${g - h * 0.24} L${x + 23} ${g - h * 0.48} M${x + 34} ${g - h * 0.24} L${x - 23} ${g - h * 0.48} M${x - 70} ${g - h * 0.72} L${x + 70} ${g - h * 0.72}`,
      6,
    );
  const sag = (x1: number, y1: number, x2: number, y2: number) =>
    stroke(
      `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 34} ${x2} ${y2}`,
      6,
      ARROW,
    );
  // row 1: turbine, step-up transformer, towers
  body += stroke(`M170 ${G1} L170 190`, 13);
  for (const a of [-90, 30, 150])
    body += `<path d="M0 -9 L112 0 L0 9 Z" fill="#fff" stroke="${INK}" stroke-width="5" transform="translate(170 185) rotate(${a})"/>`;
  body += dot(170, 185, 12, "#fff");
  body += stroke(`M170 ${G1 - 45} L450 ${G1 - 45}`, 6, ARROW);
  body += transformer(510, G1, 46);
  const T = 290;
  const arm = G1 - T * 0.72;
  const hung = arm + 34;
  const insulator = (x: number, y: number) =>
    `<rect x="${x - 8}" y="${y}" width="16" height="30" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  body += tower(810, G1, T) + tower(1090, G1, T);
  body += insulator(752, arm + 2) + insulator(1032, arm + 2);
  body +=
    sag(542, G1 - 166, 752, hung) +
    sag(752, hung, 1032, hung) +
    sag(1032, hung, 1385, hung - 10);
  body += big(170, 470, "Generator") + big(510, 470, "Voltage up");
  body += big(960, 470, "Transmission lines");
  // row 2: substation, poles, pole transformer, house
  const pole = 660;
  body += sag(20, 640, 128, G2 - 196) + transformer(160, G2, 76);
  body += insulator(450, pole - 32) + insulator(784, pole - 32);
  body += stroke(`M420 ${G2} L420 620 M365 ${pole} L475 ${pole}`, 11);
  body += stroke(`M740 ${G2} L740 620 M685 ${pole} L795 ${pole}`, 11);
  body += `<rect x="752" y="690" width="64" height="92" rx="10" fill="#9fb0b5" stroke="${INK}" stroke-width="6"/>`;
  body +=
    sag(192, G2 - 196, 450, pole - 34) +
    sag(450, pole - 34, 784, pole - 34) +
    stroke(`M784 ${pole - 34} L804 ${pole - 10} L800 690`, 6, ARROW) +
    sag(816, 735, 1060, 780);
  body += `<path d="M1030 ${G2} L1030 780 L1170 670 L1310 780 L1310 ${G2} Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  body += `<rect x="1140" y="830" width="64" height="${G2 - 830}" fill="#cdb489" stroke="${INK}" stroke-width="5"/><rect x="1230" y="815" width="50" height="50" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="1060" y="815" width="50" height="50" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  body += big(180, 1000, "Substation:") + big(180, 1056, "voltage down");
  body += big(620, 1000, "Distribution lines");
  body += big(850, 640, "Down again", "start") + line(880, 655, 822, 698);
  body += big(1170, 1000, "Home");
  return { width: 1400, height: 1085, body };
}

const SKIN = "#c68a5e";
const COAT = "#3f7f93";

/** The car, nose to the left, wheels on the ground at y = 0. */
function car(): string {
  let out = `<path d="M10 -62 L22 -128 Q90 -150 170 -158 L262 -246 Q280 -260 310 -260 L500 -260 Q530 -260 548 -240 L610 -160 Q672 -150 676 -120 L678 -62 Z" fill="#dfe4e2" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  out += `<path d="M206 -160 L282 -234 L386 -234 L386 -160 Z M408 -234 L500 -234 L560 -160 L408 -160 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  out += `<path d="M206 -160 L206 -66 M396 -234 L396 -66" fill="none" stroke="${INK}" stroke-width="4"/><path d="M340 -138 L372 -138" stroke="${INK}" stroke-width="8"/>`;
  for (const x of [140, 555])
    out += `<circle cx="${x}" cy="-52" r="52" fill="${INK}"/><circle cx="${x}" cy="-52" r="24" fill="#dfe4e2"/>`;
  return out;
}

/** The car from behind, on fire at the front, its right-hand door open. */
function carFromBehind(): string {
  const flame = (x: number, h: number) =>
    `<path d="M${x - 40} -250 Q${x - 50} ${-250 - h * 0.5} ${x - 6} ${-250 - h} Q${x + 4} ${-250 - h * 0.6} ${x + 26} ${-250 - h * 0.7} Q${x + 52} ${-250 - h * 0.3} ${x + 40} -250 Z" fill="${MARK}" stroke="${ARROW}" stroke-width="7" stroke-linejoin="round"/>`;
  let out = flame(120, 90) + flame(190, 130) + flame(260, 80);
  out += `<path d="M340 -225 L430 -235 L430 -70 L345 -60 Z" fill="#b9c2bf" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  for (const x of [48, 292])
    out += `<rect x="${x}" y="-70" width="60" height="70" rx="12" fill="${INK}"/>`;
  out += `<path d="M30 -45 L30 -160 L75 -270 Q80 -280 95 -280 L305 -280 Q320 -280 325 -270 L370 -160 L370 -45 Z" fill="#dfe4e2" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  out += `<path d="M75 -165 L108 -255 L292 -255 L325 -165 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  out += `<rect x="42" y="-140" width="52" height="30" fill="${ARROW}"/><rect x="306" y="-140" width="52" height="30" fill="${ARROW}"/><rect x="150" y="-115" width="100" height="40" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  return out;
}

/** Someone upright, seen from the side, facing right. Feet together at y = 0. */
function upright(bent: boolean): string {
  const legs = bent ? "M0 -165 L34 -108 L4 -62 L4 -30" : "M0 -165 L4 -30";
  return (
    `<circle cx="6" cy="-318" r="34" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>` +
    stroke(legs, 50) +
    stroke(legs, 40, "#4d5a5f") +
    `<path d="M-24 0 L-24 -30 L26 -30 Q56 -26 58 0 Z" fill="${INK}"/>` +
    `<rect x="-34" y="-280" width="70" height="132" rx="28" fill="${COAT}" stroke="${INK}" stroke-width="5"/>` +
    // both arms folded in against the chest
    stroke("M-6 -254 L-2 -196 L40 -226", 30) +
    stroke("M-6 -254 L-2 -196 L40 -226", 20, "#2f6272") +
    `<circle cx="42" cy="-228" r="13" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`
  );
}

/** Stay in the car; leave only for fire. The wire lies on the far side. */
function downedLine(): Diagram {
  const ground = (x1: number, x2: number, y: number) =>
    `<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="${INK}" stroke-width="6"/>`;
  const wire = (d: string) => stroke(d, 10, INK);
  const bolt = (x: number, y: number) =>
    `<path d="M${x} ${y} l-24 40 h20 l-12 38 l42 -52 h-22 l16 -26 Z" fill="${MARK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  let body = `<rect x="10" y="10" width="1180" height="560" rx="18" fill="#eef3e6" stroke="${INK}" stroke-width="8"/>`;
  body += big(600, 88, "Stay in the car. Call 911.", "middle", 68);
  // the broken line comes down across the hood
  body += ground(50, 1150, 520);
  body += stroke("M110 520 L110 130 M60 170 L160 170", 14);
  body += `<g transform="translate(330 520)">${car()}</g>`;
  body += wire("M150 170 Q280 330 400 384 Q440 372 465 366");
  body += bolt(432, 290);
  // driver: head in the front window, phone at the ear
  body += `<g transform="translate(40 0)"><path d="M562 360 L566 340 Q572 322 594 322 Q622 322 628 340 L632 360 Z" fill="${COAT}" stroke="${INK}" stroke-width="4"/><circle cx="596" cy="312" r="20" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><rect x="608" y="296" width="13" height="30" rx="4" fill="${INK}" transform="rotate(12 614 311)"/>${stroke("M626 352 L632 332 L620 320", 12)}${stroke("M626 352 L632 332 L620 320", 6, SKIN)}</g>`;
  // leaving
  body += big(600, 656, "Only if it’s on fire:", "middle", 60);
  const g = 1130;
  body += ground(40, 1160, g);
  // the wire lies over the far side of the car
  body += `<g transform="translate(20 ${g})">${carFromBehind()}</g>`;
  body += wire(`M20 720 Q40 850 108 ${g - 275}`) + bolt(66, 760);
  body += `<g transform="translate(590 ${g - 78})">${upright(true)}</g>`;
  body +=
    stroke(`M462 ${g - 300} L520 ${g - 300}`, 12, ARROW) +
    head(528, g - 300, 0, 1.2);
  body +=
    big(590, g + 66, "1. Jump clear") +
    big(590, g + 124, "feet together", "middle", 48);
  body += `<g transform="translate(925 ${g})">${upright(false)}</g>`;
  body +=
    stroke(`M1010 ${g - 60} L1110 ${g - 60}`, 12, ARROW) +
    head(1120, g - 60, 0, 1.2);
  body +=
    big(975, g + 66, "2. Shuffle away") +
    big(975, g + 124, "feet on the ground", "middle", 48);
  return { width: 1200, height: 1290, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "downed-line-stay-in-car": downedLine,
  "electromagnet-around-nail": electromagnet,
  "electric-bell-circuit": bell,
  "breaker-reset-steps": breakers,
  "room-wiring-plan": roomPlan,
  "grid-voltage-steps": gridFlow,
  "circuit-switch-open-closed": switchLoop,
  "simple-motor-parts": motor,
  "rheostat-slider-circuit": rheostat,
  "spdt-switch-circuit": spdt,
  "three-way-switch-circuit": threeWay,
  "series-parallel-circuits": seriesParallel,
};
