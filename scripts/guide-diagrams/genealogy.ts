/** Genealogy: a record and its index line, and two family forms. */
import { type Diagram, INK, text } from "./draw";
import { stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "start", weight = 500, px = 48) =>
  text(x, y, s, { size: px, weight, anchor });
const frame = (x: number, y: number, w: number, h: number, fill = "#fff") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="5"/>`;

function recordAndIndex(): Diagram {
  const hand = (x: number, y: number, s: string) =>
    `<text x="${x}" y="${y}" font-size="54" font-style="italic" font-family="DejaVu Serif, Georgia, serif" fill="#2b3f63">${s}</text>`;
  const people: [string, string, string][] = [
    ["Sorensen, Wm.", "head", "42"],
    ["— Clara", "wife", "39"],
    ["— Otto", "son", "10"],
    ["— Ida", "daughter", "8"],
  ];
  return {
    width: 1200,
    height: 960,
    body:
      word(20, 66, "Original census page", "start", 800, 58) +
      frame(20, 96, 1160, 420, "#f7f0dc") +
      people
        .map(([name, role, age], i) => {
          const y = 176 + i * 98;
          return (
            hand(56, y, name) +
            hand(610, y, role) +
            hand(1010, y, age) +
            stroke(`M40 ${y + 24} H1160`, 3, "#b9a98a")
          );
        })
        .join("") +
      word(20, 620, "Typed index line", "start", 800, 58) +
      frame(20, 650, 1160, 120) +
      word(56, 728, "William Sorenson", "start", 600, 54) +
      word(610, 728, "Age 42", "start", 600, 54) +
      word(1010, 728, "1920", "start", 600, 54) +
      word(20, 860, "The index spells the name another way") +
      word(20, 924, "and leaves out the family."),
  };
}

function pedigree(): Diagram {
  const card = (x: number, y: number, a: string, b: string, known = true) =>
    `<rect x="${x}" y="${y}" width="370" height="140" rx="12" fill="${known ? "#eef2e6" : "#fff"}" stroke="${INK}" stroke-width="5" ${known ? "" : `stroke-dasharray="16 12"`}/>` +
    word(x + 185, y + 60, a, "middle", 700, 48) +
    word(x + 185, y + 114, b, "middle", 500, 46);
  const join = (x: number, y: number, top: number, bottom: number) =>
    stroke(
      `M${x} ${y} H${x + 37} M${x + 74} ${top} H${x + 37} V${bottom} H${x + 74}`,
      5,
    );
  return {
    width: 1300,
    height: 780,
    body:
      join(390, 390, 210, 570) +
      join(834, 210, 110, 300) +
      join(834, 570, 480, 670) +
      card(20, 320, "You", "born 2012") +
      card(464, 140, "Father", "born 1981") +
      card(464, 500, "Mother", "born 1983") +
      card(908, 40, "Grandfather", "born 1950") +
      card(908, 230, "Grandmother", "born 1953") +
      card(908, 410, "Grandfather", "name?", false) +
      card(908, 600, "Grandmother", "born 1957"),
  };
}

function familyGroup(): Diagram {
  const row = (y: number, cells: string[], weight: number, fill: string) => {
    const xs = [20, 420, 640, 1280];
    return cells
      .map(
        (c, i) =>
          frame(xs[i]!, y, xs[i + 1]! - xs[i]!, 88, fill) +
          word(xs[i]! + 20, y + 60, c, "start", weight, 46),
      )
      .join("");
  };
  const block = (y: number, head: string, rows: string[][]) =>
    row(y, [head, "Date", "Place"], 800, "#dfe8d0") +
    rows.map((r, i) => row(y + 88 * (i + 1), r, 500, "#fff")).join("");
  return {
    width: 1300,
    height: 1190,
    body:
      block(20, "Father: Otto", [
        ["Born", "1909", "Dayton, Ohio"],
        ["Married", "1934", "Dayton, Ohio"],
        ["Died", "1981", "Toledo, Ohio"],
      ]) +
      block(400, "Mother: Ruth", [
        ["Born", "1911", "Lima, Ohio"],
        ["Died", "", ""],
      ]) +
      block(692, "Children, born", [
        ["1  Helen", "1935", "Dayton, Ohio"],
        ["2  Carl", "1938", "Dayton, Ohio"],
        ["3  June", "1942", "Toledo, Ohio"],
      ]) +
      word(20, 1130, "Empty boxes show what to look for next.", "start", 600, 50),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "census-page-and-index": recordAndIndex,
  "pedigree-three-generations": pedigree,
  "family-group-form": familyGroup,
};
