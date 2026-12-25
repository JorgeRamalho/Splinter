import { getTrack } from "../curriculum/index.js";
import type { LevelId, StudentRecord, StudyPlan } from "../types.js";
import { nowIso } from "./text.js";

function paceLabel(level: LevelId, hoursPerWeek: number): string {
  if (hoursPerWeek <= 4) return "ritmo leve, com sessões curtas e revisão frequente";
  if (level === "iniciante") return "ritmo de base, com mais tempo em cada conceito";
  if (level === "avancado") return "ritmo de consolidação, com prática mais densa";
  return "ritmo equilibrado entre explicação, prática e revisão";
}

export function buildPlan(record: StudentRecord): StudyPlan {
  const track = getTrack(record.profile.goal);
  const observed = record.diagnostic?.observedLevel ?? record.profile.level;
  const observedLabel =
    observed === "avancado" ? "avançado" : observed === "intermediario" ? "intermediário" : "iniciante";
  const weeklyMinutes = Math.max(60, record.profile.hoursPerWeek * 60);
  const sessionMinutes = weeklyMinutes <= 240 ? 30 : 45;
  const sessionsPerWeek = Math.max(2, Math.min(5, Math.round(weeklyMinutes / sessionMinutes)));

  const ordered = [...track.competencies].sort((a, b) => {
    const masteryA = record.mastery[a.id] ?? 0;
    const masteryB = record.mastery[b.id] ?? 0;
    return masteryA - masteryB;
  });

  const weeksCount = Math.max(4, Math.min(record.profile.deadlineWeeks, 16));
  const weeks = Array.from({ length: weeksCount }, (_, index) => {
    const competency = ordered[index % ordered.length];
    const lesson = track.lessons.find((item) => item.competencyId === competency.id) ?? track.lessons[0];
    const sessions = Array.from({ length: sessionsPerWeek }, (__, sessionIndex) => ({
      title:
        sessionIndex === sessionsPerWeek - 1
          ? `Revisão dirigida: ${competency.title}`
          : `${lesson.title} · sessão ${sessionIndex + 1}`,
      lessonId: lesson.id,
      minutes: sessionMinutes,
    }));
    return {
      week: index + 1,
      focus: competency.title,
      competencyIds: [competency.id],
      sessions,
    };
  });

  const weakest = ordered[0];
  const currentLesson =
    track.lessons.find((lesson) => lesson.competencyId === weakest.id) ?? track.lessons[0];

  const gaps = record.diagnostic?.gaps.length
    ? ` O diagnóstico apontou atenção especial em: ${record.diagnostic.gaps.join(", ")}.`
    : "";

  return {
    generatedAt: nowIso(),
    rationale: `Plano de ${track.title} para ${record.profile.name}, considerando nível ${observedLabel}, ${record.profile.hoursPerWeek} horas semanais e prazo de ${record.profile.deadlineWeeks} semanas, em ${paceLabel(observed, record.profile.hoursPerWeek)}.${gaps}`,
    weeklyMinutes,
    weeks,
    currentLessonId: currentLesson.id,
  };
}

export function nextLessonId(record: StudentRecord): string {
  const track = getTrack(record.profile.goal);
  const pending = track.lessons.find((lesson) => {
    const exercises = track.exercises.filter((exercise) => exercise.lessonId === lesson.id);
    const done = exercises.every((exercise) => record.completedExercises.includes(exercise.id));
    return !done;
  });
  return pending?.id ?? track.lessons[track.lessons.length - 1].id;
}
