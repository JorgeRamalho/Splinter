import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { getStudentId } from "../state/session";
import type { DiagnosticQuestion, DiagnosticResult } from "../types";
import { levelLabels } from "../types";

export function DiagnosticPage() {
  const navigate = useNavigate();
  const studentId = getStudentId();
  const [questions, setQuestions] = useState<DiagnosticQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState("");
  const [trackTitle, setTrackTitle] = useState("");

  useEffect(() => {
    if (!studentId) {
      navigate("/comecar");
      return;
    }
    api
      .getStudent(studentId)
      .then((data) => {
        if (data.student.diagnosticCompleted) {
          navigate("/app");
          return;
        }
        return api.getDiagnostic(studentId).then((payload) => {
          setQuestions(payload.questions);
          setTrackTitle(payload.track.title);
        });
      })
      .catch((err: Error) => setError(err.message));
  }, [navigate, studentId]);

  const current = questions[index];

  async function confirm() {
    if (!studentId || !current || !answers[current.id]) return;
    if (index < questions.length - 1) {
      setIndex(index + 1);
      return;
    }
    try {
      const payload = await api.submitDiagnostic(
        studentId,
        questions.map((question) => ({ questionId: question.id, value: answers[question.id] }))
      );
      setResult(payload.diagnostic);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível corrigir o diagnóstico.");
    }
  }

  if (result) {
    return (
      <div className="page">
        <h1>Diagnóstico concluído</h1>
        <div className="card stack">
          <p>
            Você acertou {result.score} de {result.total}. O Splinter observou nível{" "}
            <strong>{levelLabels[result.observedLevel]}</strong>.
          </p>
          <p>
            <strong>Pontos firmes:</strong> {result.strengths.join(", ") || "ainda em construção"}
          </p>
          <p>
            <strong>Lacunas:</strong> {result.gaps.join(", ") || "nenhuma lacuna crítica nesta sondagem"}
          </p>
          <button className="btn btn-forest" type="button" onClick={() => navigate("/app")}>
            Ver meu plano e começar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Sondagem de {trackTitle || "conhecimento"}</h1>
      <p className="muted">Isto não é uma prova punitiva. É o mapa inicial da sua jornada.</p>
      {error ? <p className="error">{error}</p> : null}
      {current ? (
        <div className="card stack">
          <p>
            Questão {index + 1} de {questions.length}
          </p>
          <h2>{current.prompt}</h2>
          <div className="choice-grid">
            {current.options.map((option) => (
              <label className={`choice ${answers[current.id] === option.id ? "active" : ""}`} key={option.id}>
                <input
                  type="radio"
                  name={current.id}
                  checked={answers[current.id] === option.id}
                  onChange={() => setAnswers({ ...answers, [current.id]: option.id })}
                />
                {option.label}
              </label>
            ))}
          </div>
          <button className="btn btn-forest" type="button" onClick={confirm} disabled={!answers[current.id]}>
            {index < questions.length - 1 ? "Próxima questão" : "Concluir diagnóstico"}
          </button>
        </div>
      ) : (
        <p>Carregando sondagem...</p>
      )}
    </div>
  );
}
