import { images, site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";

function whatsappFor(treatment: string) {
  const text = `Olá! Vim pelo site da Clínica Argento e gostaria de saber mais sobre ${treatment}.`;
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

const featured = [
  {
    id: "lentes",
    title: "Lentes em porcelana",
    lead: "Lâminas finas de cerâmica, confeccionadas sob medida e cimentadas sobre a face visível dos dentes.",
    body: "Podem ser indicadas para alterar forma, cor, proporção e pequenos espaços entre os dentes. O planejamento começa pelo estudo do seu sorriso, com fotos e modelos, para definir com você um desenho que respeite o seu rosto. Só a avaliação clínica mostra se as lentes são adequadas ao seu caso e qual preparo cada dente exige.",
    points: ["Estudo do sorriso antes do tratamento", "Peças feitas individualmente", "Acompanhamento após a cimentação"],
    image: images.treatments.veneers,
    alt: "Lentes em porcelana sendo avaliadas no consultório da Clínica Argento",
    whatsapp: "lentes em porcelana",
  },
  {
    id: "implantes",
    title: "Implantes dentários",
    lead: "Uma raiz artificial, geralmente de titânio, instalada no osso, que serve de base para a coroa que substitui o dente perdido.",
    body: "Podem repor um único dente, vários dentes ou servir de apoio para próteses de arcada inteira. A indicação depende da sua saúde geral e da quantidade de osso disponível, avaliadas por exame clínico e tomografia. Com isso, o plano define o número de implantes, as etapas e o tempo de cada fase.",
    points: ["Planejamento com exames de imagem", "Reposição unitária ou múltipla", "Prótese definida junto com o plano cirúrgico"],
    image: images.treatments.implants,
    alt: "Procedimento de implante dentário na Clínica Argento",
    whatsapp: "implantes dentários",
  },
];

const others: { title: string; image: string | null; alt: string; text: string; whatsapp: string }[] = [
  {
    title: "Reabilitação oral",
    image: images.treatments.rehab,
    alt: "Prótese sobre implantes, kit cirúrgico e instrumentais sobre a bandeja do consultório",
    text: "Para quem perdeu dentes ou tem desgastes amplos. Combina implantes, próteses e restaurações em um plano único, com o objetivo de recuperar a mastigação e o equilíbrio do sorriso.",
    whatsapp: "reabilitação oral",
  },
  {
    title: "Clareamento dental",
    image: images.treatments.whitening,
    alt: "Escala de cores dental usada para avaliar o tom dos dentes",
    text: "Feito em consultório ou em casa, com moldeiras individuais e acompanhamento profissional. Antes, avaliamos restaurações e sensibilidade, que influenciam a técnica.",
    whatsapp: "clareamento dental",
  },
  {
    title: "Bruxismo e dores na mandíbula",
    image: null,
    alt: "",
    text: "Ranger ou apertar os dentes pode causar desgaste, dor de cabeça e estalos na articulação. O tratamento pode incluir placa miorrelaxante e orientações de rotina.",
    whatsapp: "tratamento de bruxismo",
  },
];

export function Treatments() {
  return (
    <section id="tratamentos" aria-labelledby="tratamentos-title" className="bg-white py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="tratamentos-title"
            title="Tratamentos"
            intro="Cada plano é definido depois da avaliação. Aqui você encontra o que é cada tratamento e quando ele costuma ser indicado."
          />
        </Reveal>

        {/* Destaques: lentes e implantes, em blocos alternados */}
        <div className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          {featured.map((t, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={t.id}
                id={`tratamento-${t.id}`}
                aria-labelledby={`tratamento-${t.id}-title`}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <Reveal
                  y={24}
                  className={cn("lg:col-span-7", reversed && "lg:order-2")}
                >
                  <Media
                    src={t.image}
                    alt={t.alt}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="aspect-[4/3] lg:aspect-[5/4]"
                    imageClassName="transition-transform duration-[1.2s] ease-[var(--ease-soft)] hover:scale-[1.03]"
                  />
                </Reveal>

                <Reveal delay={0.1} className={cn("lg:col-span-5", reversed && "lg:order-1")}>
                  <h3
                    id={`tratamento-${t.id}-title`}
                    className="heading-lg text-navy-900"
                  >
                    {t.title}
                  </h3>
                  <p className="mt-5 text-lg font-medium leading-relaxed text-navy-800">{t.lead}</p>
                  <p className="mt-4 leading-relaxed text-ink-muted">{t.body}</p>
                  <ul className="mt-7 space-y-3 border-l border-ouro pl-5">
                    {t.points.map((p) => (
                      <li key={p} className="text-[0.95rem] text-navy-900">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={whatsappFor(t.whatsapp)}
                    external
                    variant="outline"
                    className="mt-9"
                    ariaLabel={`Conversar sobre ${t.title.toLowerCase()} pelo WhatsApp`}
                  >
                    Conversar sobre {t.title.toLowerCase()}
                    <ButtonArrow />
                  </ButtonLink>
                </Reveal>
              </article>
            );
          })}
        </div>

        {/* Demais tratamentos: duas colunas com foto (tamanhos diferentes) e uma faixa só com texto */}
        <div className="mt-24 bg-ivory px-6 py-12 md:mt-32 md:px-12 md:py-16">
          <Reveal>
            <h3 className="heading-md max-w-xl text-navy-900">Também cuidamos de</h3>
          </Reveal>

          <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
            {others
              .filter((t) => t.image)
              .map((t, i) => (
                <Reveal
                  as="article"
                  key={t.title}
                  delay={0.08 * i}
                  className={cn("group flex flex-col", i === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-20")}
                >
                  <Media
                    src={t.image!}
                    alt={t.alt}
                    sizes={i === 0 ? "(min-width: 1280px) 600px, (min-width: 768px) 55vw, 100vw" : "(min-width: 1280px) 420px, (min-width: 768px) 38vw, 100vw"}
                    className={i === 0 ? "aspect-[3/2]" : "aspect-[4/5]"}
                    imageClassName="transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.03]"
                  />
                  <h4 className="mt-6 text-xl font-medium text-navy-900">{t.title}</h4>
                  <p className="mt-3 max-w-lg leading-relaxed text-ink-muted">{t.text}</p>
                  <TreatmentLink treatment={t.whatsapp} title={t.title} />
                </Reveal>
              ))}
          </div>

          {others
            .filter((t) => !t.image)
            .map((t) => (
              <Reveal
                as="article"
                key={t.title}
                className="mt-14 grid gap-4 border-t border-navy-900/12 pt-10 md:grid-cols-12 md:gap-10"
              >
                <h4 className="text-xl font-medium text-navy-900 md:col-span-5">{t.title}</h4>
                <div className="md:col-span-7">
                  <p className="max-w-xl leading-relaxed text-ink-muted">{t.text}</p>
                  <TreatmentLink treatment={t.whatsapp} title={t.title} />
                </div>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}

function TreatmentLink({ treatment, title }: { treatment: string; title: string }) {
  return (
    <a
      href={whatsappFor(treatment)}
      target="_blank"
      rel="noopener noreferrer"
      className="group/link mt-5 inline-flex min-h-11 items-center gap-2 self-start text-[0.95rem] font-medium text-navy-900 underline decoration-ouro underline-offset-[6px] hover:decoration-2"
    >
      Tirar dúvidas
      <span className="sr-only"> sobre {title.toLowerCase()} pelo WhatsApp</span>
      <ButtonArrow />
    </a>
  );
}
