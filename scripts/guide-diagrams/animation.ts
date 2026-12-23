import { INK, type Diagram } from "./draw";
import { label } from "./shared/figure";
import { big, box, stroke } from "./shared/shop";

const BALL = "#d3202e";

/** Height of a dropped ball, 0 at the ground and 1 at the start. */
function frames(): Diagram {
  const heights = [1, 0.75, 0, 0.42, 0.56, 0.42];
  const body = heights
    .map((h, i) => {
      const [x, y] = [40 + (i % 3) * 420, 40 + Math.floor(i / 3) * 440];
      return (
        box(x, y, 380, 300, "#f2f6fa") +
        stroke(`M${x + 6} ${y + 250} H${x + 374}`, 8) +
        `<circle cx="${x + 55 + i * 54}" cy="${y + 212 - h * 165}" r="34" fill="${BALL}" stroke="${INK}" stroke-width="5"/>` +
        big(x + 190, y + 370, `${i + 1}`, "middle", 60)
      );
    })
    .join("");
  return { width: 1300, height: 880, body };
}

/** Same ball, same area: only the shape changes. */
function squash(): Diagram {
  const ball = (x: number, y: number, long: number, turn: number) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})"><ellipse rx="${(62 * long).toFixed(1)}" ry="${(62 / long).toFixed(1)}" fill="${BALL}" stroke="${INK}" stroke-width="5"/></g>`;
  const path =
    "M150 170 C330 170 480 330 560 648 M720 648 C800 330 950 170 1130 170";
  const body =
    stroke(path, 5, "#8a9388", 'stroke-dasharray="16 14"') +
    stroke("M40 710 H1240", 9) +
    ball(150, 170, 1, 0) +
    ball(362, 262, 1.14, 43) +
    ball(503, 470, 1.4, 68) +
    ball(640, 664, 1.5, 0) +
    ball(777, 470, 1.4, -68) +
    ball(918, 262, 1.14, -43) +
    ball(1130, 170, 1, 0) +
    label(150, 300, "Round", 58, "middle", 700) +
    label(1130, 300, "Round", 58, "middle", 700) +
    label(410, 540, "Stretch", 58, "end", 700) +
    label(870, 540, "Stretch", 58, "start", 700) +
    label(640, 800, "Squash", 58, "middle", 700);
  return { width: 1280, height: 840, body };
}

export const diagrams = {
  "six-frames-one-bounce": frames,
  "squash-on-impact": squash,
};
