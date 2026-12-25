# Contrato da API

Base: `http://localhost:4000/api`

## Saúde e autenticidade

`GET /health`

Retorna nome do produto, versão, trilhas e confirmação de que o motor de mentoria está ativo.

`GET /tracks`

Lista as trilhas com descrição e competências.

## Estudante

`POST /students`

```json
{
  "name": "Marina",
  "goal": "enem",
  "level": "intermediario",
  "hoursPerWeek": 8,
  "deadlineWeeks": 16
}
```

`GET /students/:id`

## Diagnóstico

`GET /students/:id/diagnostic`

`POST /students/:id/diagnostic`

```json
{ "answers": [{ "questionId": "enem-d1", "value": "b" }] }
```

## Plano e sessão

`GET /students/:id/plan`

`GET /students/:id/session`

`POST /students/:id/lessons/:lessonId/complete`

`POST /students/:id/exercises/:exerciseId/submit`

```json
{ "answer": "b" }
```

## Evolução, mentor e consultoria

`GET /students/:id/progress`

`POST /students/:id/mentor`

```json
{ "message": "Não entendi função afim" }
```

`POST /students/:id/consult`

```json
{ "question": "Como organizar a reta final do ENEM?" }
```
