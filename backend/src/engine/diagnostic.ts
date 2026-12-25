import { getTrack } from "../curriculum/index.js";
import type { DiagnosticResult, LevelId, StudentRecord } from "../types.js";

function observedLevel(score: number, total: number): LevelId {
  const ratio = total === 0 ? 0 : score / total;
  if (ratio < 0.45) return "iniciante";
  if (ratio < 0.8) return "intermediario";
  return "avancado";
}

export function gradeDiagnostic(
  record: StudentRecord,
  answers: { questionId: string; value: string }[]
): DiagnosticResult {
  const track = getTrack(record.profile.goal);
  const byId = new Map(answers.map((item) => [item.questionId, item.value]));
  const graded = track.diagnostic.map((question) => {
    const value = (byId.get(question.id) ?? "").trim().toLowerCase();
    return {
      questionId: question.id,
      value,
      correct: value === question.answer,
      competencyId: question.competencyId,
    };
  });

  const score = graded.filter((item) => item.correct).length;
  const strengths = track.competencies
    .filter((competency) =>
      graded.filter((item) => item.competencyId === competency.id).every((item) => item.correct) &&
      graded.some((item) => item.competencyId === competency.id)
    )
    .map((competency) => competency.title);

  const gaps = track.competencies
    .filter((competency) =>
      graded.some((item) => item.competencyId === competency.id && !item.correct)
    )
    .map((competency) => competency.title);

  return {
    score,
    total: track.diagnostic.length,
    observedLevel: observedLevel(score, track.diagnostic.length),
    strengths,
    gaps,
    answers: graded.map(({ questionId, value, correct }) => ({ questionId, value, correct })),
  };
}

export function seedMastery(record: StudentRecord): Record<string, number> {
  const track = getTrack(record.profile.goal);
  const mastery: Record<string, number> = {};
  for (const competency of track.competencies) {
    const related = record.diagnostic?.answers.filter((answer) => {
      const question = track.diagnostic.find((item) => item.id === answer.questionId);
      return question?.competencyId === competency.id;
    }) ?? [];
    if (related.length === 0) {
      mastery[competency.id] = record.profile.level === "avancado" ? 45 : record.profile.level === "intermediario" ? 30 : 15;
      continue;
    }
    const correct = related.filter((item) => item.correct).length;
    mastery[competency.id] = Math.round((correct / related.length) * 55);
  }
  return mastery;
}
