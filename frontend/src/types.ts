export type GoalId = "programacao" | "enem" | "graduacao" | "ingles" | "matematica";
export type LevelId = "iniciante" | "intermediario" | "avancado";

export interface Student {
  id: string;
  name: string;
  goal: GoalId;
  level: LevelId;
  hoursPerWeek: number;
  deadlineWeeks: number;
  createdAt: string;
  diagnosticCompleted: boolean;
}

export interface TrackSummary {
  id: GoalId;
  title: string;
  description: string;
  audience: string;
  competencies: { id: string; title: string; summary: string }[];
}

export interface DiagnosticQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
}

export interface DiagnosticResult {
  score: number;
  total: number;
  observedLevel: LevelId;
  strengths: string[];
  gaps: string[];
}

export interface StudyPlan {
  generatedAt: string;
  rationale: string;
  weeklyMinutes: number;
  currentLessonId: string;
  weeks: {
    week: number;
    focus: string;
    competencyIds: string[];
    sessions: { title: string; lessonId: string; minutes: number }[];
  }[];
}

export interface SessionPayload {
  track: { id: GoalId; title: string };
  competency?: { id: string; title: string; summary: string };
  lesson: {
    id: string;
    title: string;
    mentorIntro: string;
    explanation: string;
    example: string;
    keyPoints: string[];
    completed: boolean;
  };
  exercises: {
    id: string;
    prompt: string;
    type: "choice" | "text";
    options: { id: string; label: string }[];
    completed: boolean;
  }[];
  currentExercise: {
    id: string;
    prompt: string;
    type: "choice" | "text";
    options: { id: string; label: string }[];
    completed: boolean;
  } | null;
  sessionComplete: boolean;
  mentorNote: string;
}

export interface ProgressPayload {
  student: Student;
  track: { id: GoalId; title: string };
  overall: number;
  competencies: { id: string; title: string; summary: string; mastery: number }[];
  difficulties: { competencyId: string; title: string; hint: string; misses: number }[];
  completedLessons: number;
  completedExercises: number;
  attempts: number;
}

export const goalLabels: Record<GoalId, string> = {
  programacao: "Programação",
  enem: "ENEM",
  graduacao: "Graduação",
  ingles: "Inglês",
  matematica: "Matemática",
};

export const levelLabels: Record<LevelId, string> = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
};
