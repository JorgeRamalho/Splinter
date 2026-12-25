# Arquitetura do back-end

## Stack

- Node.js
- Express
- TypeScript
- Persistência em arquivo JSON (`backend/data/store.json`)

## Módulos

```
backend/src/
  index.ts               # Servidor HTTP
  db.ts                  # Leitura e escrita do armazenamento
  types.ts               # Tipos do domínio
  curriculum/            # Trilhas, aulas, exercícios e diagnóstico
  engine/
    diagnostic.ts        # Correção da sondagem e nível observado
    planner.ts           # Geração do plano de estudos
    grader.ts            # Correção de exercícios
    progress.ts          # Domínio, dificuldades e evolução
    tutor.ts             # Conversa de mentoria
    consultant.ts        # Consultoria acadêmica
  routes/api.ts          # Endpoints
```

## Motor de mentoria

O motor não devolve texto genérico. Cada trilha tem competências, aulas e exercícios. O plano considera objetivo, nível declarado, nível observado no diagnóstico, horas semanais e prazo.

A correção atualiza o domínio da competência. Erros geram dificuldades nomeadas. A sessão seguinte prioriza o que ainda não foi consolidado.

## Persistência

Cada estudante tem:

- Perfil e objetivo
- Resultado do diagnóstico
- Plano
- Tentativas
- Domínio por competência
- Dificuldades
- Histórico de mentoria
