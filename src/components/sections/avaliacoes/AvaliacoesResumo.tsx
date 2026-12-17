import { googleLinks, googleResumo } from "@/config/avaliacoes";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { GoogleG, Stars } from "@/components/ui/GoogleIcons";

/** Título da seção + bloco de nota, estrelas e botões do Google. Compartilhado pelos dois modelos. */
export function AvaliacoesResumo() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
      <Reveal className="lg:col-span-6">
        <SectionHeading
          id="avaliacoes-title"
          title="Avaliações no Google"
          intro="O que pacientes da Clínica Argento escreveram sobre o atendimento."
        />
      </Reveal>

      <Reveal delay={0.08} className="lg:col-span-6 lg:flex lg:justify-end">
        <div className="rounded-lg border border-[#DFE2E7] bg-white p-5 sm:p-7 md:p-8 lg:w-full lg:max-w-[34rem]">
          <div className="flex items-center gap-4 sm:gap-5">
            <GoogleG className="size-11 shrink-0" />
            <div className="flex items-end gap-4">
              <p className="text-[3.25rem] font-medium leading-none tracking-tight text-navy-900">
                {googleResumo.nota}
                <span className="sr-only"> de 5</span>
              </p>
              <div className="pb-1">
                <Stars value={5} starClassName="size-5" />
                <p className="mt-1 text-sm text-ink-muted">{googleResumo.total} avaliações</p>
              </div>
            </div>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink
              href={googleLinks.ver}
              external
              variant="outline"
              className="border-navy-900/60 px-5 sm:flex-1"
              ariaLabel="Ver avaliações da Clínica Argento no Google (abre em nova aba)"
            >
              Ver avaliações no Google
            </ButtonLink>
            <ButtonLink
              href={googleLinks.avaliar}
              external
              className="px-5 sm:flex-1"
              ariaLabel="Avaliar a Clínica Argento no Google (abre em nova aba)"
            >
              Avaliar no Google
              <ButtonArrow />
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
