# Splinter em produção (opção A)

**URL oficial:** hospedagem na **Vercel** (front + API no mesmo domínio). O **Render** (`render.yaml`) permanece opcional.

O **GitHub Pages** redireciona para a URL em `config/production-app-url.txt` (ou variável `SPLINTER_APP_URL`).

---

## 1. Deploy na Vercel (recomendado)

O repositório inclui `vercel.json` com **Vercel Services** (Beta):

| Serviço | Pasta | Função |
| --- | --- | --- |
| `web` | `frontend/` | Build Vite → `site/` (`VITE_BASE=/`) |
| `api` | `backend/` | Express em `/api/*` |

1. [Vercel Dashboard](https://vercel.com/new) → importar **JorgeRamalho/Splinter** (ou o projeto já vinculado ao time).
2. Confirmar que detecta o `vercel.json` na raiz e fazer o deploy da branch `main`.
3. Anote a URL de produção (ex.: `https://splinter-xxx.vercel.app`).
4. Atualize `config/production-app-url.txt` com essa URL (linha começando com `https://`) e dê push — o GitHub Pages passará a redirecionar.

Teste:

```bash
curl https://SUA-URL.vercel.app/api/health
```

**Dados:** na Vercel o `store.json` usa `/tmp` (efêmero entre invocações frias; adequado para demo).

---

## 2. Render (alternativa)

1. [Blueprint Render](https://dashboard.render.com/blueprint/new) + `render.yaml`.
2. Use a URL do Render em `config/production-app-url.txt`.

> O hostname `splinter.onrender.com` pode estar **suspenso** em outra conta; escolha outro nome de serviço no blueprint.

---

## Build local igual à produção (Vercel / Render unificado)

```bash
npm run build:render
npm start --prefix backend
```

→ http://localhost:4000 (front + API).

Desenvolvimento com hot reload: `npm run dev:frontend` + `npm run dev:backend`.

---

## GitHub Pages

Após preencher `config/production-app-url.txt`, cada push na `main` atualiza o redirect em `jorgeramalho.github.io/Splinter/`.