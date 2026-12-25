import type { Track } from "../types.js";
import { choice, diagnostic, lesson, textExercise } from "./helpers.js";

export const enem: Track = {
  id: "enem",
  title: "ENEM",
  description: "Preparação com leitura de comando, competências cobradas e revisão das lacunas.",
  audience: "Estudantes que precisam de método, prática e acompanhamento até a prova.",
  competencies: [
    { id: "enem-comando", title: "Leitura de comando", summary: "Entender o que a questão realmente pede." },
    { id: "enem-mat", title: "Matemática do ENEM", summary: "Proporção, porcentagem e interpretação." },
    { id: "enem-natureza", title: "Ciências da Natureza", summary: "Fenômenos, evidência e linguagem científica." },
    { id: "enem-humanas", title: "Ciências Humanas", summary: "Contexto, causa e leitura de fonte." },
    { id: "enem-redacao", title: "Redação", summary: "Tese, argumentação e proposta de intervenção." },
  ],
  lessons: [
    lesson(
      "enem-l1",
      "enem-comando",
      "Ler o comando antes das alternativas",
      "Muita questão do ENEM se perde na pressa, não na falta de conteúdo.",
      "Leia o comando e sublinhe o verbo: identificar, comparar, calcular, inferir. Depois volte ao texto, tabela ou gráfico. As alternativas erradas costumam ser verdadeiras em outro contexto, mas não respondem ao que foi pedido.",
      "Se o comando pede a causa do fenômeno, uma alternativa que só descreve o efeito está fora do pedido.",
      ["Sublinhe o verbo do comando", "Responda ao pedido, não ao tema geral", "Desconfie de alternativas verdadeiras porém irrelevantes"]
    ),
    lesson(
      "enem-l2",
      "enem-mat",
      "Porcentagem e proporção em contexto",
      "No ENEM, a conta quase sempre vem embrulhada em uma situação.",
      "Traduza o texto para uma relação. Se 30% de 200 pessoas aderiram a um programa, a adesão foi 60. Em proporção, mantenha as unidades alinhadas. Antes de marcar, estime: o resultado precisa ser menor que o todo se a porcentagem for menor que 100%.",
      "Um produto de R$ 80 com 25% de desconto passa a custar R$ 60.",
      ["Traduza o enunciado", "Estime antes de calcular", "Confira se o resultado faz sentido no contexto"]
    ),
    lesson(
      "enem-l3",
      "enem-natureza",
      "Ler ciência como evidência",
      "Questões de Natureza pedem relação entre fenômeno, dado e conclusão.",
      "Separe observação de interpretação. Um gráfico mostra dados; a alternativa correta explica esses dados com o conceito adequado. Cuidado com generalizações: um resultado em uma condição específica não vale automaticamente para todas as situações.",
      "Se a planta cresceu mais com luz, o dado sustenta a influência da luz naquele experimento, não uma lei absoluta sem contexto.",
      ["Separe dado e conclusão", "Use o conceito para explicar o fenômeno", "Evite generalizar além da evidência"]
    ),
    lesson(
      "enem-l4",
      "enem-humanas",
      "Causa, contexto e fonte",
      "Em Humanas, o texto e a fonte importam tanto quanto o fato.",
      "Pergunte: quem fala, em que época, com qual interesse? Um documento é uma fonte situada. Causas históricas raramente são únicas. A alternativa mais sólida costuma articular contexto, processo e consequência.",
      "Uma carta de 1888 precisa ser lida no contexto da abolição, não com valores e instituições de hoje sem mediação.",
      ["Situe a fonte no tempo", "Desconfie de causa única", "Relacione contexto e consequência"]
    ),
    lesson(
      "enem-l5",
      "enem-redacao",
      "Tese, argumento e intervenção",
      "A redação do ENEM é um texto dissertativo-argumentativo com proposta de intervenção.",
      "A introdução apresenta o tema e a tese. Os parágrafos de desenvolvimento sustentam a tese com repertório e explicação. A conclusão propõe intervenção com agente, ação, meio, finalidade e detalhamento, respeitando os direitos humanos.",
      "Tese: a desinformação escolar enfraquece o debate público. Intervenção: a escola, por meio de oficinas de checagem, pode formar leitores críticos.",
      ["Tese clara na introdução", "Argumento explica, não só cita", "Intervenção completa e respeitosa"]
    ),
  ],
  exercises: [
    choice("enem-e1", "enem-l1", "enem-comando", "Se o comando pede a causa, a alternativa correta deve:", ["descrever qualquer detalhe do texto", "apresentar o motivo do fenômeno", "repetir o título", "trazer um dado irrelevante"], "b", "A resposta precisa atender ao verbo do comando.", "Responde ao tema, não ao comando."),
    choice("enem-e2", "enem-l1", "enem-comando", "Uma alternativa pode estar factualmente correta e ainda assim errada porque:", ["é curta demais", "não responde ao que foi pedido", "usa ponto final", "aparece por último"], "b", "No ENEM, pertinência ao comando é decisiva.", "Não confronta a alternativa com o comando."),
    choice("enem-e3", "enem-l2", "enem-mat", "25% de 80 é:", ["15", "20", "25", "40"], "b", "0,25 × 80 = 20.", "Erra a conversão de porcentagem."),
    textExercise("enem-e4", "enem-l2", "enem-mat", "Um produto de 100 reais com 10% de desconto custa quanto?", "90", ["90", "r$90", "r$ 90"], "10% de 100 é 10; 100 - 10 = 90.", "Calcula o desconto e esquece de subtrair do preço."),
    choice("enem-e5", "enem-l3", "enem-natureza", "Em uma questão com gráfico, o primeiro passo é:", ["marcar a alternativa mais longa", "ler eixos, unidades e o que o gráfico mostra", "ignorar a legenda", "escolher a média"], "b", "O gráfico é a evidência da questão.", "Interpreta o gráfico sem ler eixos."),
    choice("enem-e6", "enem-l3", "enem-natureza", "Uma conclusão científica deve:", ["ir além de qualquer dado", "ser sustentada pela evidência apresentada", "ignorar o experimento", "depender só da opinião"], "b", "A evidência limita o alcance da conclusão.", "Generaliza além da evidência."),
    choice("enem-e7", "enem-l4", "enem-humanas", "Ao ler uma fonte histórica, é essencial perguntar:", ["qual a fonte mais bonita", "quem produziu, quando e em qual contexto", "quantas palavras tem", "se o texto rima"], "b", "Toda fonte é situada.", "Lê a fonte fora do contexto."),
    choice("enem-e8", "enem-l4", "enem-humanas", "Processos históricos costumam ter:", ["uma única causa isolada", "múltiplas causas e consequências", "nenhum contexto", "apenas datas"], "b", "Humanas pede articulação, não causa única.", "Reduz o processo a uma causa só."),
    choice("enem-e9", "enem-l5", "enem-redacao", "A tese da redação deve aparecer com clareza:", ["somente na conclusão", "na introdução", "apenas no título", "fora do texto"], "b", "A introdução apresenta tema e posicionamento.", "Não posiciona a tese na introdução."),
    choice("enem-e10", "enem-l5", "enem-redacao", "Uma proposta de intervenção completa indica:", ["apenas um desejo genérico", "agente, ação, meio e finalidade", "somente uma citação", "um resumo do tema"], "b", "A intervenção precisa ser concreta e articulada.", "Propõe intervenção vaga."),
  ],
  diagnostic: [
    diagnostic("enem-d1", "enem-comando", "O comando da questão serve para:", ["enfeitar o texto", "dizer exatamente o que deve ser respondido", "substituir o conteúdo", "indicar a alternativa"], "b", "O comando define a tarefa."),
    diagnostic("enem-d2", "enem-mat", "10% de 50 é:", ["5", "10", "15", "40"], "a", "0,10 × 50 = 5."),
    diagnostic("enem-d3", "enem-natureza", "Evidência científica é:", ["uma opinião isolada", "um dado que sustenta ou tensiona uma conclusão", "um título", "uma metáfora"], "b", "Evidência apoia a conclusão."),
    diagnostic("enem-d4", "enem-humanas", "Contexto histórico ajuda a:", ["apagar a fonte", "situar o sentido de um documento ou fato", "decorar sem compreender", "evitar leitura"], "b", "Contexto dá sentido à fonte."),
    diagnostic("enem-d5", "enem-redacao", "A redação do ENEM pede texto:", ["narrativo sem tese", "dissertativo-argumentativo", "apenas poético", "somente descritivo"], "b", "O gênero é dissertativo-argumentativo."),
    diagnostic("enem-d6", "enem-mat", "Se 20 pessoas são 50% de um grupo, o grupo tem:", ["10", "20", "40", "50"], "c", "Se metade é 20, o todo é 40."),
  ],
};
