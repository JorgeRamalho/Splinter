# Relatório de qualidade e autenticidade — Splinter

Data da verificação: 25/12/2026

## História verificada

O estudante entra no Splinter, informa objetivo e nível, faz o diagnóstico, recebe um plano, estuda uma sessão, recebe correção, vê a evolução, conversa com o mentor e pede consultoria acadêmica.

## Evidências de autenticidade

| Camada | Evidência | Resultado |
| --- | --- | --- |
| API | `GET /api/health` retornou `product: Splinter`, `engine: ativo` e as 5 trilhas | Confirmado |
| Persistência | Estudante Marina gravado em `backend/data/store.json` e recuperado após reinício da API | Confirmado |
| Diagnóstico | 6 acertos em 6 geraram nível observado `avancado`, mesmo com nível declarado `iniciante` | Confirmado |
| Plano | Matemática e Programação geraram racional e foco semanal diferentes | Confirmado |
| Correção | Resposta errada gerou explicação e dificuldade nomeada | Confirmado |
| Evolução | Domínio de Números e operações mudou após erro e acerto | Confirmado |
| Mentor | Pergunta “O que estudar hoje?” recebeu o foco real da semana | Confirmado |
| Consultoria | Resposta usou nome, horas semanais e trilha do estudante | Confirmado |

## Testes Playwright

Comando: `npx playwright test`

Resultado final: **5 testes aprovados**

1. API de saúde confirma produto e motor ativo
2. Landing apresenta o Splinter como mentor
3. Jornada completa de onboarding até consultoria
4. Planos de objetivos diferentes não são iguais
5. Correção registra dificuldade quando a resposta está errada

## Análise de interface

- Landing comunica a proposta em uma frase e apresenta os três papéis do produto.
- Onboarding coleta nome, objetivo, nível, horas e prazo com labels visíveis.
- Diagnóstico usa uma questão por vez e tom de sondagem.
- Sessão entrega conceito, exemplo, prática e feedback formativo.
- Evolução mostra domínio por competência e dificuldade identificada.
- Layout foi conferido em desktop e em viewport móvel de 375 px.

## Ajustes feitos durante a verificação

- Favicon adicionado para eliminar erro 404 no console.
- Rótulo de nível no plano passou a usar português com acento.
- Dificuldade passa a ser reduzida quando o estudante corrige o ponto.
- Consultoria deixa de dizer “ainda em mapeamento” depois do diagnóstico.
- Seletor do teste de mentoria ficou específico para a resposta do mentor.

## Limites atuais

O motor de mentoria é pedagógico e contextual, com currículos próprios das cinco trilhas. Ele não depende de um modelo de linguagem externo. A persistência desta versão é local, em arquivo JSON, adequada para desenvolvimento e demonstração.
