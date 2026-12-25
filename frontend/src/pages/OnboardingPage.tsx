import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { Brand } from "../components/Brand";
import { setStudentId } from "../state/session";
import type { GoalId, LevelId } from "../types";
import { goalLabels, levelLabels } from "../types";

const goals = Object.keys(goalLabels) as GoalId[];
const levels = Object.keys(levelLabels) as LevelId[];

export function OnboardingPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [goal, setGoal] = useState<GoalId>("matematica");
  const [level, setLevel] = useState<LevelId>("iniciante");
  const [hoursPerWeek, setHoursPerWeek] = useState(6);
  const [deadlineWeeks, setDeadlineWeeks] = useState(12);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { student } = await api.createStudent({
        name,
        goal,
        level,
        hoursPerWeek,
        deadlineWeeks,
      });
      setStudentId(student.id);
      navigate("/diagnostico");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível iniciar a jornada.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="app-top" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <Link to="/">
          <Brand />
        </Link>
      </div>
      <h1>Vamos começar pelo seu ponto de partida</h1>
      <p className="muted">O Splinter usa essas respostas para diagnosticar, planejar e acompanhar você.</p>
      <form className="card form" onSubmit={onSubmit}>
        <label>
          Como o Splinter deve te chamar?
          <input value={name} onChange={(event) => setName(event.target.value)} required minLength={2} />
        </label>
        <fieldset className="choice-grid">
          <legend>Qual é o seu objetivo?</legend>
          {goals.map((item) => (
            <label className={`choice ${goal === item ? "active" : ""}`} key={item}>
              <input type="radio" name="goal" checked={goal === item} onChange={() => setGoal(item)} />
              {goalLabels[item]}
            </label>
          ))}
        </fieldset>
        <fieldset className="choice-grid">
          <legend>Qual é o seu nível hoje?</legend>
          {levels.map((item) => (
            <label className={`choice ${level === item ? "active" : ""}`} key={item}>
              <input type="radio" name="level" checked={level === item} onChange={() => setLevel(item)} />
              {levelLabels[item]}
            </label>
          ))}
        </fieldset>
        <div className="grid-2">
          <label>
            Horas por semana
            <input
              type="number"
              min={1}
              max={40}
              value={hoursPerWeek}
              onChange={(event) => setHoursPerWeek(Number(event.target.value))}
            />
          </label>
          <label>
            Prazo em semanas
            <input
              type="number"
              min={2}
              max={52}
              value={deadlineWeeks}
              onChange={(event) => setDeadlineWeeks(Number(event.target.value))}
            />
          </label>
        </div>
        {error ? <p className="error">{error}</p> : null}
        <button className="btn btn-forest" type="submit" disabled={loading}>
          {loading ? "Preparando diagnóstico..." : "Continuar para o diagnóstico"}
        </button>
      </form>
    </div>
  );
}
