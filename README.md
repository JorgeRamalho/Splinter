# Splinter

**Splinter** é um mentor acadêmico inteligente. A plataforma acompanha o estudante durante toda a jornada de aprendizagem: diagnostica o ponto de partida, constrói um plano, ensina conceitos, propõe atividades, corrige exercícios, identifica dificuldades e acompanha a evolução.

Não é um catálogo de videoaulas nem um gerador isolado de cronogramas. A experiência reúne, em um só lugar, o papel de professor particular, orientador pedagógico e consultor acadêmico.

## Trilhas disponíveis

- Programação
- ENEM
- Graduação
- Inglês
- Matemática

## Estrutura do projeto

```
Projeto-Splinter/
├── docs/
│   ├── ux-ui/          # Pesquisa, fluxos, design system e especificações de interface
│   ├── frontend/       # Arquitetura e contratos da interface
│   └── backend/        # Arquitetura, API e motor de mentoria
├── frontend/           # Aplicação React + Vite
├── backend/            # API Express + motor pedagógico
├── tests/e2e/          # Testes Playwright
└── playwright.config.ts
```

## Como executar

```bash
npm run install:all
npx playwright install chromium

# Terminal 1
npm run dev:backend

# Terminal 2
npm run dev:frontend
```

- Interface: http://localhost:5173
- API: http://localhost:4000/api/health

### Abrir com Live Server (VS Code)

Antes do primeiro uso com Live Server:

```bash
npm run build:site
npm run dev:backend
```

Depois: botão direito em **`index.html` na raiz** → **Open with Live Server**. Para publicar no GitHub Pages: `npm run build:pages` e commit dos arquivos estáticos na raiz. Detalhes em [docs/frontend/03-acesso-live-server.md](docs/frontend/03-acesso-live-server.md).

### Produção (opção A — Render)

1. [Blueprint no Render](docs/deploy-producao.md) a partir do `render.yaml` — **URL oficial** do app (front + API).
2. Opcional: variável `SPLINTER_APP_URL` no GitHub Actions para o Pages redirecionar `jorgeramalho.github.io/Splinter/` para o Render.

Teste local do build de produção: `npm run build:render` e `npm start --prefix backend` → http://localhost:4000

## Testes de autenticidade

Com os dois servidores no ar:

```bash
npm run test:e2e
```

Os testes percorrem a jornada real: onboarding, diagnóstico, plano, sessão de estudo, correção, evolução e consultoria. Também conferem se a API persiste o estudante e se o plano muda de acordo com o objetivo e o nível informados.

## Documentação

- [Visão de produto](docs/ux-ui/01-visao-produto.md)
- [Arquitetura do front-end](docs/frontend/01-arquitetura.md)
- [Arquitetura do back-end](docs/backend/01-arquitetura.md)
- [Contrato da API](docs/backend/02-api.md)
- [Relatório de qualidade e autenticidade](docs/qualidade-verificacao.md)
