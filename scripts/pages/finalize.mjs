// Run after `next build` in the GitHub Pages workflow.
// 1. The export writes English pages under out/en/ (the [lang] segment); the site serves
//    English unprefixed, so lift them to the root to keep every link working.
// 2. The client router prefetches segment data by flat names
//    (`__next.$d$lang.services.$d$slug.__PAGE__.txt`) while the export writes them nested
//    (`__next.$d$lang/services/$d$slug/__PAGE__.txt`); a static host has no rewrite to
//    bridge the two, so write a flat copy next to each nested file.
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = join(import.meta.dirname, "..", "..", "out");
const en = join(out, "en");
if (!existsSync(en)) throw new Error("out/en not found: did the static export run?");
cpSync(en, out, { recursive: true });
rmSync(en, { recursive: true });

let flat = 0;
for (const entry of readdirSync(out, { recursive: true, withFileTypes: true })) {
  if (!entry.isDirectory() || !entry.name.startsWith("__next.")) continue;
  const dir = join(entry.parentPath, entry.name);
  if (relative(out, dir).split(sep).slice(0, -1).some((part) => part.startsWith("__next."))) continue;
  for (const file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue;
    const rel = relative(entry.parentPath, join(file.parentPath, file.name));
    cpSync(join(entry.parentPath, rel), join(entry.parentPath, rel.split(sep).join(".")));
    flat++;
  }
}

writeFileSync(join(out, ".nojekyll"), "");
console.log(`pages: lifted out/en to the site root, wrote ${flat} flat segment files`);
