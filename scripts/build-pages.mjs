import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const nodeCmd = process.execPath;
const result = spawnSync(nodeCmd, ["scripts/publish-static.mjs"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, VITE_BASE: "/Splinter/" },
});
process.exit(result.status ?? 0);