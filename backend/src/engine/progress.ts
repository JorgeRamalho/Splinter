import { getTrack } from "../curriculum/index.js";
import type { StudentRecord } from "../types.js";

export function buildProgress(record: StudentRecord) {
  const track = getTrack(record.profile.goal);
  const competencies = track.competencies.map((competency) => ({
    id: competency.id,
    title: competency.title,
    summary: competency.summary,
    mastery: record.mastery[competency.id] ?? 0,
  }));
  const overall =
    competencies.length === 0
      ? 0
      : Math.round(competencies.reduce((sum, item) => sum + item.mastery, 0) / competencies.length);

  return {
    student: record.profile,
    track: { id: track.id, title: track.title },
    overall,
    competencies,
    difficulties: record.difficulties,
    completedLessons: record.completedLessons.length,
    completedExercises: record.completedExercises.length,
    attempts: record.attempts.length,
    recentAttempts: record.attempts.slice(-6).reverse(),
    diagnostic: record.diagnostic ?? null,
  };
}
