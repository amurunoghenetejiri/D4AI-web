import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const staticDir = join(process.cwd(), ".vercel/output/static");
const shell = join(staticDir, "_shell.html");
const index = join(staticDir, "index.html");

if (existsSync(shell)) {
  copyFileSync(shell, index);
  console.log("[spa-shell] Wrote index.html from _shell.html for static /");
} else {
  console.warn("[spa-shell] No _shell.html found — SSR-only deploy");
}
