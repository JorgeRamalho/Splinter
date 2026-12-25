import { FormEvent, useEffect, useState } from "react";
import { api } from "../api/client";
import { getStudentId } from "../state/session";
import type { SessionPayload } from "../types";

export function SessionPage() {
  const studentId = getStudentId();
  const [session, setSession] = useState<SessionPayload | null>(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    explanation: string;
    difficultyHint: string | null;
  } | null>(null);
  const [error, setError] = useState("");

  async function load() {
    if (!studentId) return;
    const data = await api.getSession(studentId);
    setSession(data);
    setAnswer("");
  }

  useEffect(() => {
    load().catch((err: Error) => setError(err.message));
  }, [studentId]);

  async function markLessonRead() {
    if (!studentId || !session) return;
    await api.completeLesson(studentId, session.lesson.id);
    await load();
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!studentId || !session?.currentExercise || !answer.trim()) return;
    try {
      const payload = await api.submitExercise(studentId, session.currentExercise.id, answer);
      setFeedback(payload.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível corrigir.");
    }
  }

  async function next() {
    setFeedback(null);
    await load();
  }

  if (error) return <p className="page error">{error}</p>;
  if (!session) return <p className="page">Preparando a sessão...</p>;

  return (
    <div className="page stack">
      <p className="chip">{session.competency?.title}</p>
      <h1>{session.lesson.title}</h1>
      <article className="card stack">
        <p>
          <strong>Mentor:</strong> {session.lesson.mentorIntro}
        </p>
        <p>{session.lesson.explanation}</p>
        <p>
          <strong>Exemplo:</strong> {session.lesson.example}
        </p>
        <ul>
          {session.lesson.keyPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {!session.lesson.completed ? (
          <button className="btn btn-forest" type="button" onClick={markLessonRead}>
            Li o conceito e quero praticar
          </button>
        ) : (
          <p className="muted">Conceito registrado. Agora é hora da prática.</p>
        )}
      </article>

      {feedback ? (
        <article className={`card stack ${feedback.correct ? "feedback-ok" : "feedback-bad"}`}>
          <h2>{feedback.correct ? "Você acertou" : "Vamos revisar este ponto"}</h2>
          <p>{feedback.explanation}</p>
          {feedback.difficultyHint ? <p>Dificuldade identificada: {feedback.difficultyHint}</p> : null}
          <button className="btn btn-forest" type="button" onClick={next}>
            Continuar
          </button>
        </article>
      ) : session.sessionComplete ? (
        <article className="card">
          <h2>Sessão concluída</h2>
          <p>O Splinter atualizou seu domínio e já pode indicar o próximo passo no painel.</p>
        </article>
      ) : session.lesson.completed && session.currentExercise ? (
        <form className="card stack" onSubmit={submit}>
          <h2>Atividade</h2>
          <p>{session.currentExercise.prompt}</p>
          {session.currentExercise.type === "choice" ? (
            <div className="choice-grid">
              {session.currentExercise.options.map((option) => (
                <label className={`choice ${answer === option.id ? "active" : ""}`} key={option.id}>
                  <input
                    type="radio"
                    name="exercise"
                    checked={answer === option.id}
                    onChange={() => setAnswer(option.id)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          ) : (
            <label>
              Sua resposta
              <input value={answer} onChange={(event) => setAnswer(event.target.value)} />
            </label>
          )}
          <button className="btn btn-forest" type="submit" disabled={!answer.trim()}>
            Enviar para correção
          </button>
        </form>
      ) : null}
    </div>
  );
}
