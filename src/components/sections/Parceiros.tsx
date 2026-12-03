import { parceiros, whatsappDisponibilidade } from "@/config/parceiros";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** Dentistas parceiros que atendem na clínica em datas específicas (dados em src/config/parceiros.ts). */
export function Parceiros() {
  return (
    <section id="parceiros" aria-labelledby="parceiros-title" className="fundo-argento py-24 text-white md:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="parceiros-title"
            surface="dark"
            title="Especialistas parceiros"
            intro="Além do Dr. João Carlos, a clínica recebe dentistas de outras especialidades, que atendem em datas específicas."
          />
        </Reveal>

        <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {parceiros.map((p, i) => (
            <Reveal as="li" key={p.foto} delay={0.06 * i} className="flex flex-col">
              <Media
                src={p.foto}
                alt={p.alt}
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                tone="dark"
                className="isolate aspect-[4/5] rounded-2xl"
              />

              <div className="mt-6 flex flex-1 flex-col">
                <h3 className="text-xl font-medium leading-snug text-white">{p.nome}</h3>
                <p className="mt-1.5 text-[0.95rem] text-ouro">{p.especialidade}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-mist">{p.cro}</p>

                <p className="mt-4 text-[0.95rem] leading-relaxed text-white/80">{p.atendimentos}</p>

                <div className="mt-auto pt-6">
                  <span aria-hidden className="mb-5 block h-px w-full bg-white/10" />
                  <p className="text-sm leading-relaxed text-mist">
                    Atendimento em datas específicas. Consulte a agenda pelo WhatsApp.
                  </p>
                  <ButtonLink
                    href={whatsappDisponibilidade(p.nome)}
                    external
                    variant="outline"
                    surface="dark"
                    className="mt-4 w-full"
                    ariaLabel={`Consultar disponibilidade de ${p.nome} pelo WhatsApp (abre em nova aba)`}
                  >
                    <WhatsAppIcon className="size-[1.1rem] text-ouro" />
                    Consultar disponibilidade
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
