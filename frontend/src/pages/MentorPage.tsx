import { FormEvent, useState } from "react";
import { api } from "../api/client";
import { getStudentId } from "../state/session";

export function MentorPage() {
  const studentId = getStudentId();
  const [message, setMessage] = useState("");
  const [log, setLog] = useState<{ role: "student" | "mentor"; text: string }[]>([]);
  const [error, setError] = useState("");

  async function send(event: FormEvent) {
    event.preventDefault();
    if (!studentId || !message.trim()) return;
    try {
      const payload = await api.mentor(studentId, message);
      setLog(payload.log);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "O mentor não respondeu.");
    }
  }

  return (
    <div className="page stack">
      <h1>Conversa com o mentor</h1>
      <p className="muted">Pergunte sobre o plano, uma dificuldade ou o conceito da sessão atual.</p>
      <div className="card chat">
        {log.length === 0 ? <p>O Splinter está pronto para acompanhar você.</p> : null}
        {log.map((item, index) => (
          <div className={`bubble ${item.role}`} key={`${item.role}-${index}`}>
            {item.text}
          </div>
        ))}
      </div>
      <form className="card form" onSubmit={send}>
        <label>
          Sua mensagem
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={3} />
        </label>
        {error ? <p className="error">{error}</p> : null}
        <button className="btn btn-forest" type="submit">
          Enviar ao mentor
        </button>
      </form>
    </div>
  );
}
