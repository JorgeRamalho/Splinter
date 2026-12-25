import { copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const result = spawnSync(npmCmd, ["run", "build", "--prefix", "frontend"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, VITE_BASE: "/Splinter/" },
});

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

copyFileSync(resolve(root, "site", "index.html"), resolve(root, "site", "404.html"));
console.log("GitHub Pages build ready in site/ (404.html copied for SPA routing).");