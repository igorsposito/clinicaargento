import { site } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { JsonLd } from "@/components/JsonLd";
import { Carregamento } from "@/components/brand/Carregamento";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Doctor } from "@/components/sections/Doctor";
import { GaleriaMarquee } from "@/components/sections/GaleriaMarquee";
import { Treatments } from "@/components/sections/Treatments";
import { Parceiros } from "@/components/sections/Parceiros";
import { Avaliacoes } from "@/components/sections/Avaliacoes";
import { Education } from "@/components/sections/Education";
import { Location } from "@/components/sections/Location";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Carregamento />
      <Header
        overDark={site.heroTema === "azul"}
        logo={<Logo layout="horizontal" label={null} className="h-11 lg:h-[3.25rem]" />}
      />
      <main id="conteudo">
        <Hero />
        <About />
        <Doctor />
        <GaleriaMarquee />
        <Treatments />
        <Parceiros />
        <Avaliacoes />
        <Education />
        <Location />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
