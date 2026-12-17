import type { MetadataRoute } from "next";
import { images, site } from "@/config/site";

/** Página única. As fotos principais entram como sitemap de imagens (Google Imagens). */
export default function sitemap(): MetadataRoute.Sitemap {
  const fotos = [
    images.og,
    images.hero,
    images.doctorPortrait,
    images.clinic.reception1,
    images.clinic.reception2,
    images.clinic.office1,
    images.clinic.office2,
    images.clinic.team,
    images.treatments.veneers,
    images.treatments.implants,
    images.location.entrance,
  ];

  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: fotos.map((f) => `${site.url}${f}`),
    },
  ];
}
