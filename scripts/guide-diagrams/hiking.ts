import { ARROW, INK, LIGHT, MARK, text, type Diagram } from "./draw";

function tripPlan(): Diagram {
  const rows: [string, string, string][] = [
    ["Who", "4 Scouts and 2 adults", ""],
    ["What", "Day hike, 7 miles", ""],
    ["When", "Leave 9:00 am", "Back by 3:00 pm"],
    ["Where", "Mill Road trailhead,", "Ridge Trail to the pond"],
    ["Why", "Train for a 10-mile hike", ""],
  ];
  let b = `<rect x="8" y="50" width="1004" height="990" rx="26" fill="#b98d57" stroke="${INK}" stroke-width="7"/>`;
  b += `<rect x="50" y="110" width="920" height="890" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  b += `<path d="M350 118 V70 Q350 50 370 50 H440 Q450 8 510 8 Q570 8 580 50 H650 Q670 50 670 70 V118 Z" fill="#aab2b5" stroke="${INK}" stroke-width="6"/>`;
  let y = 150;
  for (const [name, one, two] of rows) {
    const high = two ? 204 : 138;
    if (name === "When")
      b += `<rect x="52" y="${y}" width="916" height="${high}" fill="${MARK}" opacity="0.55"/>`;
    b += text(84, y + 86, name, { anchor: "start", size: 60, weight: 800 });
    b += text(320, y + 84, one, { anchor: "start", size: 54 });
    if (two)
      b += text(320, y + 156, two, {
        anchor: "start",
        size: 54,
        weight: name === "When" ? 800 : 500,
      });
    y += high;
    if (name !== "Why")
      b += `<path d="M52 ${y} H968" stroke="${INK}" stroke-width="3"/>`;
  }
  return { width: 1020, height: 1050, body: b };
}

/** 4 miles, and 10 percent more each week. */
function tenPercent(): Diagram {
  const weeks = Array.from({ length: 11 }, (_, i) => 4 * 1.1 ** i);
  let b = `<rect width="1240" height="800" fill="${LIGHT}"/>`;
  const base = 650;
  weeks.forEach((miles, i) => {
    const x = 50 + i * 105;
    const high = miles * 48;
    const last = i === weeks.length - 1;
    b += `<rect x="${x}" y="${base - high}" width="84" height="${high}" fill="${last ? ARROW : "#7f9a63"}" stroke="${INK}" stroke-width="4"/>`;
    b += text(x + 42, base - high - 16, miles.toFixed(1).replace(".0", ""), {
      size: 46,
      weight: 700,
    });
    b += text(x + 42, base + 56, String(i + 1), { size: 46 });
  });
  b += `<path d="M30 ${base} H1210" stroke="${INK}" stroke-width="6"/>`;
  b += text(620, base + 120, "Week", { size: 50, weight: 700 });
  b += text(50, 90, "Longest hike, in miles", {
    anchor: "start",
    size: 54,
    weight: 700,
  });
  return { width: 1240, height: 800, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "trip-plan-five-ws": tripPlan,
  "ten-percent-hike-weeks": tenPercent,
};
