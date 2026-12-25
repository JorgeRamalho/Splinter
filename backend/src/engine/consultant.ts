import { getTrack } from "../curriculum/index.js";
import type { StudentRecord } from "../types.js";
import { normalize } from "./text.js";

const guidance: Record<string, string[]> = {
  programacao: [
    "Trate programação como prática deliberada: um conceito, um exemplo, um exercício e uma revisão do erro.",
    "Não avance para frameworks enquanto lógica, variáveis, decisão, repetição e funções ainda oscilarem.",
    "Registre o erro com a causa: sintaxe, raciocínio ou pressa. Cada causa pede uma correção diferente.",
  ],
  enem: [
    "Monte a semana com leitura de comando, um bloco por área e revisão dos erros, não só de conteúdo novo.",
    "Na reta final, priorize questões comentadas e o caderno de dificuldades.",
    "Redação precisa de treino regular: tese, dois argumentos e intervenção completa.",
  ],
  graduacao: [
    "A universidade cobra autonomia: leia com pergunta, recupere sem olhar e escreva para pensar.",
    "Proteja blocos de estudo no calendário como se fossem aula.",
    "Procure o professor ou monitor com uma dúvida específica, não com um 'não entendi nada'.",
  ],
  ingles: [
    "Combine vocabulário em frase, estrutura gramatical e leitura curta todos os dias.",
    "Fale em voz alta frases prontas de uso real: pedir, perguntar, repetir, discordar.",
    "Revise o erro do dia seguinte; exposição sem correção consolida o desvio.",
  ],
  matematica: [
    "Reconstrua a base na ordem: números, álgebra, funções, geometria e dados.",
    "Toda conta precisa de sentido: o resultado é possível neste contexto?",
    "Quando errar, identifique se a falha foi conceito, procedimento ou leitura do enunciado.",
  ],
};

export function consult(record: StudentRecord, question: string): { title: string; answer: string; tips: string[] } {
  const track = getTrack(record.profile.goal);
  const text = normalize(question);
  const tips = guidance[record.profile.goal];
  const overallGaps = record.diagnostic
    ? record.diagnostic.gaps.join(", ") || "nenhuma lacuna crítica nesta sondagem"
    : "ainda em mapeamento";

  if (text.includes("tempo") || text.includes("rotina") || text.includes("organizar")) {
    return {
      title: "Organização da rotina",
      answer: `${record.profile.name}, com ${record.profile.hoursPerWeek} horas semanais em ${track.title}, o melhor desenho é proteger ${Math.max(2, Math.round(record.profile.hoursPerWeek))} sessões curtas. Cada sessão tem um objetivo único e termina com uma correção. As lacunas atuais são: ${overallGaps}.`,
      tips,
    };
  }

  if (text.includes("prova") || text.includes("reta") || text.includes("enem") || text.includes("prazo")) {
    return {
      title: "Reta de preparação",
      answer: `Faltam cerca de ${record.profile.deadlineWeeks} semanas no seu plano. Use este período para consolidar o que o diagnóstico e os exercícios já revelaram, em vez de abrir frentes novas demais. Revisão dirigida e caderno de erros rendem mais do que volume sem correção.`,
      tips,
    };
  }

  if (text.includes("curso") || text.includes("faculdade") || text.includes("carreira") || text.includes("graduacao")) {
    return {
      title: "Orientação acadêmica",
      answer: `Seu objetivo atual no Splinter é ${track.title}. Antes de escolher um caminho longo, observe em quais competências você sustenta atenção e progresso. A escolha acadêmica fica mais sólida quando método de estudo e interesse caminham juntos.`,
      tips,
    };
  }

  return {
    title: `Consultoria para ${track.title}`,
    answer: `${record.profile.name}, sua jornada em ${track.title} está no nível ${record.diagnostic?.observedLevel ?? record.profile.level}. ${tips[0]} ${tips[1]} Se quiser, posso detalhar rotina, reta de preparação ou próximo marco do plano.`,
    tips,
  };
}
