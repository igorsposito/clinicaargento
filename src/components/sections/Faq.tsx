import { images, site } from "@/config/site";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "./Accordion";

import { perguntas as items } from "@/config/faq";

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="bg-white py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="duvidas-title"
            title="Perguntas frequentes"
            intro="Se a sua dúvida não estiver aqui, fale com a equipe pelo WhatsApp."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Foto fixa ao lado do accordion no desktop; acima dele no mobile */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <Media
              src={images.faq}
              alt={`${site.doctor.name} sorrindo, de jaleco azul-marinho, no consultório`}
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5]"
              imageClassName="object-[50%_28%]"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion items={items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
