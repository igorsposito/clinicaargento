import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { images, site } from "@/config/site";
import { Providers } from "@/components/ui/Providers";
import { BrandSprite } from "@/components/brand/BrandSprite";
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
  const ogImage = images.og;
  const title = `${site.name} | Implantes e Lentes em Porcelana em São Paulo`;

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.doctor.name }],
    keywords: [
      "implante dentário",
      "lentes em porcelana",
      "lentes de contato dental",
      "reabilitação oral",
      "clareamento dental",
      "bruxismo",
      "dentista Vila Andrade",
      "dentista Morumbi",
      "dentista São Paulo",
      "Clínica Argento",
      "Dr. João Carlos Nascimento",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: "/",
      siteName: site.name,
      title,
      description: site.description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: site.fullName }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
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
        <Analytics />
      </body>
    </html>
  );
}
