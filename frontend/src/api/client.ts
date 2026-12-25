const API_ROOT = (import.meta.env.VITE_API_ROOT ?? "").replace(/\/$/, "");

function apiUrl(path: string): string {
  return `${API_ROOT}${path}`;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(apiUrl(path), {
    headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Não foi possível falar com o Splinter.");
  }
  return data as T;
}

export const api = {
  health: () => request<{ product: string; status: string; engine: string; tracks: string[] }>("/api/health"),
  tracks: () => request<{ tracks: import("../types").TrackSummary[] }>("/api/tracks"),
  createStudent: (body: unknown) =>
    request<{ student: import("../types").Student }>("/api/students", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  getStudent: (id: string) =>
    request<{
      student: import("../types").Student;
      diagnostic: import("../types").DiagnosticResult | null;
      plan: import("../types").StudyPlan | null;
    }>(`/api/students/${id}`),
  getDiagnostic: (id: string) =>
    request<{ track: { id: string; title: string }; questions: import("../types").DiagnosticQuestion[] }>(
      `/api/students/${id}/diagnostic`
    ),
  submitDiagnostic: (id: string, answers: { questionId: string; value: string }[]) =>
    request<{ diagnostic: import("../types").DiagnosticResult; plan: import("../types").StudyPlan }>(
      `/api/students/${id}/diagnostic`,
      { method: "POST", body: JSON.stringify({ answers }) }
    ),
  getPlan: (id: string) =>
    request<{ plan: import("../types").StudyPlan; track: string }>(`/api/students/${id}/plan`),
  getSession: (id: string) => request<import("../types").SessionPayload>(`/api/students/${id}/session`),
  completeLesson: (id: string, lessonId: string) =>
    request(`/api/students/${id}/lessons/${lessonId}/complete`, { method: "POST" }),
  submitExercise: (id: string, exerciseId: string, answer: string) =>
    request<{
      result: {
        correct: boolean;
        expected: string;
        explanation: string;
        mastery: number;
        difficultyHint: string | null;
      };
    }>(`/api/students/${id}/exercises/${exerciseId}/submit`, {
      method: "POST",
      body: JSON.stringify({ answer }),
    }),
  getProgress: (id: string) => request<import("../types").ProgressPayload>(`/api/students/${id}/progress`),
  mentor: (id: string, message: string) =>
    request<{ reply: string; log: { role: "student" | "mentor"; text: string }[] }>(
      `/api/students/${id}/mentor`,
      { method: "POST", body: JSON.stringify({ message }) }
    ),
  consult: (id: string, question: string) =>
    request<{ title: string; answer: string; tips: string[] }>(`/api/students/${id}/consult`, {
      method: "POST",
      body: JSON.stringify({ question }),
    }),
};
