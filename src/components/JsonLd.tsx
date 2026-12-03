import { images, site } from "@/config/site";

/** Dados estruturados (schema.org/Dentist) com endereço, contato e registros. */
export function JsonLd() {
  const image = `${site.url}${images.og}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${site.url}/#clinica`,
    name: site.name,
    alternateName: site.fullName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    image,
    telephone: site.phoneE164,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CRO",
      value: site.clinicRegistry,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.complement} – ${site.address.building}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.maps.url,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    sameAs: [site.social.clinic.url, site.social.doctor.url],
    medicalSpecialty: "Dentistry",
    availableService: [
      "Lentes em porcelana",
      "Implantes dentários",
      "Reabilitação oral",
      "Clareamento dental",
      "Tratamento de bruxismo e dores na mandíbula",
    ].map((name) => ({ "@type": "MedicalProcedure", name })),
    founder: { "@id": `${site.url}/#dr-joao-carlos` },
    employee: {
      "@type": "Person",
      "@id": `${site.url}/#dr-joao-carlos`,
      name: site.doctor.name,
      jobTitle: `${site.doctor.role} – ${site.doctor.title}`,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "CROSP",
        value: site.doctor.cro,
      },
      sameAs: [site.social.doctor.url],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
