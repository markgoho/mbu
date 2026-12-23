import { INK, text, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";

/** Soccer field with IFAB Law 1 markings, 110 by 70 yards, to scale. */
function soccerField(): Diagram {
  const k = 11;
  const [x0, y0] = [130, 90];
  const X = (yd: number) => x0 + yd * k;
  const Y = (yd: number) => y0 + yd * k;
  const st = `fill="none" stroke="${INK}" stroke-width="5"`;
  let body = `<rect x="${X(0)}" y="${Y(0)}" width="${70 * k}" height="${110 * k}" fill="#dcebc8" stroke="${INK}" stroke-width="6"/>`;
  body += `<path d="M${X(0)} ${Y(55)} H${X(70)}" ${st}/><circle cx="${X(35)}" cy="${Y(55)}" r="${10 * k}" ${st}/><circle cx="${X(35)}" cy="${Y(55)}" r="8" fill="${INK}"/>`;
  const end = (turn: string) =>
    `<g transform="${turn}"><rect x="${X(13)}" y="${Y(0)}" width="${44 * k}" height="${18 * k}" ${st}/><rect x="${X(25)}" y="${Y(0)}" width="${20 * k}" height="${6 * k}" ${st}/><circle cx="${X(35)}" cy="${Y(12)}" r="8" fill="${INK}"/><path d="M${X(35 - 8)} ${Y(18)} A${10 * k} ${10 * k} 0 0 0 ${X(35 + 8)} ${Y(18)}" ${st}/><rect x="${X(31)}" y="${Y(-3)}" width="${8 * k}" height="${3 * k}" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M${X(1)} ${Y(0)} A${k} ${k} 0 0 1 ${X(0)} ${Y(1)} M${X(69)} ${Y(0)} A${k} ${k} 0 0 0 ${X(70)} ${Y(1)}" ${st}/></g>`;
  body += end("") + end(`rotate(180 ${X(35)} ${Y(55)})`);
  const t = (x: number, y: number, s: string) =>
    label(x, y, s, 50, "middle", 700);
  body +=
    text(X(35) + 200, 50, "Goal", { size: 50, weight: 700 }) +
    pointer(X(35) + 138, 40, X(35) + 34, 70);
  body += t(X(35), Y(4.3), "Goal area");
  body +=
    t(X(35), Y(29), "Penalty area") + pointer(X(35), Y(24.6), X(20), Y(17));
  body +=
    t(X(35), Y(41), "Center circle") + pointer(X(35), Y(41.8), X(35), Y(45));
  body +=
    t(X(13.2), Y(60.4), "Halfway line") + pointer(X(12), Y(57.6), X(12), Y(55));
  body +=
    t(X(35), Y(82), "Penalty mark") + pointer(X(35), Y(82.8), X(35), Y(97));
  body += `<g transform="rotate(-90 78 ${Y(55)})">${text(78, Y(55) + 12, "Touchline", { size: 50, weight: 700 })}</g>`;
  body += text(X(14), Y(110) + 62, "Goal line", { size: 50, weight: 700 });
  return { width: 990, height: 1390, body };
}

export const diagrams = { "soccer-field-markings": soccerField };
