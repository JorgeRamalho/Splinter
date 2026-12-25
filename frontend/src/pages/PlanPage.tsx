import { useEffect, useState } from "react";
import { api } from "../api/client";
import { getStudentId } from "../state/session";
import type { StudyPlan } from "../types";

export function PlanPage() {
  const studentId = getStudentId();
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [track, setTrack] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!studentId) return;
    api
      .getPlan(studentId)
      .then((data) => {
        setPlan(data.plan);
        setTrack(data.track);
      })
      .catch((err: Error) => setError(err.message));
  }, [studentId]);

  if (error) return <p className="page error">{error}</p>;
  if (!plan) return <p className="page">Montando o plano...</p>;

  return (
    <div className="page stack">
      <h1>Plano de estudos · {track}</h1>
      <p className="muted">{plan.rationale}</p>
      <p>
        Carga semanal prevista: <strong>{plan.weeklyMinutes} minutos</strong>
      </p>
      {plan.weeks.slice(0, 8).map((week) => (
        <article className="card" key={week.week}>
          <h2>
            Semana {week.week}: {week.focus}
          </h2>
          <ul>
            {week.sessions.map((session) => (
              <li key={session.title}>
                {session.title} · {session.minutes} min
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
