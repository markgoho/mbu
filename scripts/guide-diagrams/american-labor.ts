import { INK, MARK, text, type Diagram } from "./draw";

/** Milestones named on the page, spaced by year. */
function timeline(): Diagram {
  const y = (year: number) => 60 + (year - 1780) * 7.4;
  // [year, words, row for the words when two dates sit close together]
  const events: [number, string, number?][] = [
    [1786, "Philadelphia printers strike"],
    [1869, "Knights of Labor founded"],
    [1886, "AFL founded"],
    [1911, "Triangle factory fire"],
    [1935, "Wagner Act: right to unionize", 1931.5],
    [1938, "Minimum wage, overtime pay", 1942],
    [1955, "AFL and CIO join"],
    [1970, "OSHA: safer workplaces"],
  ];
  const body =
    `<path d="M70 20 V1560" stroke="${INK}" stroke-width="14"/>` +
    events
      .map(([year, words, row]) => {
        const [a, b] = [y(year), y(row ?? year)];
        return (
          `<path d="M70 ${a} L130 ${b} H160" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="70" cy="${a}" r="${row ? 11 : 24}" fill="${MARK}" stroke="${INK}" stroke-width="5"/>` +
          text(175, b + 20, String(year), {
            size: 62,
            weight: 700,
            anchor: "start",
          }) +
          text(340, b + 19, words, { size: 54, anchor: "start" })
        );
      })
      .join("");
  return { width: 1140, height: 1570, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "labor-milestones-by-year": timeline,
};
