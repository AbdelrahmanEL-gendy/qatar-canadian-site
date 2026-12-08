// Run before `next build` in the GitHub Pages workflow only (it edits the checkout).
// A static export has no server and no Cache Components: drop the locale proxy, swap
// the server action for the browser-side stand-in, and strip the `instant` segment
// config (it requires cacheComponents, which next.config turns off for the export).
import { copyFileSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const src = join(import.meta.dirname, "..", "..", "src");
rmSync(join(src, "proxy.ts"), { force: true });
copyFileSync(join(import.meta.dirname, "actions.ts"), join(src, "app", "actions.ts"));

for (const file of readdirSync(join(src, "app"), { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !/\.tsx?$/.test(file.name)) continue;
  const path = join(file.parentPath, file.name);
  const text = readFileSync(path, "utf8");
  const next = text.replace(/^export const instant = .*;\r?\n/m, "");
  if (next !== text) writeFileSync(path, next);
}
// The export needs robots and sitemap marked static; with cacheComponents (the real host)
// that same line is an error, so it is added here and never lives in the source.
for (const name of ["robots.ts", "sitemap.ts"]) {
  const path = join(src, "app", name);
  writeFileSync(path, `export const dynamic = "force-static";\n${readFileSync(path, "utf8")}`);
}
console.log("pages: removed src/proxy.ts, swapped src/app/actions.ts, stripped `instant`, marked robots/sitemap static");
