import { INK, LINE, MARK, text, type Diagram } from "./draw";
import { arrow } from "./shared/figure";

/** The same event told two ways. Both are right. */
function twoOrders(): Diagram {
  const band = (i: number, a: string, b: string, fill: string) => {
    const [y, h] = [130 + i * 230, 230];
    const edge = (yy: number) => 40 + ((yy - 130) / 690) * 190;
    return (
      `<path d="M${edge(y)} ${y} H${640 - edge(y)} L${640 - edge(y + h)} ${y + h} H${edge(y + h)} Z" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
      text(320, y + 105, a, { size: 50, weight: 700 }) +
      text(320, y + 165, b, { size: 46 })
    );
  };
  const step = (i: number, time: string, what: string, win = false) => {
    const y = 130 + i * 178;
    return (
      `<rect x="740" y="${y}" width="520" height="136" rx="18" fill="${win ? MARK : "#fff"}" stroke="${INK}" stroke-width="6"/>` +
      text(1000, y + 60, time, { size: 50, weight: 700 }) +
      text(1000, y + 112, what, { size: 46 }) +
      (i < 3 ? arrow(`M1000 ${y + 140} V${y + 172}`, 9) : "")
    );
  };
  const body =
    `<path d="M690 30 V850" stroke="${LINE}" stroke-width="4"/>` +
    text(320, 76, "Inverted pyramid", { size: 60, weight: 700 }) +
    text(1000, 76, "Chronological", { size: 60, weight: 700 }) +
    band(0, "Eagles win 3-2", "the main news", MARK) +
    band(1, "Late goal", "key details", "#f3dfa8") +
    band(2, "Records", "extra", "#f8f0da") +
    step(0, "6:00", "Game starts") +
    step(1, "6:40", "Tied at halftime") +
    step(2, "7:28", "Late goal") +
    step(3, "7:30", "Eagles win 3-2", true);
  return { width: 1300, height: 860, body };
}

/** One made-up half-hour newscast, with the time drawn to scale. */
function rundown(): Diagram {
  const px = 44;
  const fill = {
    news: "#cfe0ee",
    later: "#fff",
    ads: "#e4e6e1",
    feature: "#f3dfa8",
  };
  const blocks: [number, string, string, keyof typeof fill][] = [
    [3, "Storm closes schools", "live shot", "news"],
    [4, "City budget vote", "reporter package", "news"],
    [3, "News in brief", "anchor reads", "news"],
    [3, "Ads", "", "ads"],
    [5, "Weather", "maps and graphics", "later"],
    [3, "Ads", "", "ads"],
    [4, "Sports", "clips", "later"],
    [2, "Ads", "", "ads"],
    [3, "Dog learns to skate", "feature", "feature"],
  ];
  let t = 0;
  const body = blocks
    .map(([min, what, how, kind]) => {
      const y = 30 + t * px;
      const h = min * px;
      const at = t;
      t += min;
      return (
        `<rect x="190" y="${y}" width="960" height="${h}" fill="${fill[kind]}" stroke="${INK}" stroke-width="5"/>` +
        text(165, y + 40, `0:${String(at).padStart(2, "0")}`, {
          size: 48,
          anchor: "end",
        }) +
        text(215, y + h / 2 + 17, what, {
          size: 50,
          weight: 700,
          anchor: "start",
        }) +
        text(1130, y + h / 2 + 17, how, { size: 46, anchor: "end" })
      );
    })
    .join("");
  return { width: 1180, height: 60 + t * px, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "same-game-two-story-orders": twoOrders,
  "half-hour-newscast-rundown": rundown,
};
