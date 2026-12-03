import { site } from "./site";

/**
 * Dentistas parceiros: atendem na Clínica Argento em datas específicas (não são fixos).
 * Preencha nome, CRO, especialidade e o que cada um atende. A foto vai em
 * public/imagens/parceiros/ (4:5, rosto centralizado); enquanto não existir, o card mostra
 * um espaço reservado com o nome do arquivo esperado.
 *
 * Publicidade odontológica (CFO): cada profissional aparece com nome e número de inscrição
 * no CRO, e só cita especialidade registrada no CRO.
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

export const parceiros: Parceiro[] = [1, 2, 3].map((n) => {
  const id = String(n).padStart(2, "0");
  return {
    nome: `[PLACEHOLDER] Dr(a). Nome Sobrenome ${id}`,
    cro: "[PLACEHOLDER] CROSP 00.000",
    especialidade: "[PLACEHOLDER] Especialidade",
    atendimentos: "[PLACEHOLDER] O que atende na clínica, por exemplo: canal, extrações e cirurgias.",
    foto: `/imagens/parceiros/dentista-${id}.jpg`,
    alt: `[PLACEHOLDER] Foto do(a) dentista parceiro(a) ${id}`,
  };
});

/** Link do WhatsApp da clínica já com a pergunta sobre a agenda do parceiro. */
export function whatsappDisponibilidade(nome: string) {
  const mensagem = `Olá! Vim pelo site da Clínica Argento e gostaria de consultar a disponibilidade de ${nome}.`;
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(mensagem)}`;
}
