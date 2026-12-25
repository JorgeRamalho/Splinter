import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/** `./` for Live Server (`site/`); `/Splinter/` when deploying to GitHub Pages. */
const appBase = process.env.VITE_BASE ?? "./";

export default defineConfig({
  plugins: [react()],
  base: appBase,
  build: {
    outDir: path.resolve(rootDir, "..", "site"),
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
  preview: {
    port: 4173,
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
