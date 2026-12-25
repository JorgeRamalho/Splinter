import type { Track } from "../types.js";
import { choice, diagnostic, lesson, textExercise } from "./helpers.js";

export const programacao: Track = {
  id: "programacao",
  title: "Programação",
  description: "Lógica, estruturas básicas e construção de pequenos programas com acompanhamento.",
  audience: "Quem está começando a programar ou precisa firmar a base.",
  competencies: [
    { id: "prog-logica", title: "Lógica e algoritmos", summary: "Sequência, decisão e decomposição de problemas." },
    { id: "prog-dados", title: "Variáveis e tipos", summary: "Guardar valores e escolher o tipo adequado." },
    { id: "prog-decisao", title: "Condicionais", summary: "Tomar caminhos diferentes conforme uma condição." },
    { id: "prog-repeticao", title: "Repetição", summary: "Laços para tarefas que se repetem." },
    { id: "prog-funcoes", title: "Funções", summary: "Organizar o código em blocos reutilizáveis." },
  ],
  lessons: [
    lesson(
      "prog-l1",
      "prog-logica",
      "Pensar em passos",
      "Programar começa antes do código: é organizar uma solução em passos verificáveis.",
      "Um algoritmo é uma sequência finita de instruções para resolver um problema. Antes de escrever código, descreva a entrada, o processamento e a saída. Se a tarefa é calcular a média de duas notas, a entrada são as notas, o processamento é somar e dividir por 2, e a saída é a média.",
      "Problema: saber se um número é par. Entrada: o número. Processamento: verificar se o resto da divisão por 2 é zero. Saída: par ou ímpar.",
      ["Todo algoritmo tem entrada, processo e saída", "Passos precisam ser claros e finitos", "Teste o raciocínio com um exemplo"]
    ),
    lesson(
      "prog-l2",
      "prog-dados",
      "Variáveis como memória do programa",
      "Uma variável é um nome que aponta para um valor guardado.",
      "Use nomes que revelem o propósito: idade, total, aprovado. Tipos comuns: número, texto e booleano. Atribuir é diferente de comparar. Em muitas linguagens, idade = 17 guarda o valor; idade == 17 pergunta se o valor é 17.",
      "nome = \"Lia\"; pontos = 10; pontos = pontos + 5; agora pontos vale 15.",
      ["Nomeie pelo significado", "Atribuição guarda valor", "Comparação pergunta sobre o valor"]
    ),
    lesson(
      "prog-l3",
      "prog-decisao",
      "Se isso, então aquilo",
      "Condicionais permitem que o programa escolha um caminho.",
      "A estrutura se (condição) então ... senão ... avalia uma expressão verdadeira ou falsa. A condição precisa ser precisa. 'Se a nota for maior ou igual a 7' é diferente de 'se a nota for maior que 7'. Sempre cubra o caso contrário quando ele importar.",
      "se nota >= 7: mostrar \"aprovado\"; senão: mostrar \"revisar conteúdo\".",
      ["A condição resulta em verdadeiro ou falso", "Cuidado com > e >=", "O senão cobre o caminho restante"]
    ),
    lesson(
      "prog-l4",
      "prog-repeticao",
      "Repetir sem reescrever",
      "Laços existem para repetir uma ação enquanto fizer sentido.",
      "Use repetição quando a mesma lógica se aplica a vários itens ou enquanto uma condição continuar verdadeira. Todo laço precisa de um caminho de parada. Um contador que começa em 1 e vai até 5 executa o bloco cinco vezes.",
      "para i de 1 até 5: mostrar i. A saída é 1 2 3 4 5.",
      ["Laço evita repetição manual", "Defina quando parar", "Acompanhe o valor do contador"]
    ),
    lesson(
      "prog-l5",
      "prog-funcoes",
      "Funções: um nome para uma tarefa",
      "Função é um bloco com nome, entrada e, quase sempre, uma saída.",
      "Em vez de repetir o mesmo cálculo em vários lugares, crie uma função. Ela recebe parâmetros, executa uma tarefa e devolve um resultado. Isso deixa o programa menor, testável e mais fácil de corrigir.",
      "função media(a, b) { retornar (a + b) / 2 }. media(6, 8) devolve 7.",
      ["Função encapsula uma tarefa", "Parâmetros são a entrada", "Retorno é a saída"]
    ),
  ],
  exercises: [
    choice("prog-e1", "prog-l1", "prog-logica", "Em um algoritmo para calcular média, a saída é:", ["as notas digitadas", "a média calculada", "o teclado", "o nome do aluno"], "b", "A saída é o resultado produzido pelo processamento.", "Confunde entrada com saída."),
    choice("prog-e2", "prog-l1", "prog-logica", "Um bom primeiro passo ao resolver um problema é:", ["escrever código imediatamente", "entender entrada, processo e saída", "escolher a cor da tela", "apagar o enunciado"], "b", "Compreender o problema evita código sem direção.", "Pula a decomposição do problema."),
    choice("prog-e3", "prog-l2", "prog-dados", "Depois de x = 4 e x = x + 3, x vale:", ["3", "4", "7", "12"], "c", "x recebe 4 e depois 4 + 3 = 7.", "Não acompanha a atualização do valor."),
    textExercise("prog-e4", "prog-l2", "prog-dados", "Qual tipo representa verdadeiro ou falso? Responda com uma palavra.", "booleano", ["booleano", "boolean", "bool"], "Valores verdadeiro/falso são booleanos.", "Não distingue tipos de dados."),
    choice("prog-e5", "prog-l3", "prog-decisao", "Se nota = 7 e a regra é nota >= 7, o resultado é:", ["reprovado", "aprovado", "erro", "nota inválida"], "b", "7 é maior ou igual a 7, então a condição é verdadeira.", "Confunde > com >=."),
    choice("prog-e6", "prog-l3", "prog-decisao", "O bloco senão é executado quando:", ["a condição é verdadeira", "a condição é falsa", "o programa termina", "a variável é texto"], "b", "Senão cobre o caminho em que a condição falha.", "Não entende o fluxo da condicional."),
    choice("prog-e7", "prog-l4", "prog-repeticao", "Um laço de 1 até 3 executa o bloco:", ["1 vez", "2 vezes", "3 vezes", "4 vezes"], "c", "Os valores 1, 2 e 3 geram três execuções.", "Erra a contagem das iterações."),
    choice("prog-e8", "prog-l4", "prog-repeticao", "Um laço sem condição de parada pode:", ["acelerar o programa", "nunca terminar", "criar uma função", "apagar variáveis"], "b", "Sem parada, a repetição pode se tornar infinita.", "Não percebe a necessidade de encerrar o laço."),
    choice("prog-e9", "prog-l5", "prog-funcoes", "O retorno de uma função é:", ["o nome do arquivo", "o valor devolvido pela função", "o comentário", "o tipo do teclado"], "b", "Retorno é a saída produzida pela função.", "Confunde parâmetro com retorno."),
    textExercise("prog-e10", "prog-l5", "prog-funcoes", "Se media(6, 8) retorna (6+8)/2, qual é o resultado?", "7", ["7", "7.0", "7,0"], "A média de 6 e 8 é 7.", "Não acompanha parâmetros e retorno."),
  ],
  diagnostic: [
    diagnostic("prog-d1", "prog-logica", "Algoritmo é:", ["um tipo de computador", "uma sequência de passos para resolver um problema", "uma linguagem de marcação", "um erro de sintaxe"], "b", "Algoritmo organiza a solução em passos."),
    diagnostic("prog-d2", "prog-dados", "Uma variável serve para:", ["desligar o programa", "guardar um valor", "desenhar a tela", "apagar o código"], "b", "Variável nomeia um valor armazenado."),
    diagnostic("prog-d3", "prog-decisao", "A estrutura se/senão serve para:", ["repetir para sempre", "escolher um caminho conforme uma condição", "criar um banco de dados", "compilar o código"], "b", "Condicional decide o fluxo."),
    diagnostic("prog-d4", "prog-repeticao", "Usamos laço quando:", ["a tarefa acontece uma única vez", "a mesma lógica precisa se repetir", "não há entrada", "o programa já terminou"], "b", "Repetição evita reescrever o mesmo bloco."),
    diagnostic("prog-d5", "prog-funcoes", "Uma função é útil porque:", ["esconde o monitor", "reúne uma tarefa reutilizável", "substitui o algoritmo", "impede testes"], "b", "Função organiza e reutiliza uma tarefa."),
    diagnostic("prog-d6", "prog-dados", "O valor verdadeiro ou falso é do tipo:", ["texto", "booleano", "lista", "imagem"], "b", "Booleanos representam verdadeiro ou falso."),
  ],
};
