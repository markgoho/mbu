/**
 * Build the released paid counselor guides for the private bucket that the
 * Go API serves them from (api/docs/adr/0008-paid-guides-from-a-bucket.md).
 *
 *   bun run guides:build --out <dir> [--released <file>]
 *
 * The guides are in the private repo (scripts/guides-dir.sh). A badge is
 * built only when its slug is in released.txt there: an unreleased guide is
 * never copied, so none of its text can reach the output. The build fails
 * when a released guide links to an unreleased one.
 *
 * <dir> must be outside this repo, which is public. Output:
 *
 *   versions/<id>/open/<badge>/index.html          the overview, free
 *   versions/<id>/paid/<badge>/<page>/index.html   a requirement page
 *   versions/<id>/locked/<badge>/<page>/index.html its page for a visitor
 *                                                  with no pass
 *   assets/<hashed name>.css                       the pages' stylesheet
 *   current.json                                   { version, badges }
 *
 * The locked pages come from a second Hugo run whose content has titles
 * only, so guide text can't leak into one through a template. <id> is a
 * hash of the pages: an unchanged build has an unchanged id.
 *
 * Hugo's version is the one in the Dockerfile. HUGO names another binary.
 */
import { $, Glob, YAML } from "bun";
import { cp, mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import {
  lockedPage,
  pageOf,
  paidGuideLinks,
  parseReleased,
  useOwnStylesheet,
} from "./lib/paid-guides.ts";

const { values: args } = parseArgs({
  options: { released: { type: "string" }, out: { type: "string" } },
});
const root = resolve(import.meta.dir, "..");
const hugo = process.env.HUGO ?? "hugo";
const guidesRepo = (
  await $`${root}/scripts/guides-dir.sh`.cwd(root).text()
).trim();
const releasedFile = args.released ?? join(guidesRepo, "released.txt");
const out = resolve(args.out ?? root);

function fail(lines: string[]): never {
  console.error(lines.join("\n"));
  process.exit(1);
}

// This repo is public, and the output is paid text.
if (!relative(root, out).startsWith(".."))
  fail(["Name an --out directory outside this repo"]);

const released = parseReleased(await Bun.file(releasedFile).text());
const missing: string[] = [];
for (const badge of released) {
  if (
    !(await Bun.file(
      join(guidesRepo, "guides", badge, "counselor/_index.md"),
    ).exists())
  ) {
    missing.push(`  ${badge}`);
  }
}
if (missing.length)
  fail([`No paid guide for these slugs in ${releasedFile}:`, ...missing]);

const work = await mkdtemp(join(tmpdir(), "paid-guides-"));
try {
  await build();
} finally {
  await rm(work, { recursive: true, force: true });
}

async function build(): Promise<void> {
  const full = join(work, "content-full");
  const locked = join(work, "content-locked");
  for (const badge of released) {
    const source = join(guidesRepo, "guides", badge, "counselor");
    await cp(source, join(full, badge, "counselor"), { recursive: true });
    for await (const file of new Glob("**/*.md").scan(source)) {
      const text = await Bun.file(join(source, file)).text();
      await Bun.write(
        join(locked, badge, "counselor", file),
        lockedPage(text, badge, pageOf(file), YAML.parse),
      );
    }
  }

  const pages: Record<string, string> = {}; // output path -> HTML
  const css: Record<string, string> = {}; // file name -> source path
  const badges: Record<string, string[]> = {};
  if (released.length) {
    const fullOut = await runHugo(full, "full");
    const lockedOut = await runHugo(locked, "locked");
    for (const badge of released) {
      badges[badge] = [];
      const dir = join(fullOut, "merit-badges", badge, "counselor");
      for await (const file of new Glob("**/index.html").scan(dir)) {
        const page =
          file === "index.html" ? "" : file.slice(0, -"/index.html".length);
        if (!page) {
          pages[`open/${badge}/index.html`] = await readPage(
            join(dir, file),
            fullOut,
            css,
          );
          continue;
        }
        if (!/^[a-z0-9-]+$/.test(page))
          fail([`Unexpected page: ${badge}/${page}`]);
        badges[badge].push(page);
        pages[`paid/${badge}/${file}`] = await readPage(
          join(dir, file),
          fullOut,
          css,
        );
        const twin = join(lockedOut, "merit-badges", badge, "counselor", file);
        pages[`locked/${badge}/${file}`] = await readPage(twin, lockedOut, css);
      }
      badges[badge].sort();
      if (!pages[`open/${badge}/index.html`] || !badges[badge].length) {
        fail([`${badge}: the build has no overview or no requirement page`]);
      }
    }
    await checkLinks(pages);
  }

  const hash = new Bun.CryptoHasher("sha256");
  for (const path of Object.keys(pages).sort())
    hash.update(`${path}\0${pages[path]}\0`);
  const version = hash.digest("hex").slice(0, 16);

  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  for (const [path, html] of Object.entries(pages)) {
    await Bun.write(join(out, "versions", version, path), html);
  }
  for (const [name, source] of Object.entries(css)) {
    await Bun.write(join(out, "assets", name), Bun.file(source));
  }
  await Bun.write(
    join(out, "current.json"),
    `${JSON.stringify({ version, badges }, null, 2)}\n`,
  );
  console.log(
    `${released.length} released guides, ${Object.keys(pages).length} pages: ${out} (${version})`,
  );
}

/** Render the counselor pages with `content` mounted as the paid guides. */
async function runHugo(content: string, name: string): Promise<string> {
  const mounts = ["content", "data", "layouts", "assets", "static"].map(dir => [
    dir,
    dir,
  ]);
  mounts.push([content, "content/merit-badges"]);
  const config = [
    ...mounts.map(
      ([s, t]) => `[[module.mounts]]\nsource = "${s}"\ntarget = "${t}"`,
    ),
    `[[module.imports]]\npath = "github.com/markgoho/uni-theme"`,
    `[[segments.paid.includes]]\npath = "/merit-badges/{${[...released, "-"].join(",")}}/counselor{,/**}"`,
    // Clarity records what is on the page, so it would send paid text out.
    `[params.analytics]\nclarity_id = ""`,
  ].join("\n");
  const configFile = join(work, `${name}.toml`);
  await Bun.write(configFile, `${config}\n`);
  const destination = join(work, `out-${name}`);
  await $`${hugo} --config ${`hugo.toml,${configFile}`} --renderSegments paid --minify --noBuildLock --destination ${destination}`
    .cwd(join(root, "hugo"))
    .quiet();
  return destination;
}

async function readPage(
  file: string,
  site: string,
  css: Record<string, string>,
): Promise<string> {
  const { html, stylesheets } = useOwnStylesheet(await Bun.file(file).text());
  if (!stylesheets.length) fail([`${file}: no stylesheet found`]);
  if (html.includes("clarity.ms/tag")) fail([`${file}: loads Clarity`]);
  for (const name of stylesheets) css[name] = join(site, "css", name);
  return html;
}

/** Every counselor guide a page links to is released, or free in this repo. */
async function checkLinks(pages: Record<string, string>): Promise<void> {
  const broken = new Set<string>();
  for (const [path, html] of Object.entries(pages)) {
    for (const badge of paidGuideLinks(html)) {
      if (released.includes(badge)) continue;
      const free = join(
        root,
        "hugo/content/merit-badges",
        badge,
        "counselor/_index.md",
      );
      if (!(await Bun.file(free).exists())) broken.add(`  ${path} -> ${badge}`);
    }
  }
  if (broken.size)
    fail([
      "Released guides link to guides that aren't released:",
      ...[...broken].sort(),
    ]);
}
