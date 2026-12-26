# Splinter em produção (opção A)

O projeto usa **app completo no Render**: interface + API no **mesmo domínio** (`VITE_BASE=/`, sem CORS).

O **GitHub Pages** (`jorgeramalho.github.io/Splinter/`) só **redireciona** para o Render, para quem abrir o link antigo do repositório.

---

## 1. Deploy no Render (URL oficial)

1. Acesse [Render → New Blueprint](https://dashboard.render.com/blueprint/new).
2. Conecte **JorgeRamalho/Splinter**, branch `main`.
3. Confirme o serviço **splinter** do `render.yaml` e clique em **Apply**.
4. Aguarde o build terminar e anote a URL (ex.: `https://splinter.onrender.com`).

Teste:

```bash
curl https://SUA-URL.onrender.com/api/health
```

Abra no navegador a mesma URL — deve carregar a landing do Splinter.

**Plano free:** após inatividade o serviço “dorme”; a primeira visita pode levar ~1 minuto. Os dados em `store.json` podem ser perdidos em um novo deploy (sem disco persistente).

### Build local igual ao Render

```bash
npm run build:render
npm start --prefix backend
```

App em http://localhost:4000 (API + front).

---

## 2. Redirecionamento no GitHub Pages (opcional)

Depois que o Render estiver no ar:

1. GitHub → **Splinter** → **Settings** → **Secrets and variables** → **Actions** → **Variables**.
2. Crie **`SPLINTER_APP_URL`** = URL do Render (sem `/` no final).
3. Rode **Actions → Deploy GitHub Pages** (ou dê push na `main`).

Quem acessar `https://jorgeramalho.github.io/Splinter/` será enviado ao app no Render.

Enquanto `SPLINTER_APP_URL` não existir, o Pages mostra uma página curta com estes passos.

---

## Desenvolvimento local

```bash
npm run dev:backend
npm run dev:frontend
```

- Interface: http://localhost:5173  
- API: http://localhost:4000/api/health  

Live Server / build estático: [docs/frontend/03-acesso-live-server.md](frontend/03-acesso-live-server.md).

---

## Referência: opção B (não usada)

Front no GitHub Pages + API separada exige `SPLINTER_API_URL`, CORS e dois deploys. O Splinter segue a **opção A** por simplicidade.