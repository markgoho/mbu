import { ARROW, INK, line, text, type Diagram } from "./draw";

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

export const diagrams: Record<string, () => Diagram> = {
  "hook-removal-string-method": hookStringMethod,
};
