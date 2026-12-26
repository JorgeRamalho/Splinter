import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Express, Request, Response, NextFunction } from "express";
import express from "express";

const moduleDir = dirname(fileURLToPath(import.meta.url));

export function resolveSiteDir(): string | undefined {
  const configured = process.env.SITE_DIR?.trim();
  if (configured && existsSync(configured)) {
    return configured;
  }

  const candidates = [
    join(moduleDir, "..", "..", "site"),
    join(process.cwd(), "site"),
    join(process.cwd(), "..", "site"),
  ];

  for (const dir of candidates) {
    if (existsSync(join(dir, "index.html"))) {
      return dir;
    }
  }

  return undefined;
}

export function mountStaticSite(app: Express, siteDir: string): void {
  app.use(express.static(siteDir, { index: "index.html", maxAge: "1h" }));

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }
    if (req.path.startsWith("/api")) {
      next();
      return;
    }
    if (req.path.includes(".")) {
      next();
      return;
    }
    res.sendFile(join(siteDir, "index.html"));
  });
}