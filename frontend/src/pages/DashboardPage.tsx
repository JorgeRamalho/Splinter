import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { getStudentId } from "../state/session";
import type { ProgressPayload, SessionPayload, StudyPlan } from "../types";
import { goalLabels } from "../types";

export function DashboardPage() {
  const studentId = getStudentId();
  const [progress, setProgress] = useState<ProgressPayload | null>(null);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [session, setSession] = useState<SessionPayload | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!studentId) return;
    Promise.all([api.getProgress(studentId), api.getPlan(studentId), api.getSession(studentId)])
      .then(([progressData, planData, sessionData]) => {
        setProgress(progressData);
        setPlan(planData.plan);
        setSession(sessionData);
      })
      .catch((err: Error) => setError(err.message));
  }, [studentId]);

  if (error) return <p className="page error">{error}</p>;
  if (!progress || !plan || !session) return <p className="page">Carregando o painel do mentor...</p>;

  return (
    <div className="page stack">
      <div>
        <p className="chip">{goalLabels[progress.student.goal]}</p>
        <h1>
          Olá, {progress.student.name}. Seu mentor está acompanhando {progress.track.title}.
        </h1>
        <p className="muted">{plan.rationale}</p>
      </div>
      <div className="grid-3">
        <article className="card">
          <p className="muted">Domínio geral</p>
          <p className="stat">{progress.overall}%</p>
        </article>
        <article className="card">
          <p className="muted">Exercícios concluídos</p>
          <p className="stat">{progress.completedExercises}</p>
        </article>
        <article className="card">
          <p className="muted">Dificuldades em aberto</p>
          <p className="stat">{progress.difficulties.length}</p>
        </article>
      </div>
      <article className="card stack">
        <h2>Sessão de hoje</h2>
        <p>{session.mentorNote}</p>
        <p>
          <strong>{session.lesson.title}</strong> — {session.competency?.title}
        </p>
        <Link className="btn btn-forest" to="/app/sessao">
          Começar sessão
        </Link>
      </article>
      <article className="card">
        <h2>Foco da semana</h2>
        <p>{plan.weeks[0]?.focus}</p>
        <ul>
          {plan.weeks[0]?.sessions.map((item) => (
            <li key={item.title}>
              {item.title} · {item.minutes} min
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
