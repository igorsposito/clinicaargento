import { images, site } from "@/config/site";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";

export function Location() {
  const a = site.address;
  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-title"
      className="fundo-argento py-24 text-white md:py-32"
    >
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading id="localizacao-title" surface="dark" title="Como chegar" />
          </Reveal>

          <Reveal delay={0.08}>
            <address className="mt-10 not-italic">
              <p className="text-xl font-medium leading-snug">{a.street}</p>
              <p className="mt-1 text-lg text-white/85">
                {a.complement} – {a.building}
              </p>
              <p className="mt-1 text-lg text-mist">
                {a.neighborhood}, {a.city} – {a.state}, {a.postalCode}
              </p>
            </address>
          </Reveal>

          <Reveal delay={0.14}>
            <dl className="mt-10 space-y-6 border-t border-white/10 pt-8">
              <div>
                <dt className="text-xs uppercase tracking-[var(--tracking-label)] text-ouro">No edifício</dt>
                <dd className="mt-2 leading-relaxed text-mist">
                  Na portaria do {a.building}, informe que vai à Clínica Argento. A clínica fica no
                  6º andar, conjunto 615.
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[var(--tracking-label)] text-ouro">
                  Horário de atendimento
                </dt>
                <dd className="mt-3">
                  <ul className="max-w-sm divide-y divide-white/10">
                    {site.horario.map((h) => (
                      <li key={h.dias} className="flex items-baseline justify-between gap-6 py-2.5 first:pt-0">
                        <span className="text-mist">{h.dias}</span>
                        <span className={h.horas === "Fechado" ? "text-mist" : "font-medium text-white"}>
                          {h.horas}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={site.maps.url} external surface="dark" variant="outline">
                Abrir no Google Maps
                <ButtonArrow />
              </ButtonLink>
              <ButtonLink href={site.maps.waze} external surface="dark" variant="outline">
                Abrir no Waze
                <ButtonArrow />
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Entrada da clínica ao lado do mapa */}
        <Reveal delay={0.1} className="grid gap-3 sm:grid-cols-5 lg:col-span-7">
          <Media
            src={images.location.entrance}
            alt="Porta de entrada da Clínica Argento, conjunto 615, com o letreiro da clínica"
            sizes="(min-width: 1280px) 280px, (min-width: 640px) 38vw, 100vw"
            tone="dark"
            className="aspect-[4/3] sm:col-span-2 sm:aspect-auto sm:h-full sm:min-h-[26rem]"
            imageClassName="object-[30%_30%]"
          />
          <div className="relative aspect-[4/3] overflow-hidden bg-navy-800 sm:col-span-3 sm:aspect-auto sm:min-h-[26rem] lg:min-h-[32rem]">
            <iframe
              title={`Mapa: ${site.name}, ${a.street}, ${a.neighborhood}`}
              src={site.maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
              allowFullScreen
            />
            <span aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ouro/30" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
