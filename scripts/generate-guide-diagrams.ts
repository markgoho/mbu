/**
 * Draws the exact diagrams for Scout guides, one file per badge in
 * scripts/guide-diagrams/. An image generator can't be trusted with these.
 * Each badge file exports `diagrams`: an id and the function that draws it.
 *
 * Writes hugo/content/merit-badges/<badge>/guide/images/<id>.png, ready for
 *   BADGE_SLUGS="<badge>" bun run migrate:imagekit -- --only=drg
 *
 *   bun scripts/generate-guide-diagrams.ts [badge] [id]
 */
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { ARROW, type Diagram } from "./guide-diagrams/draw";

const DIAGRAMS = path.join(import.meta.dir, "guide-diagrams");
const badges = [...new Bun.Glob("*.ts").scanSync(DIAGRAMS)]
  .map(file => path.basename(file, ".ts"))
  .filter(name => name !== "draw")
  .sort();

async function findChrome(): Promise<string> {
  const cache = path.join(homedir(), ".cache/ms-playwright");
  const found = [
    ...new Bun.Glob(
      "chromium_headless_shell-*/*/chrome-headless-shell",
    ).scanSync({ cwd: cache, absolute: true }),
  ].sort();
  if (!found.length)
    throw new Error("No headless Chrome: bunx playwright install chromium");
  return found.at(-1)!;
}

const [onlyBadge, onlyId] = process.argv.slice(2);
const chrome = await findChrome();
const work = await mkdtemp(path.join(tmpdir(), "guide-diagrams-"));
const font = Buffer.from(
  await Bun.file(
    "hugo/_vendor/github.com/markgoho/uni-theme/static/assets/fonts/Figtree-VariableFont_wght.woff2",
  ).arrayBuffer(),
).toString("base64");

try {
  for (const badge of badges) {
    if (onlyBadge && badge !== onlyBadge) continue;
    const { diagrams }: { diagrams: Record<string, () => Diagram> } =
      await import(path.join(DIAGRAMS, `${badge}.ts`));
    const outDir = `hugo/content/merit-badges/${badge}/guide/images`;
    await mkdir(outDir, { recursive: true });
    for (const [id, draw] of Object.entries(diagrams)) {
      if (onlyId && id !== onlyId) continue;
      const { width, height, body } = draw();
      const html = path.join(work, `${id}.html`);
      const shot = path.join(work, `${id}.png`);
      await Bun.write(
        html,
        `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:Figtree;src:url(data:font/woff2;base64,${font});font-weight:300 900}body{margin:0;background:#fff}svg{display:block;font-family:Figtree,sans-serif}.piece{font-family:"DejaVu Sans"}</style><svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><marker id="head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${ARROW}"/></marker></defs>${body}</svg>`,
      );
      const run = Bun.spawnSync([
        chrome,
        "--disable-gpu",
        "--hide-scrollbars",
        `--window-size=${width},${height}`,
        `--screenshot=${shot}`,
        `file://${html}`,
      ]);
      if (run.exitCode !== 0) throw new Error(run.stderr.toString());
      await sharp(shot)
        .png({ compressionLevel: 9 })
        .toFile(path.join(outDir, `${id}.png`));
      console.log(`${badge}/${id} ${width}x${height}`);
    }
  }
} finally {
  await rm(work, { recursive: true });
}
