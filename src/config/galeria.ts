/**
 * Fotos da galeria em marquee (seção logo após "O doutor").
 *
 * Para adicionar ou remover uma foto, edite esta lista e rode `npm run imagens`:
 * o script lê `original` em imagens/Ensaio de fotos_/ e gera `arquivo` em
 * public/imagens/galeria/ (máx. 2000 px, JPEG q82). Largura e altura são lidas do
 * arquivo gerado no build, não precisam ser informadas.
 *
 * Mantenha a alternância vertical/horizontal. Não use fotos em que apareça a frase
 * "Você é seu melhor investimento" (Ensaio Corporativo-2, -30, "Ensaio Corporativo.JPEG",
 * Marca Pessoal-6 e -7). Só o Dr. João Carlos pode ser nomeado no texto alternativo.
 */
export type FotoGaleria = {
  /** Nome do arquivo original em imagens/Ensaio de fotos_/ */
  original: string;
  /** Caminho final em /public */
  arquivo: string;
  /** Texto alternativo em português */
  alt: string;
};

export const galeria: FotoGaleria[] = [
  {
    original: "João _ Ensaio Corporativo-25.JPEG",
    arquivo: "/imagens/galeria/01.jpg",
    alt: "Monograma da Clínica Argento em acrílico sobre painel de madeira",
  },
  {
    original: "João - Marca Pessoal-25.JPEG",
    arquivo: "/imagens/galeria/02.jpg",
    alt: "Dr. João Carlos Nascimento e integrantes da equipe sentados no sofá da recepção",
  },
  {
    original: "João _ Ensaio Corporativo-27.JPEG",
    arquivo: "/imagens/galeria/03.jpg",
    alt: "Consultório com cadeira odontológica e prateleiras iluminadas",
  },
  {
    original: "João _ Ensaio Corporativo-39.JPEG",
    arquivo: "/imagens/galeria/04.jpg",
    alt: "Recepção da Clínica Argento, com painel de madeira, balcão de mármore e sofá de couro",
  },
  {
    original: "João - Marca Pessoal-2.JPEG",
    arquivo: "/imagens/galeria/05.jpg",
    alt: "Dr. João Carlos Nascimento sentado em sua sala, de jaleco azul-marinho",
  },
  {
    original: "João _ Ensaio Corporativo-22.JPEG",
    arquivo: "/imagens/galeria/06.jpg",
    alt: "Letreiro “Clínica Argento” em detalhe sobre a madeira da recepção",
  },
  {
    original: "João - Marca Pessoal-28.JPEG",
    arquivo: "/imagens/galeria/07.jpg",
    alt: "Dr. João Carlos Nascimento ao lado de um integrante da equipe na recepção",
  },
  {
    original: "_MG_8788-Editar.JPEG",
    arquivo: "/imagens/galeria/08.jpg",
    alt: "Dr. João Carlos Nascimento e equipe na recepção da clínica",
  },
  {
    original: "João _ Ensaio Corporativo-26.JPEG",
    arquivo: "/imagens/galeria/09.jpg",
    alt: "Mãos digitando em um tablet, com uma xícara de café ao fundo",
  },
  {
    original: "João _ Ensaio Corporativo-15.JPEG",
    arquivo: "/imagens/galeria/10.jpg",
    alt: "Escala de cores dental sobre a bandeja do consultório",
  },
  {
    original: "João - Marca Pessoal-30.JPEG",
    arquivo: "/imagens/galeria/11.jpg",
    alt: "Dr. João Carlos Nascimento e duas integrantes da equipe sorrindo, lado a lado",
  },
  {
    original: "João _ Ensaio Corporativo-12.JPEG",
    arquivo: "/imagens/galeria/12.jpg",
    alt: "Bandeja com instrumentais e potes de aço inox no consultório",
  },
  {
    original: "_MG_8781-Editar.JPEG",
    arquivo: "/imagens/galeria/13.jpg",
    alt: "Dr. João Carlos Nascimento e equipe atrás do balcão da recepção",
  },
  {
    original: "João - Marca Pessoal-27.JPEG",
    arquivo: "/imagens/galeria/14.jpg",
    alt: "Dr. João Carlos Nascimento e integrantes da equipe em um momento descontraído no sofá da recepção",
  },
  {
    original: "João _ Ensaio Corporativo-33.JPEG",
    arquivo: "/imagens/galeria/15.jpg",
    alt: "Consultório com cadeira odontológica e armários de madeira",
  },
  {
    original: "João _ Ensaio Corporativo-3.JPEG",
    arquivo: "/imagens/galeria/16.jpg",
    alt: "Mãos segurando uma radiografia odontológica ao lado de um tablet",
  },
  {
    original: "João - Marca Pessoal-12.JPEG",
    arquivo: "/imagens/galeria/17.jpg",
    alt: "Integrante da equipe sorrindo no sofá da recepção, com um notebook",
  },
  {
    original: "João _ Ensaio Corporativo-41.JPEG",
    arquivo: "/imagens/galeria/18.jpg",
    alt: "Vista da porta de entrada para a recepção da Clínica Argento",
  },
];
