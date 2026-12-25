import type { Track } from "../types.js";
import { choice, diagnostic, lesson, textExercise } from "./helpers.js";

export const graduacao: Track = {
  id: "graduacao",
  title: "Graduação",
  description: "Método universitário: leitura, escrita, organização e autonomia acadêmica.",
  audience: "Estudantes que precisam estudar com método no ritmo da universidade.",
  competencies: [
    { id: "grad-metodo", title: "Método de estudo", summary: "Planejar, recuperar e revisar com intenção." },
    { id: "grad-leitura", title: "Leitura acadêmica", summary: "Ler artigo e capítulo com objetivo." },
    { id: "grad-escrita", title: "Escrita acadêmica", summary: "Parágrafo, tese e citação responsável." },
    { id: "grad-tempo", title: "Gestão do tempo", summary: "Prioridade, blocos de estudo e prazos." },
    { id: "grad-pesquisa", title: "Pesquisa inicial", summary: "Pergunta, fonte e registro do percurso." },
  ],
  lessons: [
    lesson(
      "grad-l1",
      "grad-metodo",
      "Estudar para recuperar, não só para reler",
      "Na graduação, reler o texto várias vezes dá sensação de estudo e pouca retenção.",
      "Depois de ler, feche o material e tente explicar a ideia com suas palavras. Esse esforço de recuperação fortalece a memória. Em seguida, confira o que faltou e revise só esses pontos. Sessões curtas e frequentes rendem mais do que vésperas longas.",
      "Após ler um capítulo sobre ética, escreva em cinco linhas o argumento central sem olhar o livro. Depois compare.",
      ["Recuperação ativa supera releitura passiva", "Revise a lacuna, não o capítulo inteiro", "Distribua o estudo ao longo da semana"]
    ),
    lesson(
      "grad-l2",
      "grad-leitura",
      "Leitura acadêmica com objetivo",
      "Um texto universitário não se lê como postagem rápida.",
      "Antes de ler, defina a pergunta: preciso do conceito, do método ou da crítica? Percorra título, resumo, intertítulos e conclusão. Na leitura atenta, anote a tese do autor, os conceitos-chave e uma dúvida. Ler sem pergunta produz fichamento morto.",
      "Pergunta: qual é a tese deste artigo sobre evasão? Anotação: o autor defende que pertencimento pesa tanto quanto desempenho.",
      ["Leia com uma pergunta", "Mapeie a estrutura antes do detalhe", "Registre tese, conceito e dúvida"]
    ),
    lesson(
      "grad-l3",
      "grad-escrita",
      "Parágrafo acadêmico",
      "Um parágrafo forte tem uma ideia central e desenvolvimento.",
      "Comece pela frase de tópico. Em seguida, explique, exemplifique ou contraste. Feche retomando a ideia. Citação não substitui argumento: depois de citar, diga o que aquela passagem faz no seu raciocínio. Toda fonte usada precisa ser referida.",
      "A evasão não se explica só por nota. Estudos de permanência mostram que vínculo com o curso também pesa. Por isso, políticas de acolhimento entram no debate acadêmico.",
      ["Uma ideia central por parágrafo", "Citação precisa de comentário", "Fonte usada deve ser referida"]
    ),
    lesson(
      "grad-l4",
      "grad-tempo",
      "Tempo de estudo com prioridade",
      "A graduação pune quem trata todas as tarefas como iguais.",
      "Liste entregas, provas e leituras. Classifique por prazo e impacto. Reserve blocos de 50 minutos com um objetivo único: ler o capítulo 3, resolver a lista 2, revisar o fichamento. Proteja esses blocos de troca constante de tarefa.",
      "Segunda: 50 min para leitura dirigida. Terça: 50 min para exercícios. Quarta: 30 min para recuperar o que falhou.",
      ["Priorize por prazo e impacto", "Um bloco, um objetivo", "Revisão entra no calendário"]
    ),
    lesson(
      "grad-l5",
      "grad-pesquisa",
      "Começar uma pesquisa com pergunta",
      "Pesquisa universitária começa com uma pergunta delimitada, não com um tema amplo demais.",
      "Troque 'educação no Brasil' por 'como estudantes do primeiro semestre descrevem a dificuldade de leitura acadêmica?'. Depois busque fontes confiáveis, registre referência completa e separe citação, paráfrase e opinião própria.",
      "Pergunta delimitada: quais estratégias de recuperação ativa estudantes iniciantes relatam usar antes das provas?",
      ["Delimite a pergunta", "Prefira fontes verificáveis", "Separe voz do autor e voz própria"]
    ),
  ],
  exercises: [
    choice("grad-e1", "grad-l1", "grad-metodo", "A estratégia com maior chance de retenção é:", ["reler em silêncio várias vezes", "fechar o material e explicar a ideia", "grifar o capítulo inteiro", "estudar só na véspera"], "b", "Recuperação ativa revela o que realmente ficou.", "Confunde familiaridade com aprendizagem."),
    choice("grad-e2", "grad-l1", "grad-metodo", "Depois de tentar recuperar o conteúdo, o próximo passo é:", ["abandonar o tema", "conferir lacunas e revisar esses pontos", "começar outro curso", "apagar as anotações"], "b", "A revisão deve mirar o que falhou.", "Não usa o erro como guia de revisão."),
    choice("grad-e3", "grad-l2", "grad-leitura", "Antes de ler um artigo, convém:", ["definir o que se busca no texto", "ler só a última página", "ignorar o resumo", "decorar o nome da revista"], "a", "A pergunta de leitura orienta a atenção.", "Lê sem objetivo."),
    choice("grad-e4", "grad-l2", "grad-leitura", "Um fichamento útil registra:", ["apenas frases copiadas", "tese, conceitos e dúvidas", "somente a capa", "o número de páginas"], "b", "O registro precisa servir à compreensão.", "Copia sem interpretar."),
    choice("grad-e5", "grad-l3", "grad-escrita", "A frase de tópico de um parágrafo apresenta:", ["a bibliografia completa", "a ideia central", "o nome do professor", "uma citação obrigatória"], "b", "O parágrafo se organiza em torno de uma ideia.", "Parágrafo sem ideia central."),
    choice("grad-e6", "grad-l3", "grad-escrita", "Depois de citar um autor, o estudante deve:", ["encerrar o texto", "explicar o papel da citação no argumento", "apagar a referência", "trocar de tema"], "b", "Citação sem comentário não constrói argumento.", "Usa citação como substituto de raciocínio."),
    choice("grad-e7", "grad-l4", "grad-tempo", "Um bloco de estudo eficaz tem:", ["várias tarefas ao mesmo tempo", "um objetivo único", "nenhum prazo", "apenas redes sociais"], "b", "Foco único reduz troca de contexto.", "Estuda sem objetivo de bloco."),
    textExercise("grad-e8", "grad-l4", "grad-tempo", "Complete: um bloco comum de estudo focado dura cerca de ___ minutos.", "50", ["50", "50 minutos", "cinquenta"], "Blocos de cerca de 50 minutos são uma referência prática.", "Não transforma tempo em bloco com objetivo."),
    choice("grad-e9", "grad-l5", "grad-pesquisa", "Uma boa pergunta de pesquisa é:", ["ampla e vaga", "delimitada e investigável", "impossível de responder", "apenas um título bonito"], "b", "A pergunta precisa caber em um percurso real.", "Tema amplo demais para investigar."),
    choice("grad-e10", "grad-l5", "grad-pesquisa", "Paráfrase exige:", ["copiar sem aspas e sem referência", "reescrever com as próprias palavras e indicar a fonte", "inventar a fonte", "omitir o autor"], "b", "Paráfrase muda a forma e preserva a autoria da ideia.", "Não distingue paráfrase de cópia."),
  ],
  diagnostic: [
    diagnostic("grad-d1", "grad-metodo", "Reler muitas vezes, sozinho, costuma:", ["garantir retenção profunda", "gerar familiaridade sem garantir recuperação", "substituir a prática", "eliminar a revisão"], "b", "Familiaridade não é o mesmo que recuperar."),
    diagnostic("grad-d2", "grad-leitura", "Ler com uma pergunta ajuda a:", ["dispersar a atenção", "selecionar o que importa no texto", "evitar anotações", "pular o resumo sempre"], "b", "A pergunta orienta a leitura."),
    diagnostic("grad-d3", "grad-escrita", "Em texto acadêmico, citação sem referência é:", ["estilo livre", "problema de autoria", "obrigatória", "resumo"], "b", "Fonte usada precisa ser referida."),
    diagnostic("grad-d4", "grad-tempo", "Priorizar tarefas exige olhar:", ["apenas a cor do caderno", "prazo e impacto", "somente o gosto pessoal", "o número de páginas"], "b", "Prazo e impacto orientam a prioridade."),
    diagnostic("grad-d5", "grad-pesquisa", "O ponto de partida de uma pesquisa é:", ["uma pergunta delimitada", "um tema infinito", "uma conclusão pronta", "uma opinião sem fonte"], "a", "Pesquisa começa com pergunta investigável."),
    diagnostic("grad-d6", "grad-escrita", "Um parágrafo acadêmico deve ter:", ["várias teses misturadas", "uma ideia central desenvolvida", "somente citações", "nenhuma conclusão"], "b", "Unidade de ideia organiza o parágrafo."),
  ],
};
