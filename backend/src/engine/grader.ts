import { getTrack } from "../curriculum/index.js";
import type { Exercise, StudentRecord } from "../types.js";
import { answersMatch, nowIso, uid } from "./text.js";

export function findExercise(record: StudentRecord, exerciseId: string): Exercise | undefined {
  return getTrack(record.profile.goal).exercises.find((item) => item.id === exerciseId);
}

export function gradeExercise(record: StudentRecord, exercise: Exercise, answer: string) {
  const correct =
    exercise.type === "choice"
      ? answer.trim().toLowerCase() === exercise.answer
      : answersMatch(answer, exercise.answer, exercise.accepted);

  record.attempts.push({
    id: uid("att"),
    exerciseId: exercise.id,
    competencyId: exercise.competencyId,
    answer,
    correct,
    createdAt: nowIso(),
  });

  const current = record.mastery[exercise.competencyId] ?? 0;
  record.mastery[exercise.competencyId] = Math.max(
    0,
    Math.min(100, current + (correct ? 12 : -8))
  );

  if (correct) {
    if (!record.completedExercises.includes(exercise.id)) {
      record.completedExercises.push(exercise.id);
    }
    record.difficulties = record.difficulties
      .map((item) =>
        item.competencyId === exercise.competencyId ? { ...item, misses: item.misses - 1 } : item
      )
      .filter((item) => item.misses > 0);
  } else {
    const existing = record.difficulties.find((item) => item.competencyId === exercise.competencyId);
    if (existing) {
      existing.misses += 1;
      existing.hint = exercise.difficultyHint;
    } else {
      const competency = getTrack(record.profile.goal).competencies.find(
        (item) => item.id === exercise.competencyId
      );
      record.difficulties.push({
        competencyId: exercise.competencyId,
        title: competency?.title ?? exercise.competencyId,
        hint: exercise.difficultyHint,
        misses: 1,
      });
    }
  }

  return {
    correct,
    expected: exercise.answer,
    explanation: exercise.explanation,
    mastery: record.mastery[exercise.competencyId],
    difficultyHint: correct ? null : exercise.difficultyHint,
  };
}
