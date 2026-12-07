import { site } from "./site";

/**
 * Dentistas parceiros: atendem na Clínica Argento em datas específicas (não são fixos).
 * Para incluir um novo parceiro, adicione um item à lista. A foto vai em
 * public/imagens/doutores_parceiros/ (retrato, rosto centralizado; o card recorta em 4:5);
 * enquanto não existir, o card mostra um espaço reservado com o nome do arquivo esperado.
 *
 * Publicidade odontológica (CFO): cada profissional aparece com nome e número de inscrição
 * no CRO, e só cita especialidade registrada no CRO. Por isso a linha "especialidade"
 * descreve a área de atuação, sem chamar ninguém de especialista.
 */
export type Parceiro = {
  nome: string;
  cro: string;
  especialidade: string;
  /** O que atende na clínica (frase curta). */
  atendimentos: string;
  foto: string;
  alt: string;
};

export const parceiros: Parceiro[] = [
  {
    nome: "Dra. Raphaella Marques",
    cro: "CROSP 144.826",
    especialidade: "Clínica geral · Aparelhos ortodônticos",
    atendimentos:
      "Formada há 5 anos e finalizando a especialização em Ortodontia. Além da clínica geral, atende com aparelhos convencionais, autoligados, alinhadores e ortopedia para crianças.",
    foto: "/imagens/doutores_parceiros/dra-raphaella-marques.jpeg",
    alt: "Retrato da Dra. Raphaella Marques sorrindo, de jaleco rosa, em fundo claro",
  },
  {
    nome: "Dra. Natália Sato",
    cro: "CROSP 161.826",
    especialidade: "Clínica geral · Harmonização orofacial",
    atendimentos:
      "Clínica geral e pós-graduada em Harmonização Orofacial. Preza pelo acolhimento e pelo planejamento individual de cada paciente. Para ela, a harmonização serve para realçar a sua beleza, não para transformar você em outra pessoa.",
    foto: "/imagens/doutores_parceiros/dra-natalia-sato.jpeg",
    alt: "Retrato da Dra. Natália Sato sorrindo",
  },
];

/** Link do WhatsApp da clínica já com a pergunta sobre a agenda do parceiro. */
export function whatsappDisponibilidade(nome: string) {
  const mensagem = `Olá! Vim pelo site da Clínica Argento e gostaria de consultar a disponibilidade de ${nome}.`;
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(mensagem)}`;
}
