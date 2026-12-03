import { images, site } from "@/config/site";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "./Accordion";

const items = [
  {
    q: "Como funciona a primeira avaliação?",
    a: "O Dr. João Carlos conversa sobre o que você deseja, faz o exame clínico e, quando necessário, solicita exames de imagem. Com essas informações, apresenta as alternativas de tratamento e as etapas de cada uma.",
  },
  {
    q: "As lentes em porcelana exigem desgaste dos dentes?",
    a: "Depende do caso. Em algumas situações o preparo é mínimo; em outras, é preciso um ajuste maior para que a lente fique harmoniosa e bem adaptada. Essa definição só é feita após a avaliação e o estudo do sorriso.",
  },
  {
    q: "Qualquer pessoa pode fazer implante?",
    a: "A indicação depende da saúde geral, de hábitos como o tabagismo e da quantidade de osso na região. Em alguns casos, procedimentos complementares são necessários antes. A avaliação com exames de imagem mostra o que se aplica a você.",
  },
  {
    q: "Quanto tempo leva um tratamento?",
    a: "Varia conforme o tratamento e as condições de cada paciente. No plano apresentado após a avaliação, você recebe as etapas previstas e o intervalo estimado entre elas.",
  },
  {
    q: "A clínica atende convênios?",
    a: "[PLACEHOLDER] Política de convênios e reembolso da clínica.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "[PLACEHOLDER] Formas de pagamento aceitas. As condições são apresentadas junto com o plano de tratamento.",
  },
];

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
