import type { Track } from "../types.js";
import { choice, diagnostic, lesson, textExercise } from "./helpers.js";

export const matematica: Track = {
  id: "matematica",
  title: "Matemática",
  description: "Reconstrução da base matemática com raciocínio, prática e revisão dirigida.",
  audience: "Quem precisa fortalecer matemática para escola, ENEM, concurso ou uso cotidiano.",
  competencies: [
    { id: "mat-numeros", title: "Números e operações", summary: "Frações, porcentagem e ordem das operações." },
    { id: "mat-algebra", title: "Álgebra", summary: "Expressões, equações e isolamento de incógnitas." },
    { id: "mat-funcoes", title: "Funções", summary: "Relação entre grandezas, função afim e leitura de gráficos." },
    { id: "mat-geometria", title: "Geometria", summary: "Áreas, perímetros e relações no plano." },
    { id: "mat-dados", title: "Leitura de dados", summary: "Médias, tabelas e interpretação de gráficos." },
  ],
  lessons: [
    lesson(
      "mat-l1",
      "mat-numeros",
      "Frações e porcentagem com sentido",
      "Vamos tratar fração e porcentagem como a mesma ideia: uma parte de um todo.",
      "Uma fração compara uma parte com o total. 3/4 significa três partes de um todo dividido em quatro. Porcentagem é uma fração de denominador 100: 25% = 25/100 = 1/4. Para calcular 20% de 80, transforme 20% em 0,20 e multiplique: 0,20 × 80 = 16. Em problemas, pergunte sempre: qual é o todo e qual é a parte?",
      "Uma turma tem 40 estudantes e 25% faltaram. 25% de 40 = 10. Portanto, 10 faltaram e 30 vieram.",
      ["Fração é parte sobre o todo", "Porcentagem é fração de 100", "Identifique o todo antes de calcular"]
    ),
    lesson(
      "mat-l2",
      "mat-algebra",
      "Equações do primeiro grau",
      "Resolver uma equação é descobrir o valor que torna a igualdade verdadeira.",
      "Em 2x + 6 = 14, o objetivo é isolar x. Subtraia 6 dos dois lados: 2x = 8. Depois divida por 2: x = 4. O que você faz de um lado precisa fazer do outro, para preservar a igualdade. Sempre confira substituindo o valor encontrado.",
      "3x - 5 = 10 → 3x = 15 → x = 5. Conferência: 3×5 - 5 = 10.",
      ["Preserve a igualdade", "Desfaça operações na ordem inversa", "Confira o resultado"]
    ),
    lesson(
      "mat-l3",
      "mat-funcoes",
      "Função afim e leitura de gráfico",
      "Uma função afim descreve uma relação em que a variação é constante.",
      "A forma f(x) = ax + b mostra dois papéis: a é a taxa de variação e b é o valor inicial, quando x = 0. Se um plano custa 20 reais mais 5 reais por hora, o preço é P(h) = 5h + 20. No gráfico, b é o ponto em que a reta corta o eixo vertical e a indica a inclinação.",
      "P(h) = 5h + 20. Em 3 horas, P(3) = 15 + 20 = 35 reais.",
      ["a é a taxa de variação", "b é o valor inicial", "O gráfico de uma função afim é uma reta"]
    ),
    lesson(
      "mat-l4",
      "mat-geometria",
      "Área e perímetro",
      "Perímetro mede o contorno. Área mede a superfície.",
      "O perímetro de um retângulo é 2 × (base + altura). A área é base × altura. Em um quadrado de lado 6, o perímetro é 24 e a área é 36. Em problemas, leia se a pergunta pede cerca, moldura ou piso: cerca pede perímetro, piso pede área.",
      "Um terreno 8 m por 5 m tem perímetro 26 m e área 40 m².",
      ["Perímetro é contorno", "Área é superfície", "A unidade da área é quadrada"]
    ),
    lesson(
      "mat-l5",
      "mat-dados",
      "Média e leitura de tabelas",
      "A média resume um conjunto, mas só faz sentido junto com o contexto.",
      "A média aritmética é a soma dos valores dividida pela quantidade. As notas 6, 8 e 10 têm média 8. Em uma tabela, leia título, unidades e o que cada coluna representa antes de calcular. Um gráfico pode distorcer a leitura se o eixo não começar em zero.",
      "Vendas: 10, 14 e 18. Soma 42, média 14.",
      ["Média = soma / quantidade", "Leia unidades e títulos", "Não interprete o gráfico sem olhar os eixos"]
    ),
  ],
  exercises: [
    choice("mat-e1", "mat-l1", "mat-numeros", "Quanto é 15% de 200?", ["15", "20", "30", "45"], "c", "15% = 0,15. 0,15 × 200 = 30.", "Confunde porcentagem com o próprio número 15."),
    textExercise("mat-e2", "mat-l1", "mat-numeros", "Escreva 1/4 em porcentagem.", "25%", ["25", "25%", "0,25"], "1/4 = 0,25 = 25%.", "Não converte fração em porcentagem."),
    choice("mat-e3", "mat-l2", "mat-algebra", "Qual é a solução de 2x + 6 = 14?", ["2", "4", "6", "8"], "b", "2x = 8, então x = 4.", "Não isola a incógnita preservando a igualdade."),
    textExercise("mat-e4", "mat-l2", "mat-algebra", "Resolva: x - 9 = 4", "13", ["13", "x=13", "x = 13"], "Some 9 aos dois lados: x = 13.", "Inverte o sinal ao isolar x."),
    choice("mat-e5", "mat-l3", "mat-funcoes", "Em f(x) = 3x + 2, o valor de f(4) é:", ["5", "12", "14", "9"], "c", "3×4 + 2 = 14.", "Soma os coeficientes em vez de substituir x."),
    choice("mat-e6", "mat-l3", "mat-funcoes", "Em P(h) = 5h + 20, o 20 representa:", ["a taxa por hora", "o valor inicial", "o total de horas", "o desconto"], "b", "Quando h = 0, P = 20. Esse é o valor inicial.", "Confunde coeficiente angular com valor inicial."),
    choice("mat-e7", "mat-l4", "mat-geometria", "A área de um retângulo 7 por 3 é:", ["10", "20", "21", "24"], "c", "Área = 7 × 3 = 21.", "Calcula perímetro quando a pergunta pede área."),
    textExercise("mat-e8", "mat-l4", "mat-geometria", "Qual o perímetro de um quadrado de lado 5?", "20", ["20", "20m"], "Perímetro do quadrado = 4 × lado = 20.", "Usa a fórmula da área para perímetro."),
    choice("mat-e9", "mat-l5", "mat-dados", "A média de 4, 6 e 8 é:", ["6", "8", "18", "4"], "a", "(4+6+8)/3 = 6.", "Soma os valores e esquece de dividir."),
    choice("mat-e10", "mat-l5", "mat-dados", "Antes de interpretar um gráfico, o primeiro cuidado é:", ["escolher a cor", "ler título, eixos e unidades", "calcular a moda", "ignorar a legenda"], "b", "Sem título, eixos e unidades, qualquer leitura fica frágil.", "Interpreta o gráfico sem ler eixos e unidades."),
  ],
  diagnostic: [
    diagnostic("mat-d1", "mat-numeros", "Quanto é 50% de 90?", ["30", "45", "50", "90"], "b", "Metade de 90 é 45."),
    diagnostic("mat-d2", "mat-algebra", "Se x + 7 = 12, então x vale:", ["4", "5", "7", "19"], "b", "x = 12 - 7 = 5."),
    diagnostic("mat-d3", "mat-funcoes", "Se f(x) = x + 3, f(2) vale:", ["3", "5", "6", "2"], "b", "2 + 3 = 5."),
    diagnostic("mat-d4", "mat-geometria", "O perímetro de um retângulo 4 por 6 é:", ["10", "24", "20", "12"], "c", "2 × (4+6) = 20."),
    diagnostic("mat-d5", "mat-dados", "A média de 10 e 20 é:", ["10", "15", "20", "30"], "b", "(10+20)/2 = 15."),
    diagnostic("mat-d6", "mat-funcoes", "Em y = 2x + 1, quando x = 0, y vale:", ["0", "1", "2", "3"], "b", "O valor inicial é 1."),
  ],
};
