/**
 * Perguntas frequentes. Alimentam a seção "Perguntas frequentes" e o schema FAQPage (JSON-LD).
 * Respostas com [PLACEHOLDER] aparecem no site, mas ficam de fora do schema até serem preenchidas.
 */
export type Pergunta = { q: string; a: string };

export const perguntas: Pergunta[] = [
  {
    q: "Como funciona a primeira avaliação?",
    a: "O Dr. João Carlos conversa sobre o que você deseja, faz o exame clínico e, quando necessário, solicita exames de imagem. Com essas informações, apresenta as alternativas de tratamento e as etapas de cada uma.",
  },
  {
    q: "As lentes em porcelana exigem desgaste dos dentes?",
    a: "Depende do caso. Em algumas situações o preparo é mínimo; em outras, é preciso um ajuste maior para que a lente fique harmoniosa e bem adaptada. Essa definição só é feita após a avaliação e o estudo do sorriso.",
  },
  {
    q: "Qualquer pessoa pode fazer implante?",
    a: "A indicação depende da saúde geral, de hábitos como o tabagismo e da quantidade de osso na região. Em alguns casos, procedimentos complementares são necessários antes. A avaliação com exames de imagem mostra o que se aplica a você.",
  },
  {
    q: "Quanto tempo leva um tratamento?",
    a: "Varia conforme o tratamento e as condições de cada paciente. No plano apresentado após a avaliação, você recebe as etapas previstas e o intervalo estimado entre elas.",
  },
  {
    q: "A clínica atende convênios?",
    a: "[PLACEHOLDER] Política de convênios e reembolso da clínica.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "[PLACEHOLDER] Formas de pagamento aceitas. As condições são apresentadas junto com o plano de tratamento.",
  },
];

/** Só as perguntas com resposta definitiva (sem [PLACEHOLDER]). */
export const perguntasPublicadas = perguntas.filter((p) => !p.a.includes("PLACEHOLDER"));
