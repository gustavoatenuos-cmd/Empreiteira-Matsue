import { company } from "@/config/company";
import type { FaqItem } from "@/types";

function citiesAnswer(): string[] {
  if (company.serviceAreas.length > 0) {
    return [
      `Atendemos ${company.serviceAreas.join(", ")}.`,
      "Se a sua cidade não estiver na lista, consulte pelo WhatsApp.",
    ];
  }
  return ["Consulte pelo WhatsApp informando a cidade da piscina. Respondemos se o atendimento está disponível na sua região."];
}

function priceAnswer(): string[] {
  const base = [
    "O valor depende das características da piscina e da região do atendimento. Fale com um especialista pelo WhatsApp para receber as condições do seu caso.",
    "Vale lembrar: você só paga pelo serviço de detecção se o vazamento for encontrado.",
  ];
  return company.commercialConditions ? [...base, company.commercialConditions] : base;
}

export function getFaq(): FaqItem[] {
  return [
    {
      id: "como-saber",
      question: "Como saber se minha piscina está vazando?",
      answer: [
        "Os sinais mais comuns são o nível da água baixando com frequência, a necessidade de completar a piscina várias vezes, o aumento da conta de água sem explicação e áreas úmidas ou manchas perto da piscina.",
        "Um teste simples é o do balde: coloque um balde com água sobre o degrau da piscina, marque o nível dentro do balde e o nível da piscina do lado de fora, e compare após 24 horas com a bomba nas condições de uso habituais. Se a piscina baixar bem mais que o balde, há indício de perda além da evaporação.",
      ],
    },
    {
      id: "evaporacao",
      question: "Como diferenciar vazamento de evaporação?",
      answer: [
        "A evaporação varia com sol, vento, temperatura e umidade do ar, e afeta a piscina e um recipiente ao lado de forma parecida. O teste do balde ajuda justamente nessa comparação.",
        "Quando a piscina perde água muito mais rápido que o balde, ou o nível para de baixar em um ponto específico, vale procurar um especialista. Nossa calculadora mostra quanto essa diferença representa em litros.",
      ],
    },
    {
      id: "nao-encontrado",
      question: "O que acontece se o vazamento não for encontrado?",
      answer: [
        "Se não localizarmos o vazamento, você não paga pelo serviço de detecção. Esse é o compromisso da Matsue com seus clientes.",
      ],
    },
    {
      id: "custo",
      question: "Quanto custa o serviço de caça-vazamentos?",
      answer: priceAnswer(),
    },
    {
      id: "esvaziar",
      question: "Preciso esvaziar a piscina?",
      answer: [
        "Não esvazie a piscina por conta própria antes de conversar com o especialista. As orientações sobre o nível da água para a inspeção são passadas no atendimento, de acordo com o seu caso.",
      ],
    },
    {
      id: "quebrar-piso",
      question: "É necessário quebrar o piso?",
      answer: [
        "O serviço da Matsue é a identificação e a localização do vazamento. Se houver necessidade de qualquer intervenção, ela depende do caso e é explicada pelo especialista antes de qualquer decisão.",
      ],
    },
    {
      id: "duracao",
      question: "Quanto tempo demora a inspeção?",
      answer: [
        "Depende do tamanho da piscina, do tipo de estrutura e do ponto onde está a perda de água. O especialista informa uma estimativa no atendimento.",
      ],
    },
    {
      id: "tipos",
      question: "Quais tipos de piscina são atendidos?",
      answer: [
        "Ao entrar em contato, informe se a sua piscina é de fibra, vinil, alvenaria ou outro tipo. Assim o especialista confirma o atendimento e explica como funciona a inspeção no seu caso.",
      ],
    },
    {
      id: "reparo",
      question: "Vocês também realizam o reparo?",
      answer: [
        "O foco da Matsue é identificar e localizar o vazamento. Para saber sobre o reparo depois da localização, consulte o especialista pelo WhatsApp.",
      ],
    },
    {
      id: "cidades",
      question: "Quais cidades são atendidas?",
      answer: citiesAnswer(),
    },
  ];
}
