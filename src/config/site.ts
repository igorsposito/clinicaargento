/**
 * Dados centrais da Clínica Argento.
 * Tudo que aparece em mais de um lugar do site (contato, endereço, registros,
 * redes, SEO) vem daqui. Altere neste arquivo e o site inteiro é atualizado.
 */

const whatsappNumber = "5511977849449";
const whatsappMessage =
  "Olá! Vim pelo site da Clínica Argento e gostaria de agendar uma avaliação.";

const address = {
  street: "Av. Giovanni Gronchi, 6195",
  complement: "6º andar, conj. 615",
  building: "Ed. Giovanni Gronchi Offices Center",
  neighborhood: "Vila Andrade",
  city: "São Paulo",
  state: "SP",
  postalCode: "05724-003",
  country: "BR",
};

const addressOneLine = `${address.street}, ${address.complement} – ${address.building} – ${address.neighborhood}, ${address.city} – ${address.state}, ${address.postalCode}`;

const mapsQuery = encodeURIComponent(
  `${address.street}, ${address.neighborhood}, ${address.city} - ${address.state}, ${address.postalCode}`,
);

export const site = {
  /**
   * Tema da hero (mesma composição nos dois): "azul" (fundo da marca, header transparente
   * por cima) ou "claro" (fundo branco/off-white).
   */
  heroTema: "azul" as "azul" | "claro",

  name: "Clínica Argento",
  fullName: "Clínica Argento | Implantes e Lentes em Porcelana",
  tagline: "Levando saúde, autoestima e qualidade de vida",
  description:
    "Clínica odontológica em São Paulo, na Vila Andrade, dedicada a implantes dentários e lentes em porcelana. Responsável técnico: Dr. João Carlos Nascimento – CROSP 155.686.",

  /** Domínio oficial (o domínio sem www redireciona para cá). Usado em SEO, Open Graph, sitemap e JSON-LD. */
  url: "https://www.argentoclinica.com.br",

  /** Textos de busca: title até 60 caracteres e description até 155 (o Google corta o resto). */
  seo: {
    title: "Clínica Argento | Implantes e Lentes em Porcelana em SP",
    description:
      "Dentista na Vila Andrade, em São Paulo: implantes dentários, lentes em porcelana, reabilitação oral e clareamento. Agende sua avaliação.",
  },

  /** Coordenadas do nº 6195 da Av. Giovanni Gronchi (OpenStreetMap). Usadas no JSON-LD. */
  geo: { latitude: -23.63389, longitude: -46.73687 },

  doctor: {
    name: "Dr. João Carlos Nascimento",
    shortName: "Dr. João Carlos",
    role: "Cirurgião-dentista",
    title: "Fundador e responsável técnico",
    cro: "CROSP 155.686",
  },

  clinicRegistry: "CRO 038985",

  /** Linha de registros exibida exatamente assim no rodapé e na seção do doutor. */
  registries: "Dr. João Carlos – CROSP 155.686 | Clínica – CRO 038985",

  whatsapp: {
    number: whatsappNumber,
    display: "(11) 97784-9449",
    message: whatsappMessage,
    url: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  },

  phoneE164: "+5511977849449",

  address,
  addressOneLine,

  maps: {
    /** Link para abrir o endereço no Google Maps. */
    url: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
    /** URL do iframe incorporado (não exige chave de API). */
    embed: `https://www.google.com/maps?q=${mapsQuery}&output=embed&hl=pt-BR`,
    waze: `https://waze.com/ul?q=${mapsQuery}&navigate=yes`,
  },

  social: {
    clinic: {
      handle: "@clinica.argento",
      url: "https://www.instagram.com/clinica.argento/",
    },
    doctor: {
      handle: "@drjoaocarlosargento",
      url: "https://www.instagram.com/drjoaocarlosargento/",
    },
  },

  /** Horário de atendimento (seção Localização, rodapé e JSON-LD). */
  horario: [
    { dias: "Segunda a sexta", horas: "9h às 20h" },
    { dias: "Sábado", horas: "9h às 13h" },
    { dias: "Domingo", horas: "Fechado" },
  ],


  nav: [
    { label: "A clínica", href: "#clinica" },
    { label: "O doutor", href: "#doutor" },
    { label: "Tratamentos", href: "#tratamentos" },
    { label: "Parceiros", href: "#parceiros" },
    { label: "Localização", href: "#localizacao" },
    { label: "Dúvidas", href: "#duvidas" },
  ],

  /** Crédito no rodapé: "Desenvolvido por" + logo da Ágave Lab com link. */
  credit: {
    name: "Ágave Lab",
    url: "https://agavelab.com.br",
    logo: { src: "/imagens/logo/logo-agave.png", width: 491, height: 126 },
  },
} as const;

/**
 * Caminhos das imagens em /public. As versões web são geradas a partir dos originais
 * com `npm run imagens` (scripts/otimizar-imagens.mjs). A logo é vetorial: ver
 * src/components/brand (gerada com `npm run logo`).
 */
export const images = {
  hero: "/imagens/hero/dr-joao-carlos-hero.jpg",
  doctorPortrait: "/imagens/doutor/dr-joao-carlos-retrato.jpg",
  doctorDesk: "/imagens/doutor/dr-joao-carlos-mesa.jpg",
  doctorPlaque: "/imagens/doutor/placa-consultorio.jpg",
  clinic: {
    reception1: "/imagens/clinica/recepcao-01.jpg",
    reception2: "/imagens/clinica/recepcao-02.jpg",
    office1: "/imagens/clinica/consultorio-01.jpg",
    office2: "/imagens/clinica/consultorio-02.jpg",
    team: "/imagens/clinica/equipe.jpg",
    brandDetail: "/imagens/clinica/detalhe-marca.jpg",
  },
  treatments: {
    veneers: "/imagens/tratamentos/lentes.jpg",
    implants: "/imagens/tratamentos/implantes.jpg",
    rehab: "/imagens/tratamentos/reabilitacao.jpg",
    whitening: "/imagens/tratamentos/clareamento.jpg",
  },
  location: {
    entrance: "/imagens/localizacao/entrada.jpg",
  },
  faq: "/imagens/faq/dr-joao-carlos.jpg",
  education: {
    missingTooth: "/imagens/conteudo/dente-perdido.jpg",
    whitening: "/imagens/conteudo/clareamento.jpg",
    checkup: "/imagens/conteudo/consulta.jpg",
  },
  cta: {
    background: "/imagens/cta/recepcao-entrada.jpg",
  },
  og: "/imagens/og/og-image.jpg",
} as const;
