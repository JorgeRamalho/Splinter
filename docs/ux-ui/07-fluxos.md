# Fluxos de interação

## Fluxo 1 — Primeira jornada

1. Estudante abre a landing
2. Clica em “Começar jornada”
3. Preenche onboarding
4. Front-end cria o estudante na API
5. Diagnóstico é carregado da trilha
6. Respostas são enviadas
7. API calcula nível observado e gera o plano
8. Estudante chega ao painel

## Fluxo 2 — Sessão de estudo

1. Painel mostra a sessão de hoje
2. Estudante lê o conceito
3. Resolve a atividade
4. API corrige, atualiza domínio e registra dificuldade se houver erro
5. Interface mostra feedback formativo
6. Próxima atividade ou encerramento da sessão

## Fluxo 3 — Consultoria

1. Estudante abre Consultoria
2. Escolhe uma pergunta ou escreve a sua
3. API responde no contexto do objetivo e do progresso
4. Resposta aparece como orientação do consultor acadêmico

## Fluxo 4 — Retorno

1. Front-end lê o identificador salvo
2. API devolve estudante, plano e progresso
3. Painel retoma a sessão pendente

## Regras de navegação

- Sem estudante, rotas `/app` e `/diagnostico` voltam para `/comecar`
- Diagnóstico incompleto impede o painel
- Sessão sem plano redireciona ao diagnóstico
