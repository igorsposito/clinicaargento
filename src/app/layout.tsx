import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { images, site } from "@/config/site";
import { Providers } from "@/components/ui/Providers";
import { BrandSprite } from "@/components/brand/BrandSprite";
import { Rastreamento } from "@/components/analytics/Rastreamento";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic", "normal"],
  variable: "--font-cormorant",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = site.seo;
  const ogImage = {
    url: images.og,
    width: 1200,
    height: 630,
    alt: `Clínica Argento: implantes e lentes em porcelana, planejados em cada detalhe. Foto do ${site.doctor.name} no consultório`,
    type: "image/jpeg",
  };

  // Verificações opcionais (variáveis de ambiente na Vercel). O ideal é verificar o Search Console
  // pelo DNS (domínio inteiro); a meta tag é a alternativa.
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description,
    applicationName: site.name,
    authors: [{ name: site.doctor.name, url: site.social.doctor.url }],
    creator: site.credit.name,
    publisher: site.name,
    category: "health",
    keywords: [
      "dentista Vila Andrade",
      "dentista zona sul São Paulo",
      "dentista Morumbi",
      "implante dentário São Paulo",
      "implantes dentários Vila Andrade",
      "lentes em porcelana",
      "lentes de contato dental",
      "facetas de porcelana",
      "reabilitação oral",
      "clareamento dental",
      "bruxismo",
      "Clínica Argento",
      site.doctor.name,
    ],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: "/",
      siteName: site.name,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      ...(google ? { google } : {}),
      ...(bing ? { other: { "msvalidate.01": bing } } : {}),
    },
    other: {
      // SEO local (lido por buscadores regionais e alguns agregadores)
      "geo.region": "BR-SP",
      "geo.placename": `${site.address.neighborhood}, ${site.address.city}`,
      "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
      ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${cormorant.variable}`}>
      <body>
        <BrandSprite />
        <Providers>{children}</Providers>
        <Rastreamento />
      </body>
    </html>
  );
}
