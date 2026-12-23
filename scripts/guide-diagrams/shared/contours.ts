/** Traces contour lines through a surface, so that map drawings obey the rules. */
export type Surface = (x: number, y: number) => number;
export type Loop = { points: [number, number][]; closed: boolean };

/** Marching squares: every line where the surface equals `level`. */
export function contour(
  surface: Surface,
  level: number,
  [x0, y0, width, height]: [number, number, number, number],
  step = 10,
): Loop[] {
  const columns = Math.round(width / step);
  const rows = Math.round(height / step);
  const z: number[][] = [];
  for (let j = 0; j <= rows; j++) {
    z.push([]);
    for (let i = 0; i <= columns; i++) {
      // Nudged so that no corner lies exactly on the level.
      z[j]!.push(surface(x0 + i * step, y0 + j * step) - level + 1e-7);
    }
  }
  const place = new Map<string, [number, number]>();
  const links = new Map<string, string[]>();
  const edge = (i: number, j: number, down: boolean) => {
    const key = `${i},${j},${down ? 1 : 0}`;
    if (!place.has(key)) {
      const a = z[j]![i]!;
      const b = down ? z[j + 1]![i]! : z[j]![i + 1]!;
      const t = a / (a - b);
      place.set(key, [
        x0 + (i + (down ? 0 : t)) * step,
        y0 + (j + (down ? t : 0)) * step,
      ]);
    }
    return key;
  };
  const join = (a: string, b: string) => {
    links.set(a, [...(links.get(a) ?? []), b]);
    links.set(b, [...(links.get(b) ?? []), a]);
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const [a, b, c, d] = [z[j]![i]!, z[j]![i + 1]!, z[j + 1]![i + 1]!, z[j + 1]![i]!];
      const cut: string[] = [];
      if (a > 0 !== b > 0) cut.push(edge(i, j, false));
      if (b > 0 !== c > 0) cut.push(edge(i + 1, j, true));
      if (c > 0 !== d > 0) cut.push(edge(i, j + 1, false));
      if (d > 0 !== a > 0) cut.push(edge(i, j, true));
      if (cut.length === 2) join(cut[0]!, cut[1]!);
      if (cut.length === 4) {
        const together = a + b + c + d > 0 === a > 0;
        join(cut[0]!, cut[together ? 1 : 3]!);
        join(cut[2]!, cut[together ? 3 : 1]!);
      }
    }
  }
  const used = new Set<string>();
  const loops: Loop[] = [];
  const walk = (start: string) => {
    const points: [number, number][] = [];
    let at: string | undefined = start;
    let last = start;
    while (at && !used.has(at)) {
      used.add(at);
      points.push(place.get(at)!);
      last = at;
      at = links.get(at)!.find(next => !used.has(next));
    }
    loops.push({
      points,
      closed: points.length > 2 && links.get(last)!.includes(start),
    });
  };
  for (const [key, next] of links) if (next.length === 1 && !used.has(key)) walk(key);
  for (const key of links.keys()) if (!used.has(key)) walk(key);
  return loops;
}

export const loopPath = (
  { points, closed }: Loop,
  move: (x: number, y: number) => [number, number] = (x, y) => [x, y],
) =>
  "M" +
  points
    .map(([x, y]) =>
      move(x, y)
        .map(v => v.toFixed(1))
        .join(" "),
    )
    .join("L") +
  (closed ? "Z" : "");
