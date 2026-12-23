/** Programming: what devices decide, and one program in two languages. */
import { type Diagram, INK, text } from "./draw";
import { deskPosture } from "./shared/desk";
import { arrow } from "./shared/shop";

function devices(): Diagram {
  const rows: [string, string[], string[], string[]][] = [
    ["Thermostat", ["Room is", "62°F"], ["Below", "68°F?"], ["Heat", "turns on"]],
    ["Smartwatch", ["Pulse is", "160"], ["Above", "your limit?"], ["Watch", "buzzes"]],
    ["Microwave", ["Door", "opens"], ["Is it", "running?"], ["Heating", "stops"]],
  ];
  const cell = (x: number, y: number, lines: string[], fill: string) =>
    `<rect x="${x}" y="${y}" width="330" height="150" rx="16" fill="${fill}" stroke="${INK}" stroke-width="5"/>` +
    lines
      .map((l, i) => text(x + 165, y + 64 + i * 56, l, { size: 50, weight: 600 }))
      .join("");
  const [a, b, c] = [20, 465, 910];
  return {
    width: 1260,
    height: 900,
    body:
      [
        [a, "Input"],
        [b, "Decision"],
        [c, "Output"],
      ]
        .map(([x, s]) =>
          text(Number(x) + 165, 62, String(s), { size: 58, weight: 800 }),
        )
        .join("") +
      rows
        .map(([name, input, decision, output], i) => {
          const y = 170 + i * 250;
          return (
            text(a, y - 22, name, { size: 52, weight: 700, anchor: "start" }) +
            cell(a, y, input, "#dbe7ee") +
            cell(b, y, decision, "#f6e3ae") +
            cell(c, y, output, "#dfe8d0") +
            arrow(a + 342, y + 75, b - 20, y + 75) +
            arrow(b + 342, y + 75, c - 20, y + 75)
          );
        })
        .join(""),
  };
}

function twoLanguages(): Diagram {
  // Both programs were run; each prints Hot day.
  const programs: [string, string[]][] = [
    ["Python", ["temp = 85", "if temp > 80:", '    print("Hot day")']],
    [
      "JavaScript",
      ["let temp = 85;", "if (temp > 80) {", '  console.log("Hot day");', "}"],
    ],
  ];
  const code = (x: number, y: number, line: string) =>
    `<text x="${x}" y="${y}" font-size="46" font-family="DejaVu Sans Mono, monospace" fill="${INK}" xml:space="preserve">${line.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>`;
  let y = 20;
  const panels = programs
    .map(([name, lines]) => {
      const h = 190 + lines.length * 64;
      const panel =
        `<rect x="20" y="${y}" width="960" height="${h}" rx="18" fill="#f5f3ec" stroke="${INK}" stroke-width="5"/>` +
        text(56, y + 70, name, { size: 58, weight: 800, anchor: "start" }) +
        lines.map((l, i) => code(56, y + 146 + i * 64, l)).join("") +
        text(56, y + h - 26, "Prints: Hot day", {
          size: 50,
          weight: 600,
          anchor: "start",
          fill: "#3f6627",
        });
      y += h + 30;
      return panel;
    })
    .join("");
  return { width: 1000, height: y - 10, body: panels };
}

export const diagrams: Record<string, () => Diagram> = {
  "coding-desk-setup": deskPosture,
  "three-devices-decide": devices,
  "one-program-two-languages": twoLanguages,
};
