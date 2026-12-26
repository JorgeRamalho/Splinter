# Splinter em produção

Há duas formas de usar o app online:

| Cenário | Front | API | Quando usar |
| --- | --- | --- | --- |
| **A. App completo no Render** | Mesmo domínio | Mesmo domínio | Um único link, sem CORS, recomendado |
| **B. GitHub Pages + API** | `jorgeramalho.github.io/Splinter/` | Serviço separado (Render) | Manter o site no GitHub Pages |

---

## A. App completo no Render (recomendado)

1. Acesse [Render Dashboard](https://dashboard.render.com/) → **New** → **Blueprint**.
2. Conecte o repositório **JorgeRamalho/Splinter** (branch `main`).
3. O arquivo `render.yaml` na raiz cria o serviço **splinter**:
   - Build do backend (`tsc`) + front (`VITE_BASE=/`, API na mesma origem).
   - Health check em `/api/health`.
4. Após o deploy, abra a URL exibida (ex.: `https://splinter-xxxx.onrender.com`).

**Plano free:** o serviço “dorme” após inatividade; a primeira requisição pode levar ~1 minuto. Dados em `backend/data` são **efêmeros** no free (reiniciam em novo deploy). Para disco persistente, use plano pago e `DATA_DIR` + volume no `render.yaml`.

### Variáveis no Render

| Variável | Valor típico |
| --- | --- |
| `CORS_ORIGINS` | `https://jorgeramalho.github.io` (para o GitHub Pages falar com a API, se usar cenário B) |
| `SITE_DIR` | Deixe o padrão do blueprint |
| `DATA_DIR` | Opcional; pasta gravável para `store.json` |

---

## B. GitHub Pages + API no Render

1. Faça o deploy da API (somente backend) ou use o mesmo serviço Render do cenário A.
2. Copie a URL pública da API (sem barra final), ex.: `https://splinter.onrender.com`.
3. No GitHub: repositório **Splinter** → **Settings** → **Secrets and variables** → **Actions** → **Variables** → **New repository variable**:
   - Nome: `SPLINTER_API_URL`
   - Valor: `https://splinter.onrender.com`
4. Rode o workflow **Deploy GitHub Pages** (push na `main` ou execução manual).

Localmente, antes do commit do build:

```bash
$env:VITE_API_ROOT="https://splinter.onrender.com"
npm run build:pages
```

No Render, defina `CORS_ORIGINS` = `https://jorgeramalho.github.io`.

---

## Desenvolvimento local (inalterado)

```bash
npm run dev:backend
npm run dev:frontend
```

`frontend/.env.production` continua com `VITE_API_ROOT=http://localhost:4000` para Live Server / `build:site`.

---

## Conferência rápida

```bash
curl https://SEU-SERVICO.onrender.com/api/health
```

Resposta esperada: JSON com `"product": "Splinter"` e `"status": "ok"` (ou equivalente do seu `/health`).