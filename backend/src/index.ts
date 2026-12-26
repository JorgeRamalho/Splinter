import cors from "cors";
import express from "express";
import { join } from "node:path";
import { corsOptionsFromEnv } from "./cors.js";
import { api } from "./routes/api.js";
import { mountStaticSite, resolveSiteDir } from "./site.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const isVercel = Boolean(process.env.VERCEL);
const siteDir = !isVercel ? resolveSiteDir() : undefined;

app.use(cors(corsOptionsFromEnv()));
app.use(express.json());
app.use("/api", api);

app.get("/", (_req, res) => {
  if (siteDir) {
    res.sendFile(join(siteDir, "index.html"));
    return;
  }
  res.json({
    product: "Splinter",
    message: "API do mentor acadêmico inteligente. Use /api/health.",
  });
});

if (siteDir) {
  mountStaticSite(app, siteDir);
  console.log(`Servindo interface estática em ${siteDir}`);
}

export default app;

if (!isVercel) {
  app.listen(port, () => {
    console.log(`Splinter API em http://localhost:${port}`);
  });
}