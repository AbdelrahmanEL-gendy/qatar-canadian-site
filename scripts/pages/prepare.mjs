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
console.log("pages: removed src/proxy.ts, swapped src/app/actions.ts, stripped `instant`");
