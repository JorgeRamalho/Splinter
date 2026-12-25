# Acesso ao site — Live Server e Vite

## Por que não havia `index.html` na raiz?

O Splinter foi criado como app **React + Vite**. O ponto de entrada correto do código-fonte é `frontend/index.html`, que referencia `src/main.tsx`. Esse arquivo **não funciona sozinho** no Live Server: o navegador não compila TypeScript/JSX sem o Vite.

Ao abrir a pasta **Projeto-Splinter** no Live Server, o servidor procura `index.html` na **raiz do projeto**. Como só existia em `frontend/`, a aplicação “não aparecia”.

## O que foi feito

| Arquivo / pasta | Função |
| --- | --- |
| `index.html` (raiz) | Cópia do build (`npm run build:site`); use com Live Server na raiz do repo |
| `live-server.html` | Instruções se o build ainda não foi gerado |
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

1. Gere o build para Pages: `npm run build:pages` (base `/Splinter/`).
2. Faça commit de `index.html`, `404.html`, `favicon.svg`, `.nojekyll` e `assets/` na raiz (e `site/` espelhado).
3. Opcional: workflow **Deploy GitHub Pages** (Settings → Pages → Source: **GitHub Actions**).