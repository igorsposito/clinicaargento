import { images, site } from "@/config/site";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="fundo-argento overflow-hidden py-28 text-white md:py-40">
      {/* Foto da entrada da recepção como fundo, sob overlay azul-marinho */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <Media
          bare
          src={images.cta.background}
          alt=""
          sizes="100vw"
          tone="dark"
          imageClassName="object-[65%_50%]"
        />
        {/* Degradê da marca sobre a foto (a granulação do .fundo-argento fica por cima) */}
        <div className="degrade-argento absolute inset-0 opacity-[0.86]" />
      </div>

      <div className="container-page relative text-center">
        <Reveal>
          <span aria-hidden className="filete-ouro mx-auto mb-8 w-14" />
          <h2 id="cta-title" className="heading-xl mx-auto max-w-4xl text-balance">
            O primeiro passo é uma <span className="accent texto-ouro">conversa</span>.
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-mist">
            Agende sua avaliação com o {site.doctor.name}. A equipe responde pelo WhatsApp e combina
            com você um horário.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-11 flex flex-col items-center gap-5">
            <ButtonLink href={site.whatsapp.url} external surface="dark">
              Agendar avaliação
              <ButtonArrow />
            </ButtonLink>
            <a
              href={site.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-mist transition-colors hover:text-white"
            >
              WhatsApp {site.whatsapp.display}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
