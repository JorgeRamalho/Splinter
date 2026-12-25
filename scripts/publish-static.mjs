import { cpSync, copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = resolve(root, "site");
const pagesBase = process.env.VITE_BASE;

const buildEnv = { ...process.env };
if (pagesBase) buildEnv.VITE_BASE = pagesBase;

const build = spawnSync("npm run build --prefix frontend", {
  cwd: root,
  stdio: "inherit",
  shell: true,
  env: buildEnv,
});
if (build.error) {
  console.error(build.error);
  process.exit(1);
}
if (build.status !== 0) process.exit(build.status ?? 1);

copyFileSync(resolve(siteDir, "index.html"), resolve(siteDir, "404.html"));

const rootIndex = resolve(root, "index.html");
const rootAssets = resolve(root, "assets");
const rootFavicon = resolve(root, "favicon.svg");
const root404 = resolve(root, "404.html");
const rootNojekyll = resolve(root, ".nojekyll");

if (!existsSync(resolve(siteDir, ".nojekyll"))) {
  copyFileSync(resolve(root, "frontend", "public", ".nojekyll"), resolve(siteDir, ".nojekyll"));
}

copyFileSync(resolve(siteDir, "index.html"), rootIndex);
copyFileSync(resolve(siteDir, "404.html"), root404);
copyFileSync(resolve(siteDir, "favicon.svg"), rootFavicon);
copyFileSync(resolve(siteDir, ".nojekyll"), rootNojekyll);

if (existsSync(rootAssets)) rmSync(rootAssets, { recursive: true, force: true });
mkdirSync(rootAssets, { recursive: true });
cpSync(resolve(siteDir, "assets"), rootAssets, { recursive: true });

console.log("Build publicado em site/ e na raiz (GitHub Pages / Live Server).");