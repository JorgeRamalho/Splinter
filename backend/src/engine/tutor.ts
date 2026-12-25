import { getTrack } from "../curriculum/index.js";
import type { StudentRecord } from "../types.js";
import { normalize } from "./text.js";

export function mentorReply(record: StudentRecord, message: string): string {
  const track = getTrack(record.profile.goal);
  const text = normalize(message);
  const lesson =
    track.lessons.find((item) => item.id === record.plan?.currentLessonId) ?? track.lessons[0];

  if (!text) {
    return "Estou aqui. Diga o que travou: o conceito, o exercício ou o próximo passo do plano.";
  }

  if (text.includes("plano") || text.includes("hoje") || text.includes("estudar")) {
    const week = record.plan?.weeks[0];
    return week
      ? `${record.profile.name}, hoje o foco é ${week.focus}. Comece pela sessão "${week.sessions[0]?.title}". Depois da prática, eu corrijo e ajusto o que ainda estiver frágil.`
      : "Seu plano ainda não foi gerado. Conclua o diagnóstico para eu organizar a jornada.";
  }

  if (text.includes("dificuldade") || text.includes("erro") || text.includes("nao entendi") || text.includes("não entendi")) {
    if (record.difficulties.length === 0) {
      return `Ainda não registrei uma dificuldade persistente. Se algo não fechou em ${lesson.title}, me diga a parte exata: definição, exemplo ou exercício.`;
    }
    const first = record.difficulties[0];
    return `A dificuldade mais recente está em ${first.title}. O ponto observado foi: ${first.hint} Vamos retomar essa competência com um exemplo menor antes de avançar.`;
  }

  const matchedLesson = track.lessons.find((item) =>
    text.includes(normalize(item.title)) ||
    item.keyPoints.some((point) => text.includes(normalize(point).slice(0, 18)))
  );

  const target = matchedLesson ?? lesson;
  return `${record.profile.name}, sobre ${target.title}: ${target.mentorIntro} ${target.explanation} Ponto-chave: ${target.keyPoints[0]}. Quando quiser, resolva a atividade desta sessão para eu corrigir com você.`;
}
