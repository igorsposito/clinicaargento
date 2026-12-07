import { images, site } from "@/config/site";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/Icons";
import { Monogram } from "@/components/brand/Monogram";

const trajectory = [
  { label: "Formação", value: "Cirurgião-dentista, formado em 2022" },
  { label: "Especialização", value: "Especialização em Implantodontia, concluída em 2026" },
  { label: "Atuação", value: "Implantodontista e clínico geral" },
];

export function Doctor() {
  return (
    <section
      id="doutor"
      aria-labelledby="doutor-title"
      className="fundo-argento overflow-hidden py-24 text-white md:py-32"
    >
      {/* Monograma decorativo */}
      <Monogram metal className="pointer-events-none absolute -right-24 -top-16 w-[34rem] opacity-[0.07] md:w-[52rem]" />

      <div className="container-page relative grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Retrato em destaque + foto na mesa como apoio, cada uma com a moldura fantasma
            dourada (filete de 1px deslocado 16px), como na hero */}
        <Reveal className="relative pb-20 pl-12 pr-4 sm:pl-24 lg:col-span-6 lg:pb-24">
          <div className="relative">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border border-ouro/70"
            />
            <Media
              src={images.doctorPortrait}
              alt={`${site.doctor.name} de terno, em pé diante do balcão da recepção com o monograma da clínica ao fundo`}
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 90vw"
              tone="dark"
              className="isolate aspect-[4/5] rounded-2xl"
              imageClassName="object-[68%_30%]"
            />
          </div>
          <div className="absolute bottom-0 left-4 w-[48%]">
            {/* Na foto da mesa a moldura sai para a esquerda e para baixo, para não cruzar o retrato */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-4 translate-y-4 rounded-xl border border-ouro/70"
            />
            <div className="relative rounded-xl ring-[6px] ring-[#04233c]">
              <Media
                src={images.doctorDesk}
                alt={`${site.doctor.name} de jaleco, sentado à mesa em sua sala`}
                sizes="(min-width: 1280px) 280px, (min-width: 1024px) 22vw, 45vw"
                tone="dark"
                className="isolate aspect-[2/3] rounded-xl"
              />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <span aria-hidden className="filete-ouro mb-7 w-14" />
            <h2 id="doutor-title" className="heading-lg text-balance">
              Dr. João Carlos <span className="texto-ouro">Nascimento</span>
            </h2>
            <p className="mt-3 text-lg text-ouro-claro">
              {site.doctor.role} · {site.doctor.title}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 max-w-2xl space-y-5 text-pretty text-lg leading-relaxed text-mist">
              <p>
                Formado em Odontologia em 2022, o Dr. João Carlos Nascimento concluiu em 2026 a
                especialização em Implantodontia. Hoje atua como implantodontista e clínico geral,
                acompanhando cada paciente da primeira avaliação ao planejamento de todas as etapas do
                tratamento.
              </p>
              <p>
                Na Clínica Argento, que fundou e onde é responsável técnico, cada tratamento começa por
                uma conversa sem pressa: entender a queixa, examinar com cuidado e explicar as opções
                com clareza antes de qualquer decisão. É o mesmo cuidado em todos os casos, das lentes
                em porcelana aos implantes.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-10 grid max-w-2xl gap-x-10 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {trajectory.map((t) => (
                <div key={t.label}>
                  <dt className="text-xs uppercase tracking-[var(--tracking-label)] text-ouro">{t.label}</dt>
                  <dd className="mt-2 text-[0.95rem] leading-snug text-white/85">{t.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Registro, com a placa do consultório como detalhe */}
          <Reveal delay={0.22}>
            <div className="mt-10 flex max-w-2xl items-center gap-6 border-t border-white/10 pt-8">
              <Media
                src={images.doctorPlaque}
                alt={`Placa na porta do consultório: ${site.doctor.name}, cirurgião-dentista`}
                sizes="240px"
                tone="dark"
                className="aspect-square w-24 shrink-0 md:w-28"
                imageClassName="origin-[64%_55%] scale-[1.9] object-[64%_55%]"
              />
              <div className="flex flex-col gap-3">
                <p className="text-[0.95rem] font-medium text-white">{site.registries}</p>
                <a
                  href={site.social.doctor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 self-start text-[0.95rem] text-mist transition-colors hover:text-white"
                >
                  <InstagramIcon className="size-5 text-ouro" />
                  {site.social.doctor.handle}
                  <span className="sr-only">(abre o Instagram em nova aba)</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
