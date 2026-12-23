import { INK, MARK, text, type Diagram } from "./draw";

/** The crime triangle: take away one side and the crime doesn't happen. */
function crimeTriangle(): Diagram {
  const body =
    `<path d="M600 60 L1130 880 L70 880 Z" fill="#f2efe2" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/>
    <circle cx="600" cy="600" r="135" fill="${MARK}" stroke="${INK}" stroke-width="6"/>` +
    text(600, 622, "Crime", { size: 72, weight: 700 }) +
    `<g transform="translate(285 440) rotate(-57)">${text(0, 0, "Motivated offender", { size: 60, weight: 700 })}</g>
    <g transform="translate(915 440) rotate(57)">${text(0, 0, "Suitable target", { size: 60, weight: 700 })}</g>` +
    text(600, 960, "No one watching", { size: 60, weight: 700 });
  return { width: 1200, height: 1000, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "crime-triangle-sides": crimeTriangle,
};
