import type { CorsOptions } from "cors";

/** Origens permitidas (vírgula). Use * só em desenvolvimento local. */
export function corsOptionsFromEnv(): CorsOptions {
  const raw = process.env.CORS_ORIGINS?.trim();
  if (!raw || raw === "*") {
    return { origin: true };
  }

  const allowed = raw.split(",").map((entry) => entry.trim()).filter(Boolean);

  return {
    origin(origin, callback) {
      if (!origin || allowed.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
  };
}