import { copyFileSync, existsSync, mkdirSync, cpSync, readdirSync } from "node:fs";
import { join } from "node:path";

const cwd = process.cwd();
const candidates = [
  join(cwd, ".vercel/output/static"),
  join(cwd, "dist/client"),
  join(cwd, "dist"),
  join(cwd, ".output/public"),
];

let staticDir = null;
for (const c of candidates) {
  if (existsSync(c)) {
    staticDir = c;
    break;
  }
}

if (!staticDir) {
  console.warn("[spa-shell] No static output dir found");
  process.exit(0);
}

const shell = join(staticDir, "_shell.html");
const index = join(staticDir, "index.html");
if (existsSync(shell)) {
  copyFileSync(shell, index);
  console.log("[spa-shell] index.html from _shell.html in", staticDir);
} else if (!existsSync(index)) {
  console.warn("[spa-shell] No _shell.html or index.html in", staticDir);
} else {
  console.log("[spa-shell] index.html already present in", staticDir);
}
