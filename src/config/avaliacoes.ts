/**
 * Avaliações públicas da Clínica Argento no Google.
 *
 * Os textos estão reproduzidos EXATAMENTE como os pacientes escreveram, inclusive
 * pequenos erros de digitação. "…" marca trechos cortados. Não edite o conteúdo e
 * não acrescente avaliações que não estejam publicadas no Google.
 * Exiba apenas primeiro nome + inicial do sobrenome, sem fotos.
 */

export const googleResumo = {
  nota: "4,9",
  total: 73, // atualizar manualmente de tempos em tempos
  placeId: "[PLACEHOLDER] PLACE_ID", // pegar em https://developers.google.com/maps/documentation/places/web-service/place-id
};

export type Avaliacao = {
  nome: string;
  texto: string;
  estrelas: number;
};

export const avaliacoes: Avaliacao[] = [
  {
    nome: "Renata B.",
    estrelas: 5,
    texto:
      "Quero deixar registrado meu elogio à clínica e ao Dr. João Carlos. … é humano, educado e faz com que a gente se sinta confortável — mesmo para quem já teve traumas com outros dentistas, como eu. … O consultório é moderno, com equipamentos que passam ainda mais segurança e ajudam a desfazer aquele medo que quase todo mundo tem! E, acima de tudo, além da competência, ele é simpático, gentil e muito atencioso.",
  },
  {
    nome: "Ygor J.",
    estrelas: 5,
    texto:
      "Excelente atendimento! O consultório é moderno, bem organizado e super aconchegante, proporcionando uma experiência muito confortável. Desde a recepção até o final do atendimento, fui tratado com muito profissionalismo e atenção. O Dr. João é um profissional incrível, muito cuidadoso e explica tudo de forma clara, o que traz bastante confiança. …",
  },
  {
    nome: "Karoll R.",
    estrelas: 5,
    texto:
      "Assim que entrei no consultório, fui recebida de forma acolhedora. O ambiente é confortável e tranquilizador, com uma decoração linda, moderna, que faz você se sentir em casa. … Cada procedimento é explicado com clareza, garantindo que você esteja totalmente informado e confortável a cada passo do procedimento.",
  },
  {
    nome: "Jéssica F.",
    estrelas: 5,
    texto:
      "Desde o primeiro atendimento por WhatsApp o Dr foi muito atencioso, sanou todas as dúvidas e me passou toda a segurança para o procedimento. …",
  },
  {
    nome: "Wilmer M.",
    estrelas: 5,
    texto:
      "Oque falar do doutor, sem comentários excelente profissional, e virou um amigo. Seu consultório top, em todos aspectos, Produtos de primeira, sua equipe muito profissional, obrigado doutor sucesso",
  },
  {
    nome: "Dayane C.",
    estrelas: 5,
    texto:
      "A recepção do atendimento cordial e bem eficiente... Limpeza, conforto, climatização, decoração moderna … Pontualidade, Cumprimento dos horários agendados... Dr. João Carlos demonstra empatia, atenção e muito profissionalismo …",
  },
  {
    nome: "Julia K.",
    estrelas: 5,
    texto: "Não conhecia a clínica mas decidi passar com o dr, e que grata surpresa! …",
  },
  {
    nome: "Maria Gabriela F.",
    estrelas: 5,
    texto:
      "Lugar maravilhoso, fui bem recebida, o dr é super atencioso, com toda certeza vou fazer todo o meu tratamento",
  },
  {
    nome: "Rillary R.",
    estrelas: 5,
    texto:
      "excelente atendimento! os profissionais da Clínica Argento são extremamente competentes, atenciosos e dedicados. recomendo a todos!",
  },
  {
    nome: "Caua A.",
    estrelas: 5,
    texto: "Trabalho excelente, super atencioso no atendimento. Já tenho meu dentista fixo!",
  },
];

/** CID da ficha da clínica no Google Maps. */
export const googleCid = "11791479172460976990";

const placeIdValido = !googleResumo.placeId.includes("PLACEHOLDER");
const fichaGoogle = `https://www.google.com/maps?cid=${googleCid}`;

export const googleLinks = {
  ver: fichaGoogle,
  // Enquanto o placeId não for informado, abre a ficha pelo cid.
  avaliar: placeIdValido
    ? `https://search.google.com/local/writereview?placeid=${googleResumo.placeId}`
    : fichaGoogle,
};
