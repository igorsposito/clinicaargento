import { images } from "@/config/site";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    title: "Tempo para ouvir",
    text: "A primeira conversa é sobre você: o que incomoda, o que espera do tratamento e o que é possível no seu caso.",
  },
  {
    title: "Planejamento antes de tudo",
    text: "Exames, estudo do sorriso e etapas definidas com clareza, para que você saiba o que acontece em cada consulta.",
  },
  {
    title: "Uma estrutura pensada para o conforto",
    text: "Recepção reservada e consultórios preparados para procedimentos de reabilitação e estética.",
  },
];

export function About() {
  return (
    <section id="clinica" aria-labelledby="clinica-title" className="bg-ivory py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="clinica-title"
              title={
                <>
                  A experiência <span className="accent">Argento</span>
                </>
              }
              intro="Um consultório no 6º andar do Giovanni Gronchi Offices Center, na Vila Andrade, pensado para que cada etapa do tratamento aconteça com calma, privacidade e atenção aos detalhes."
            />
          </Reveal>

          <ul className="grid gap-8 sm:grid-cols-3 lg:col-span-7 lg:gap-10 lg:pt-14">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.08 * i} className="border-t border-ouro/60 pt-5">
                <h3 className="text-[1.05rem] font-medium text-navy-900">{p.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Composição assimétrica: recepção, consultórios, detalhe da marca e equipe */}
        <div className="mt-16 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:gap-5">
          {/* Linha 1: recepção ampla + recepção vertical */}
          <Reveal className="col-span-2 md:col-span-8">
            <Media
              src={images.clinic.reception1}
              alt="Recepção da Clínica Argento, com o monograma da marca no painel de madeira, balcão de mármore e sofá de couro"
              sizes="(min-width: 1280px) 816px, (min-width: 768px) 66vw, 100vw"
              className="aspect-[3/2]"
            />
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-4">
            <Media
              src={images.clinic.reception2}
              alt="Vista da recepção a partir da entrada, com iluminação em tons quentes"
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 50vw"
              className="aspect-[3/4] md:aspect-auto md:h-full"
            />
          </Reveal>

          {/* Linha 2: consultório vertical à esquerda; à direita, consultório amplo sobre faixa do letreiro */}
          <Reveal delay={0.04} className="md:col-span-4 md:row-span-2">
            <Media
              src={images.clinic.office2}
              alt="Consultório com cadeira odontológica e armários de madeira"
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 50vw"
              className="aspect-[3/4] md:aspect-auto md:h-full"
            />
          </Reveal>
          <Reveal delay={0.1} className="col-span-2 md:col-span-8">
            <Media
              src={images.clinic.office1}
              alt="Consultório da Clínica Argento, com cadeira odontológica e prateleiras de madeira"
              sizes="(min-width: 1280px) 816px, (min-width: 768px) 66vw, 100vw"
              className="aspect-[3/2] md:aspect-[16/9]"
            />
          </Reveal>
          <Reveal delay={0.14} className="col-span-2 md:col-span-8">
            <Media
              src={images.clinic.brandDetail}
              alt="Letreiro “Clínica Argento” em detalhe sobre painel de madeira"
              sizes="(min-width: 1280px) 816px, (min-width: 768px) 66vw, 100vw"
              className="aspect-[5/2] md:aspect-[3/1]"
              imageClassName="object-[50%_62%]"
            />
          </Reveal>
        </div>

        {/* Equipe */}
        <div className="mt-16 grid items-center gap-10 md:mt-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Media
              src={images.clinic.team}
              alt="Dr. João Carlos Nascimento com integrantes da equipe na recepção da Clínica Argento"
              sizes="(min-width: 1280px) 700px, (min-width: 1024px) 58vw, 100vw"
              className="aspect-[6/5]"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <span aria-hidden className="filete-ouro mb-7 w-14" />
            <h3 className="heading-md text-navy-900">Uma equipe em cada etapa</h3>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Do agendamento ao acompanhamento depois do tratamento, a equipe trabalha ao lado do
              Dr. João Carlos para que você seja recebido com atenção e saiba sempre qual é o
              próximo passo.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
