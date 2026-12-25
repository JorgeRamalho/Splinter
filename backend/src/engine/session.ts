import { getTrack } from "../curriculum/index.js";
import type { StudentRecord } from "../types.js";
import { nextLessonId } from "./planner.js";

export function buildSession(record: StudentRecord) {
  const track = getTrack(record.profile.goal);
  const lessonId = record.plan?.currentLessonId ?? nextLessonId(record);
  const lesson = track.lessons.find((item) => item.id === lessonId) ?? track.lessons[0];
  const exercises = track.exercises
    .filter((item) => item.lessonId === lesson.id)
    .map((exercise) => ({
      id: exercise.id,
      prompt: exercise.prompt,
      type: exercise.type,
      options: exercise.options ?? [],
      completed: record.completedExercises.includes(exercise.id),
    }));
  const pending = exercises.find((item) => !item.completed) ?? null;
  const competency = track.competencies.find((item) => item.id === lesson.competencyId);

  return {
    track: { id: track.id, title: track.title },
    competency,
    lesson: {
      ...lesson,
      completed: record.completedLessons.includes(lesson.id),
    },
    exercises,
    currentExercise: pending,
    sessionComplete: exercises.every((item) => item.completed),
    mentorNote: record.difficulties[0]
      ? `Antes de avançar, vale retomar ${record.difficulties[0].title}: ${record.difficulties[0].hint}`
      : `Vamos trabalhar ${lesson.title} com calma. Leia o conceito, veja o exemplo e só então resolva.`,
  };
}
