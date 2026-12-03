import { images } from "@/config/site";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const articles = [
  {
    title: "O que acontece se eu não substituir um dente perdido?",
    image: images.education.missingTooth,
    alt: "Prótese dentária e componentes de implante sobre a bandeja do consultório",
    position: "object-[50%_78%]",
    text: "Com o espaço vazio, os dentes vizinhos tendem a se inclinar e o dente oposto pode se deslocar. Ao longo do tempo, o osso da região perde volume e a mastigação passa a sobrecarregar outros dentes. Quanto antes a perda é avaliada, mais alternativas costumam estar disponíveis.",
  },
  {
    title: "Clareamento caseiro funciona?",
    image: images.education.whitening,
    alt: "Escala de cores dental em preto e branco, usada para avaliar o tom dos dentes",
    text: "O clareamento feito em casa com moldeiras individuais e gel prescrito pelo dentista é uma técnica reconhecida. Já produtos usados sem orientação podem causar sensibilidade e irritar a gengiva. Restaurações e lentes não mudam de cor, por isso a avaliação vem antes.",
  },
  {
    title: "Sinais de que é hora de ir ao dentista",
    image: images.education.checkup,
    alt: "Consultório da Clínica Argento com a cadeira odontológica pronta para o atendimento",
    text: "Sangramento ao escovar, sensibilidade que não passa, dor ao mastigar, estalos ou dor na mandíbula, dentes desgastados e mau hálito persistente merecem atenção. Mesmo sem sintomas, revisões periódicas ajudam a identificar problemas no início.",
  },
];

export function Education() {
  return (
    <section aria-labelledby="conteudo-title" className="bg-white py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="conteudo-title"
            title="Para entender melhor"
            intro="Respostas curtas para dúvidas que aparecem com frequência no consultório."
          />
        </Reveal>

        <ul className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.title} delay={0.08 * i} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden border border-navy-900/10 bg-white transition-[border-color,box-shadow,transform] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:border-ouro/70 hover:shadow-[0_28px_50px_-36px_rgba(11,31,58,0.45)]">
                <Media
                  src={a.image}
                  alt={a.alt}
                  sizes="(min-width: 1280px) 384px, (min-width: 768px) 31vw, 100vw"
                  className="aspect-[16/9]"
                  imageClassName={`${"position" in a ? a.position : ""} transition-transform duration-[1.2s] ease-[var(--ease-soft)] group-hover:scale-[1.04]`}
                />
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <span aria-hidden className="filete-ouro mb-6 w-10 transition-[width] duration-500 group-hover:w-16" />
                  <h3 className="text-xl font-medium leading-snug text-navy-900">{a.title}</h3>
                  <p className="mt-4 leading-relaxed text-ink-muted">{a.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
