import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "_pages");

const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Splinter — deploy em produção</title>
    <style>
      body { font-family: system-ui, sans-serif; max-width: 36rem; margin: 3rem auto; padding: 0 1rem; line-height: 1.6; }
      code { background: #efe6d6; padding: 0.1rem 0.35rem; border-radius: 4px; }
    </style>
  </head>
  <body>
    <h1>Splinter</h1>
    <p>
      O app oficial roda no <strong>Render</strong> (opção A). Siga
      <code>docs/deploy-producao.md</code> no repositório.
    </p>
    <ol>
      <li>Crie o serviço via Blueprint (<code>render.yaml</code>).</li>
      <li>Copie a URL pública do Render.</li>
      <li>
        No GitHub: variável de Actions <code>SPLINTER_APP_URL</code> com essa URL e rode
        <strong>Deploy GitHub Pages</strong>.
      </li>
    </ol>
  </body>
</html>
`;

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "index.html"), html);
writeFileSync(resolve(outDir, "404.html"), html);
writeFileSync(resolve(outDir, ".nojekyll"), "");
console.log("GitHub Pages: página de apontamento (configure SPLINTER_APP_URL para redirecionar).");