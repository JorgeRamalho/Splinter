export type GoalId = "programacao" | "enem" | "graduacao" | "ingles" | "matematica";
export type LevelId = "iniciante" | "intermediario" | "avancado";

export interface Competency {
  id: string;
  title: string;
  summary: string;
}

export interface Lesson {
  id: string;
  competencyId: string;
  title: string;
  mentorIntro: string;
  explanation: string;
  example: string;
  keyPoints: string[];
}

export interface Exercise {
  id: string;
  lessonId: string;
  competencyId: string;
  prompt: string;
  type: "choice" | "text";
  options?: { id: string; label: string }[];
  answer: string;
  accepted?: string[];
  explanation: string;
  difficultyHint: string;
}

export interface DiagnosticQuestion {
  id: string;
  competencyId: string;
  prompt: string;
  options: { id: string; label: string }[];
  answer: string;
  explanation: string;
}

export interface Track {
  id: GoalId;
  title: string;
  description: string;
  audience: string;
  competencies: Competency[];
  lessons: Lesson[];
  exercises: Exercise[];
  diagnostic: DiagnosticQuestion[];
}

export interface StudentProfile {
  id: string;
  name: string;
  goal: GoalId;
  level: LevelId;
  hoursPerWeek: number;
  deadlineWeeks: number;
  createdAt: string;
  diagnosticCompleted: boolean;
}

export interface DiagnosticResult {
  score: number;
  total: number;
  observedLevel: LevelId;
  strengths: string[];
  gaps: string[];
  answers: { questionId: string; value: string; correct: boolean }[];
}

export interface PlanWeek {
  week: number;
  focus: string;
  competencyIds: string[];
  sessions: { title: string; lessonId: string; minutes: number }[];
}

export interface StudyPlan {
  generatedAt: string;
  rationale: string;
  weeklyMinutes: number;
  weeks: PlanWeek[];
  currentLessonId: string;
}

export interface Attempt {
  id: string;
  exerciseId: string;
  competencyId: string;
  answer: string;
  correct: boolean;
  createdAt: string;
}

export interface Difficulty {
  competencyId: string;
  title: string;
  hint: string;
  misses: number;
}

export interface MentorMessage {
  role: "student" | "mentor";
  text: string;
  createdAt: string;
}

export interface StudentRecord {
  profile: StudentProfile;
  diagnostic?: DiagnosticResult;
  plan?: StudyPlan;
  mastery: Record<string, number>;
  completedLessons: string[];
  completedExercises: string[];
  attempts: Attempt[];
  difficulties: Difficulty[];
  mentorLog: MentorMessage[];
}

export interface StoreData {
  students: Record<string, StudentRecord>;
}
