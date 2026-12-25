import { expect, test } from "@playwright/test";

async function answerDiagnostic(page: import("@playwright/test").Page, optionLabels: string[]) {
  for (let i = 0; i < optionLabels.length; i += 1) {
    await page.getByText(optionLabels[i], { exact: true }).click();
    const last = i === optionLabels.length - 1;
    await page.getByRole("button", { name: last ? "Concluir diagnóstico" : "Próxima questão" }).click();
  }
}

test.describe("Splinter — autenticidade da jornada", () => {
  test("API de saúde confirma o produto e o motor ativo", async ({ request }) => {
    const response = await request.get("http://localhost:4000/api/health");
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.product).toBe("Splinter");
    expect(body.engine).toBe("ativo");
    expect(body.tracks).toEqual(
      expect.arrayContaining(["programacao", "enem", "graduacao", "ingles", "matematica"])
    );
  });

  test("landing apresenta o Splinter como mentor, não como catálogo de cursos", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("mentor que acompanha");
    await expect(page.getByText("Professor particular")).toBeVisible();
    await expect(page.getByText("Orientador pedagógico")).toBeVisible();
    await expect(page.getByText("Consultor acadêmico")).toBeVisible();
  });

  test("jornada completa: onboarding, diagnóstico, plano, sessão, correção e evolução", async ({
    page,
  }) => {
    await page.goto("/comecar");
    await page.getByLabel("Como o Splinter deve te chamar?").fill("Marina");
    await page.getByLabel("Matemática").check();
    await page.getByLabel("Iniciante").check();
    await page.getByLabel("Horas por semana").fill("6");
    await page.getByLabel("Prazo em semanas").fill("12");
    await page.getByRole("button", { name: "Continuar para o diagnóstico" }).click();

    await expect(page.getByRole("heading", { name: /Sondagem de Matemática/ })).toBeVisible();

    await answerDiagnostic(page, ["45", "5", "5", "20", "15", "1"]);

    await expect(page.getByRole("heading", { name: "Diagnóstico concluído" })).toBeVisible();
    await expect(page.getByText(/Você acertou 6 de 6/)).toBeVisible();
    await page.getByRole("button", { name: "Ver meu plano e começar" }).click();

    await expect(page.getByRole("heading", { name: /Olá, Marina/ })).toBeVisible();
    await expect(page.getByText("Sessão de hoje")).toBeVisible();

    await page.getByRole("link", { name: "Plano" }).click();
    await expect(page.getByRole("heading", { name: /Plano de estudos/ })).toBeVisible();
    await expect(page.getByText(/ritmo/)).toBeVisible();

    await page.getByRole("link", { name: "Sessão" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.getByRole("button", { name: "Li o conceito e quero praticar" }).click();
    await expect(page.getByRole("heading", { name: "Atividade" })).toBeVisible();

    await page.locator('input[name="exercise"]').first().check();
    await page.getByRole("button", { name: "Enviar para correção" }).click();
    await expect(page.getByRole("heading", { name: /Você acertou|Vamos revisar este ponto/ })).toBeVisible();

    await page.getByRole("link", { name: "Evolução" }).click();
    await expect(page.getByRole("heading", { name: /Evolução em Matemática/ })).toBeVisible();
    await expect(page.getByText("Domínio geral")).toBeVisible();

    await page.getByRole("link", { name: "Mentor" }).click();
    await page.getByLabel("Sua mensagem").fill("O que estudar hoje?");
    await page.getByRole("button", { name: "Enviar ao mentor" }).click();
    await expect(page.getByText(/hoje o foco é/i)).toBeVisible();

    await page.getByRole("link", { name: "Consultoria" }).click();
    await page.getByRole("button", { name: "Pedir orientação" }).click();
    await expect(page.getByRole("heading", { name: /Organização da rotina|Consultoria/ })).toBeVisible();
  });

  test("planos de objetivos diferentes não são iguais", async ({ request }) => {
    async function createAndDiagnose(goal: string, name: string) {
      const created = await request.post("http://localhost:4000/api/students", {
        data: { name, goal, level: "iniciante", hoursPerWeek: 5, deadlineWeeks: 10 },
      });
      const student = (await created.json()).student;
      const diagnostic = await request.get(`http://localhost:4000/api/students/${student.id}/diagnostic`);
      const questions = (await diagnostic.json()).questions;
      await request.post(`http://localhost:4000/api/students/${student.id}/diagnostic`, {
        data: { answers: questions.map((question: { id: string }) => ({ questionId: question.id, value: "a" })) },
      });
      const plan = await request.get(`http://localhost:4000/api/students/${student.id}/plan`);
      return plan.json();
    }

    const math = await createAndDiagnose("matematica", "Lúcia");
    const code = await createAndDiagnose("programacao", "Caio");
    expect(math.track).toBe("Matemática");
    expect(code.track).toBe("Programação");
    expect(math.plan.rationale).not.toBe(code.plan.rationale);
    expect(math.plan.weeks[0].focus).not.toBe(code.plan.weeks[0].focus);
  });

  test("correção registra dificuldade quando a resposta está errada", async ({ request }) => {
    const created = await request.post("http://localhost:4000/api/students", {
      data: { name: "Caio", goal: "programacao", level: "iniciante", hoursPerWeek: 6, deadlineWeeks: 8 },
    });
    const student = (await created.json()).student;
    const diagnostic = await request.get(`http://localhost:4000/api/students/${student.id}/diagnostic`);
    const questions = (await diagnostic.json()).questions;
    await request.post(`http://localhost:4000/api/students/${student.id}/diagnostic`, {
      data: { answers: questions.map((question: { id: string }) => ({ questionId: question.id, value: "b" })) },
    });

    const session = await request.get(`http://localhost:4000/api/students/${student.id}/session`);
    const payload = await session.json();
    const exercise = payload.currentExercise;
    expect(exercise).toBeTruthy();

    const wrong = exercise.type === "choice" ? "d" : "resposta-incorreta";
    const graded = await request.post(
      `http://localhost:4000/api/students/${student.id}/exercises/${exercise.id}/submit`,
      { data: { answer: wrong } }
    );
    const result = await graded.json();
    expect(result.result.correct).toBeFalsy();
    expect(result.result.explanation.length).toBeGreaterThan(10);
    expect(result.progress.difficulties.length).toBeGreaterThan(0);
  });
});
