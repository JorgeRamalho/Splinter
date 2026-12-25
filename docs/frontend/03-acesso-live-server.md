# Acesso ao site — Live Server e Vite

## Por que não havia `index.html` na raiz?

O Splinter foi criado como app **React + Vite**. O ponto de entrada correto do código-fonte é `frontend/index.html`, que referencia `src/main.tsx`. Esse arquivo **não funciona sozinho** no Live Server: o navegador não compila TypeScript/JSX sem o Vite.

Ao abrir a pasta **Projeto-Splinter** no Live Server, o servidor procura `index.html` na **raiz do projeto**. Como só existia em `frontend/`, a aplicação “não aparecia”.

## O que foi feito

| Arquivo / pasta | Função |
| --- | --- |
| `index.html` (raiz) | Entrada para o Live Server; redireciona para `site/index.html` quando o build existe |
| `site/` | Build estático gerado por `npm run build:site` (contém o `index.html` do site) |
| `.vscode/settings.json` | Live Server usa a raiz do repositório |
| `.env.production` | API em `http://localhost:4000` quando o site é servido pelo Live Server |

## Como abrir com Live Server

1. `npm run build:site`
2. `npm run dev:backend` (em outro terminal)
3. Botão direito em **`index.html` na raiz** → Open with Live Server

## Desenvolvimento (recomendado)

```bash
npm run dev:backend
npm run dev:frontend
```

Abra http://localhost:5173

## Observação

O `frontend/index.html` continua sendo o modelo do Vite. **Não** use o Live Server diretamente nele sem build — use a raiz + `site/` ou o `npm run dev:frontend`.

## GitHub Pages (`jorgeramalho.github.io/Splinter/`)

No **GitHub Pages** (branch `main`, raiz do repositório), o `index.html` da raiz redireciona para `site/index.html`. A pasta `site/` é versionada após `npm run build:site` — faça commit do build quando publicar alterações do front-end.

Opcional (recomendado a longo prazo): workflow `.github/workflows/deploy-pages.yml` publica o app diretamente em `https://usuario.github.io/Splinter/` (sem `/site/` na URL). Ative em **Settings → Pages → Source: GitHub Actions** e use `npm run build:pages` no CI.