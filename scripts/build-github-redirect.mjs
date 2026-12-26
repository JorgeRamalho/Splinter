import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "_pages");

function resolveAppUrl() {
  const fromEnv = process.env.SPLINTER_APP_URL?.trim().replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  const configPath = resolve(root, "config", "production-app-url.txt");
  if (existsSync(configPath)) {
    const line = readFileSync(configPath, "utf8")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.startsWith("https://"));
    if (line) return line.replace(/\/$/, "");
  }

  return "";
}

const appUrl = resolveAppUrl();

if (!appUrl) {
  console.error("Defina SPLINTER_APP_URL ou config/production-app-url.txt");
  process.exit(1);
}

function redirectHtml(title) {
  const safeApp = JSON.stringify(appUrl);
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta http-equiv="refresh" content="0;url=${appUrl}/" />
    <script>
      (function () {
        var app = ${safeApp};
        var rest = location.pathname.replace(/^\\/Splinter\\/?/i, "/") || "/";
        if (rest.charAt(0) !== "/") rest = "/" + rest;
        location.replace(app + rest + location.search + location.hash);
      })();
    </script>
  </head>
  <body>
    <p>Redirecionando para o Splinter em <a href="${appUrl}/">${appUrl}/</a>…</p>
  </body>
</html>
`;
}

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "index.html"), redirectHtml("Splinter — redirecionando"));
writeFileSync(resolve(outDir, "404.html"), redirectHtml("Splinter — redirecionando"));
writeFileSync(resolve(outDir, ".nojekyll"), "");
console.log(`GitHub Pages redireciona para ${appUrl}`);