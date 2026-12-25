import { useEffect, useState } from "react";
import { api } from "../api/client";
import { getStudentId } from "../state/session";
import type { ProgressPayload } from "../types";

export function ProgressPage() {
  const studentId = getStudentId();
  const [progress, setProgress] = useState<ProgressPayload | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!studentId) return;
    api.getProgress(studentId).then(setProgress).catch((err: Error) => setError(err.message));
  }, [studentId]);

  if (error) return <p className="page error">{error}</p>;
  if (!progress) return <p className="page">Lendo sua evolução...</p>;

  return (
    <div className="page stack">
      <h1>Evolução em {progress.track.title}</h1>
      <article className="card">
        <p className="muted">Domínio geral</p>
        <p className="stat">{progress.overall}%</p>
      </article>
      <div className="stack">
        {progress.competencies.map((competency) => (
          <article className="card" key={competency.id}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <strong>{competency.title}</strong>
              <span>{competency.mastery}%</span>
            </div>
            <p className="muted">{competency.summary}</p>
            <div className="bar" aria-hidden="true">
              <span style={{ width: `${competency.mastery}%` }} />
            </div>
          </article>
        ))}
      </div>
      <article className="card">
        <h2>Dificuldades identificadas</h2>
        {progress.difficulties.length === 0 ? (
          <p>Nenhuma dificuldade persistente no momento.</p>
        ) : (
          <ul>
            {progress.difficulties.map((item) => (
              <li key={item.competencyId}>
                <strong>{item.title}:</strong> {item.hint} ({item.misses} ocorrência
                {item.misses > 1 ? "s" : ""})
              </li>
            ))}
          </ul>
        )}
      </article>
    </div>
  );
}
