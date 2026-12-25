# Arquitetura do front-end

## Stack

- React 19
- TypeScript
- Vite
- React Router
- CSS com tokens do design system

## Pastas

```
frontend/src/
  api/client.ts          # Cliente HTTP da API Splinter
  components/            # Peças de interface reutilizáveis
  pages/                 # Telas da jornada
  state/session.ts       # Persistência local do estudante
  styles/                # Tokens e layout
  types.ts               # Contratos compartilhados com a API
```

## Responsabilidades

- Renderizar a jornada do estudante
- Guardar o identificador da sessão local
- Enviar respostas e exibir correções
- Impedir acesso ao painel sem diagnóstico concluído
- Consumir apenas a API; a regra pedagógica vive no back-end

## Rotas

| Rota | Tela |
| --- | --- |
| `/` | Landing |
| `/comecar` | Onboarding |
| `/diagnostico` | Diagnóstico |
| `/app` | Painel |
| `/app/plano` | Plano |
| `/app/sessao` | Sessão |
| `/app/evolucao` | Evolução |
| `/app/consultoria` | Consultoria |
| `/app/mentor` | Conversa com o mentor |

## Estados de interface

- Carregando
- Vazio (sem sessão de hoje)
- Erro de rede
- Feedback de correção
- Diagnóstico concluído
