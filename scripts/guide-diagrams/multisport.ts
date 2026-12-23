import { INK, LINE, MUTED, text, type Diagram } from "./draw";
import { at, GEAR, pointer } from "./shared/figure";

/** Weekly training hours over a season: an example, not a prescription. */
function seasonLoad(): Diagram {
  const weeks = [3, 3.5, 4, 3, 4, 4.5, 5, 3.5, 5, 5.5, 3.5, 2];
  const [x0, w, base] = [150, 76, 560];
  const fill = (i: number) => (i < 4 ? "#c4d6e4" : i < 10 ? "#6f93b3" : GEAR);
  let body = "";
  for (const v of [2, 4, 6])
    body +=
      `<line x1="${x0 - 14}" x2="${x0 + 12 * w + 130}" y1="${base - v * 72}" y2="${base - v * 72}" stroke="#d6d9d2" stroke-width="3"/>` +
      text(x0 - 30, base - v * 72 + 16, String(v), {
        size: 46,
        anchor: "end",
        fill: MUTED,
      });
  weeks.forEach((v, i) => {
    body += `<rect x="${x0 + i * w}" y="${base - v * 72}" width="${w - 14}" height="${v * 72}" fill="${fill(i)}" stroke="${INK}" stroke-width="4"/>`;
  });
  const rx = x0 + 12 * w + 50;
  body += `<path d="M${rx} ${base} V${base - 150}" stroke="${INK}" stroke-width="8"/><path d="M${rx + 3} ${base - 150} h74 l-20 28 l20 28 h-74 Z" fill="#b4472e" stroke="${INK}" stroke-width="4"/>`;
  body += `<path d="M${x0 - 14} ${base} H${x0 + 12 * w + 130}" stroke="${INK}" stroke-width="5"/>`;
  const span = (a: number, b: number, s: string) => {
    const [x1, x2] = [x0 + a * w + 4, x0 + b * w - 18];
    return `<path d="M${x1} 584 v14 H${x2} v-14" fill="none" stroke="${INK}" stroke-width="4"/>${text((x1 + x2) / 2, 654, s, { size: 52, weight: 700 })}`;
  };
  body += span(0, 4, "Base") + span(4, 10, "Build") + span(10, 12, "Taper");
  body += text(rx + 38, 654, "Race", { size: 52, weight: 700 });
  body += text(60, 70, "Hours a week", {
    size: 50,
    weight: 700,
    anchor: "start",
  });
  return { width: 1230, height: 690, body };
}

/** One spot in a triathlon transition, seen from above: gear beside the bike. */
function transition(): Diagram {
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
  let body = "";
  // rack and bike from above, parked nose out, on the left
  body += `<rect x="20" y="96" width="960" height="26" rx="10" fill="${LINE}" ${st}/>`;
  body += `<rect x="142" y="50" width="16" height="300" rx="8" fill="#33383a" ${st}/><rect x="142" y="560" width="16" height="300" rx="8" fill="#33383a" ${st}/>`;
  body += `<path d="M150 170 V640" stroke="${INK}" stroke-width="26"/><path d="M150 170 V640" stroke="#6f93b3" stroke-width="15"/>`;
  body += `<path d="M150 76 q32 6 32 44 q-6 56 -26 98 h-12 q-20 -42 -26 -98 q0 -38 32 -44 Z" fill="#5c4a3d" ${st}/>`;
  body += `<path d="M52 700 Q40 610 70 604 H230 Q260 610 248 700" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>`;
  body += `<path d="M100 398 h36 M164 398 h36" stroke="${INK}" stroke-width="18"/><rect x="78" y="372" width="44" height="52" rx="8" fill="#fff" ${st}/><rect x="178" y="372" width="44" height="52" rx="8" fill="#fff" ${st}/>`;
  // towel
  body += `<rect x="310" y="190" width="330" height="700" rx="12" fill="#e6eef3" ${st}/>`;
  body += `<path d="M310 214 H640 M310 866 H640" stroke="${LINE}" stroke-width="5"/>`;
  const pair = (y: number, fill: string, extra = "") =>
    [-52, 52]
      .map(x =>
        at(
          475 + x,
          y,
          `<path d="M0 -78 C36 -78 44 -30 36 6 C32 34 34 76 0 78 C-34 76 -32 34 -36 6 C-44 -30 -36 -78 0 -78 Z" fill="${fill}" ${st}/><ellipse cy="38" rx="20" ry="28" fill="#fff" ${st}/>${extra}`,
        ),
      )
      .join("");
  // helmet, upside down with the straps out, closest to the athlete
  body += at(
    475,
    770,
    `<path d="M0 -86 C70 -86 78 -20 72 24 C66 74 40 86 0 86 C-40 86 -66 74 -72 24 C-78 -20 -70 -86 0 -86 Z" fill="#b4472e" ${st}/><path d="M0 -62 C48 -62 54 -14 50 20 C46 56 28 62 0 62 C-28 62 -46 56 -50 20 C-54 -14 -48 -62 0 -62 Z" fill="#f4f1e6" ${st}/><path d="M-52 0 L-122 30 M52 0 L122 30" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`,
  );
  body += pair(
    580,
    "#33383a",
    `<path d="M-30 -30 H30 M-30 -6 H30" stroke="#fff" stroke-width="7"/>`,
  );
  body += pair(
    395,
    "#7fae8c",
    `<path d="M-16 -42 L16 -28 M16 -42 L-16 -28 M-16 -20 L16 -6 M16 -20 L-16 -6" stroke="${INK}" stroke-width="5"/>`,
  );
  body += `<circle cx="475" cy="256" r="46" fill="#cfe6f2" ${st}/><path d="M436 232 Q475 172 514 232 Q475 216 436 232 Z" fill="#6f93b3" ${st}/>`;
  const row = (y: number, n: string, s: string, x: number) =>
    text(690, y + 18, `${n}${s}`, { size: 52, weight: 700, anchor: "start" }) +
    pointer(676, y, x, y);
  body += row(770, "1. ", "Helmet", 552) + row(580, "2. ", "Bike shoes", 564);
  body += row(395, "3. ", "Running shoes", 564) + row(256, "4. ", "Hat", 520);
  body += text(476, 950, "You stand here", { size: 50, weight: 700 });
  body += text(720, 66, "Bike rack", {
    size: 50,
    weight: 700,
    anchor: "start",
  });
  return { width: 1130, height: 980, body };
}

export const diagrams = {
  "season-training-load": seasonLoad,
  "transition-spot-layout": transition,
};
