import { images, site } from "@/config/site";
import { perguntasPublicadas } from "@/config/faq";
import { googleCid } from "@/config/avaliacoes";

/**
 * Dados estruturados (schema.org) num único @graph:
 * WebSite + WebPage + Dentist (clínica, com NAP, geo, horário e serviços) + Person (responsável
 * técnico) + FAQPage.
 *
 * Avaliações ficam de fora de propósito: o Google não aceita Review/AggregateRating que o próprio
 * negócio publica sobre si mesmo (self-serving) em LocalBusiness. As estrelas aparecem pela
 * ficha do Google Business Profile.
 */
export function JsonLd() {
  const url = site.url;
  const id = (frag: string) => `${url}/#${frag}`;
  const abs = (path: string) => `${url}${path}`;
  const a = site.address;

  const servicos = [
    {
      name: "Lentes em porcelana",
      description:
        "Lâminas finas de cerâmica, confeccionadas sob medida e cimentadas sobre a face visível dos dentes.",
      anchor: "#tratamento-lentes",
    },
    {
      name: "Implantes dentários",
      description:
        "Raiz artificial instalada no osso, que serve de base para a coroa que substitui o dente perdido.",
      anchor: "#tratamento-implantes",
    },
    {
      name: "Reabilitação oral",
      description: "Plano que combina implantes, próteses e restaurações para recuperar a mastigação e o sorriso.",
      anchor: "#tratamentos",
    },
    {
      name: "Clareamento dental",
      description: "Clareamento em consultório ou caseiro, com moldeiras individuais e acompanhamento profissional.",
      anchor: "#tratamentos",
    },
    {
      name: "Tratamento de bruxismo e dores na mandíbula",
      description: "Avaliação do ranger e apertar dos dentes, com placa miorrelaxante e orientações de rotina.",
      anchor: "#tratamentos",
    },
  ];

  const graph = [
    {
      "@type": "WebSite",
      "@id": id("website"),
      url,
      name: site.name,
      inLanguage: "pt-BR",
      publisher: { "@id": id("clinica") },
    },
    {
      "@type": "WebPage",
      "@id": id("webpage"),
      url,
      name: site.seo.title,
      description: site.seo.description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": id("website") },
      about: { "@id": id("clinica") },
      primaryImageOfPage: { "@id": id("imagem-principal") },
    },
    {
      "@type": "ImageObject",
      "@id": id("imagem-principal"),
      url: abs(images.og),
      width: 1200,
      height: 630,
      caption: "Página inicial da Clínica Argento: implantes e lentes em porcelana, planejados em cada detalhe",
    },
    {
      "@type": "Dentist",
      "@id": id("clinica"),
      name: site.name,
      alternateName: site.fullName,
      slogan: site.tagline,
      description: site.description,
      url,
      logo: abs("/icons/icon-512.png"),
      image: [
        abs(images.og),
        abs(images.clinic.reception1),
        abs(images.clinic.office1),
        abs(images.doctorPortrait),
      ],
      telephone: site.phoneE164,
      identifier: { "@type": "PropertyValue", propertyID: "CRO", value: site.clinicRegistry },
      address: {
        "@type": "PostalAddress",
        streetAddress: `${a.street}, ${a.complement} – ${a.building}`,
        addressLocality: a.city,
        addressRegion: a.state,
        postalCode: a.postalCode,
        addressCountry: a.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
      hasMap: `https://www.google.com/maps?cid=${googleCid}`,
      areaServed: [
        { "@type": "Place", name: `${a.neighborhood}, ${a.city} – ${a.state}` },
        { "@type": "City", name: a.city },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "20:00",
        },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.phoneE164,
        url: site.whatsapp.url,
        availableLanguage: "pt-BR",
      },
      sameAs: [site.social.clinic.url, site.social.doctor.url, `https://www.google.com/maps?cid=${googleCid}`],
      medicalSpecialty: "Dentistry",
      knowsAbout: servicos.map((s) => s.name),
      availableService: servicos.map((s) => ({
        "@type": "MedicalProcedure",
        name: s.name,
        description: s.description,
        url: `${url}/${s.anchor}`,
      })),
      founder: { "@id": id("dr-joao-carlos") },
      employee: { "@id": id("dr-joao-carlos") },
    },
    {
      "@type": "Person",
      "@id": id("dr-joao-carlos"),
      name: site.doctor.name,
      jobTitle: `${site.doctor.role} – ${site.doctor.title}`,
      image: abs(images.doctorPortrait),
      url: `${url}/#doutor`,
      worksFor: { "@id": id("clinica") },
      knowsAbout: ["Implantodontia", "Implantes dentários", "Lentes em porcelana", "Clínica geral"],
      identifier: { "@type": "PropertyValue", propertyID: "CROSP", value: site.doctor.cro },
      sameAs: [site.social.doctor.url],
    },
    ...(perguntasPublicadas.length
      ? [
          {
            "@type": "FAQPage",
            "@id": id("perguntas-frequentes"),
            isPartOf: { "@id": id("webpage") },
            inLanguage: "pt-BR",
            mainEntity: perguntasPublicadas.map((p) => ({
              "@type": "Question",
              name: p.q,
              acceptedAnswer: { "@type": "Answer", text: p.a },
            })),
          },
        ]
      : []),
  ];

  const data = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
