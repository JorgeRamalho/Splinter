import { FormEvent, useState } from "react";
import { api } from "../api/client";
import { getStudentId } from "../state/session";

const prompts = [
  "Como organizar minha rotina de estudos?",
  "Como usar a reta final até o prazo?",
  "Como decidir o próximo passo acadêmico?",
];

export function ConsultPage() {
  const studentId = getStudentId();
  const [question, setQuestion] = useState(prompts[0]);
  const [result, setResult] = useState<{ title: string; answer: string; tips: string[] } | null>(null);
  const [error, setError] = useState("");

  async function ask(event: FormEvent) {
    event.preventDefault();
    if (!studentId) return;
    try {
      setResult(await api.consult(studentId, question));
    } catch (err) {
      setError(err instanceof Error ? err.message : "A consultoria não respondeu.");
    }
  }

  return (
    <div className="page stack">
      <h1>Consultoria acadêmica</h1>
      <p className="muted">Orientação alinhada ao seu objetivo, prazo e evolução.</p>
      <div className="row">
        {prompts.map((item) => (
          <button className="btn btn-ghost" type="button" key={item} onClick={() => setQuestion(item)}>
            {item}
          </button>
        ))}
      </div>
      <form className="card form" onSubmit={ask}>
        <label>
          Sua pergunta
          <textarea value={question} onChange={(event) => setQuestion(event.target.value)} rows={3} />
        </label>
        {error ? <p className="error">{error}</p> : null}
        <button className="btn btn-forest" type="submit">
          Pedir orientação
        </button>
      </form>
      {result ? (
        <article className="card stack">
          <h2>{result.title}</h2>
          <p>{result.answer}</p>
          <ul>
            {result.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </article>
      ) : null}
    </div>
  );
}
