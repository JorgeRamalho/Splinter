import type { Track } from "../types.js";
import { choice, diagnostic, lesson, textExercise } from "./helpers.js";

export const ingles: Track = {
  id: "ingles",
  title: "Inglês",
  description: "Vocabulário, estruturas essenciais e leitura com prática corrigida.",
  audience: "Quem quer usar inglês em estudo, trabalho ou situações cotidianas.",
  competencies: [
    { id: "ing-vocab", title: "Vocabulário essencial", summary: "Palavras de alta frequência e contexto." },
    { id: "ing-presente", title: "Presente simples", summary: "Rotinas, fatos e terceira pessoa." },
    { id: "ing-passado", title: "Passado simples", summary: "Ações concluídas e verbos regulares." },
    { id: "ing-leitura", title: "Leitura", summary: "Ideia principal e pistas do texto." },
    { id: "ing-uso", title: "Uso cotidiano", summary: "Perguntas, pedidos e respostas curtas." },
  ],
  lessons: [
    lesson(
      "ing-l1",
      "ing-vocab",
      "Palavras que aparecem o tempo todo",
      "Vocabulário rende mais quando a palavra entra em uma frase útil.",
      "Comece por verbos e nomes de alta frequência: be, have, go, work, study, need, time, day, people. Aprenda a palavra com um exemplo: I need more time. Anote também uma colocação, como make a decision, e não apenas a tradução isolada.",
      "I study English every day. Aqui study é o verbo e every day marca rotina.",
      ["Aprenda a palavra em frase", "Priorize alta frequência", "Registre colocações"]
    ),
    lesson(
      "ing-l2",
      "ing-presente",
      "Presente simples para rotina e fato",
      "O presente simples descreve o que acontece com regularidade ou o que é verdade geral.",
      "Use a forma base com I/you/we/they: I work. Na terceira pessoa do singular, acrescente -s: she works. Negativas usam do/does not: he does not work. Perguntas invertem o auxiliar: Does she work?",
      "She studies at night. He does not study on Sunday. Do you study in the morning?",
      ["He/she/it pedem -s no verbo", "Negativa usa do/does", "Pergunta começa com Do/Does"]
    ),
    lesson(
      "ing-l3",
      "ing-passado",
      "Passado simples",
      "O passado simples marca uma ação concluída em um tempo já encerrado.",
      "Verbos regulares recebem -ed: worked, studied. Muitos verbos comuns são irregulares: go → went, have → had, see → saw. Na negativa e na pergunta, o auxiliar did já carrega o passado, e o verbo principal volta à forma base: Did you go? I did not go.",
      "Yesterday I studied math. I did not watch TV. Did you finish the exercise?",
      ["Ação concluída no passado", "Did pede verbo na forma base", "Memorize irregulares frequentes"]
    ),
    lesson(
      "ing-l4",
      "ing-leitura",
      "Ler para encontrar a ideia principal",
      "Leitura eficiente começa pela pergunta: do que este texto trata?",
      "Leia o título, a primeira frase e as palavras repetidas. A ideia principal não é um detalhe isolado. Depois procure pistas: because, but, however. Se uma palavra for desconhecida, tente inferir pelo contexto antes de interromper a leitura.",
      "Texto: Many students study at night because the house is quieter. Ideia: o silêncio favorece o estudo noturno.",
      ["Busque a ideia principal primeiro", "Use conectores como pistas", "Infira palavras pelo contexto"]
    ),
    lesson(
      "ing-l5",
      "ing-uso",
      "Perguntas e respostas do dia a dia",
      "Comunicação básica depende de poucas estruturas bem treinadas.",
      "Perguntas úteis: What is your name? Where do you live? Can you help me? Could you repeat that? Respostas curtas são naturais: Yes, I can. No, I don't. Peça esclarecimento em vez de fingir que entendeu.",
      "A: Could you repeat that, please? B: Sure. The class starts at 8.",
      ["Tenha perguntas prontas", "Respostas curtas são suficientes", "Peça repetição quando precisar"]
    ),
  ],
  exercises: [
    choice("ing-e1", "ing-l1", "ing-vocab", "A frase mais natural para 'Eu preciso de mais tempo' é:", ["I need more time.", "I more time need.", "I needing time more.", "Need I time more."], "a", "A ordem básica é sujeito + verbo + complemento.", "Traduz palavra por palavra sem ordem do inglês."),
    textExercise("ing-e2", "ing-l1", "ing-vocab", "Traduza para inglês: estudar", "study", ["study", "to study"], "Estudar = study.", "Vocabulário essencial ainda instável."),
    choice("ing-e3", "ing-l2", "ing-presente", "Complete: She ___ English every day.", ["study", "studies", "studying", "studied"], "b", "Terceira pessoa do singular no presente recebe -s/-ies.", "Esquece o -s da terceira pessoa."),
    choice("ing-e4", "ing-l2", "ing-presente", "A negativa correta é:", ["He don't work.", "He doesn't work.", "He not work.", "He doesn't works."], "b", "Com he/she/it, use doesn't + verbo na forma base.", "Mistura auxiliar e forma do verbo."),
    choice("ing-e5", "ing-l3", "ing-passado", "O passado de go é:", ["goed", "went", "gone", "goes"], "b", "Go é irregular: went.", "Regulariza verbo irregular."),
    choice("ing-e6", "ing-l3", "ing-passado", "A pergunta correta é:", ["Did you went?", "Did you go?", "Do you went?", "Went you?"], "b", "Did já marca o passado; o verbo principal fica na base.", "Marca o passado duas vezes."),
    choice("ing-e7", "ing-l4", "ing-leitura", "A ideia principal de um texto é:", ["o detalhe mais raro", "o assunto central", "a palavra mais longa", "a última vírgula"], "b", "Ideia principal é o núcleo do texto.", "Confunde detalhe com ideia principal."),
    choice("ing-e8", "ing-l4", "ing-leitura", "Because geralmente introduz:", ["uma oposição", "uma causa", "uma lista", "um cumprimento"], "b", "Because apresenta causa.", "Não usa conectores como pista de leitura."),
    choice("ing-e9", "ing-l5", "ing-uso", "Para pedir que alguém repita, diga:", ["Could you repeat that?", "You repeat now.", "Repeat you that?", "That repeat could?"], "a", "Could you ...? é um pedido educado.", "Monta pedido sem estrutura interrogativa."),
    textExercise("ing-e10", "ing-l5", "ing-uso", "Responda em inglês: Yes, I ___. (can)", "can", ["can", "yes i can", "yes, i can"], "A resposta curta natural é Yes, I can.", "Não usa resposta curta com auxiliar."),
  ],
  diagnostic: [
    diagnostic("ing-d1", "ing-vocab", "Como se diz 'livro' em inglês?", ["house", "book", "table", "school"], "b", "Book = livro."),
    diagnostic("ing-d2", "ing-presente", "Complete: He ___ to school.", ["go", "goes", "going", "went"], "b", "He goes."),
    diagnostic("ing-d3", "ing-passado", "Yesterday I ___ a movie.", ["watch", "watched", "watching", "watches"], "b", "Ação concluída no passado: watched."),
    diagnostic("ing-d4", "ing-leitura", "However indica principalmente:", ["adição", "contraste", "hora", "lugar"], "b", "However marca contraste."),
    diagnostic("ing-d5", "ing-uso", "A pergunta 'Where do you live?' pede:", ["idade", "lugar", "profissão", "hora"], "b", "Where pergunta lugar."),
    diagnostic("ing-d6", "ing-presente", "A negativa de I work é:", ["I not work", "I don't work", "I doesn't work", "I no work"], "b", "I don't work."),
  ],
};
