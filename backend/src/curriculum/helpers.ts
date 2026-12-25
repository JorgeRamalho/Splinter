import type { DiagnosticQuestion, Exercise, Lesson } from "../types.js";

export function choice(
  id: string,
  lessonId: string,
  competencyId: string,
  prompt: string,
  options: [string, string, string, string],
  answer: string,
  explanation: string,
  difficultyHint: string
): Exercise {
  return {
    id,
    lessonId,
    competencyId,
    prompt,
    type: "choice",
    options: options.map((label, index) => ({
      id: String.fromCharCode(97 + index),
      label,
    })),
    answer,
    explanation,
    difficultyHint,
  };
}

export function textExercise(
  id: string,
  lessonId: string,
  competencyId: string,
  prompt: string,
  answer: string,
  accepted: string[],
  explanation: string,
  difficultyHint: string
): Exercise {
  return {
    id,
    lessonId,
    competencyId,
    prompt,
    type: "text",
    answer,
    accepted,
    explanation,
    difficultyHint,
  };
}

export function diagnostic(
  id: string,
  competencyId: string,
  prompt: string,
  options: [string, string, string, string],
  answer: string,
  explanation: string
): DiagnosticQuestion {
  return {
    id,
    competencyId,
    prompt,
    options: options.map((label, index) => ({
      id: String.fromCharCode(97 + index),
      label,
    })),
    answer,
    explanation,
  };
}

export function lesson(
  id: string,
  competencyId: string,
  title: string,
  mentorIntro: string,
  explanation: string,
  example: string,
  keyPoints: string[]
): Lesson {
  return { id, competencyId, title, mentorIntro, explanation, example, keyPoints };
}
