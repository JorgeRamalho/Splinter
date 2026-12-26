import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const result = spawnSync("node", ["scripts/publish-static.mjs"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, VITE_BASE: "/", VITE_API_ROOT: "" },
});
process.exit(result.status ?? 0);