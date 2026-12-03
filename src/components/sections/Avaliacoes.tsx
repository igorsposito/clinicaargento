import { avaliacoes } from "@/config/avaliacoes";
import { Reveal } from "@/components/ui/Reveal";
import { AvaliacoesResumo } from "./avaliacoes/AvaliacoesResumo";
import { AvaliacoesCarrossel } from "./avaliacoes/AvaliacoesCarrossel";

/** Avaliações públicas do Google (dados em src/config/avaliacoes.ts). */
export function Avaliacoes() {
  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-title" className="on-light bg-ivory py-24 md:py-32">
      <div className="container-page">
        <AvaliacoesResumo />

        <Reveal delay={0.1} className="mt-14 md:mt-16">
          <AvaliacoesCarrossel items={avaliacoes} />
        </Reveal>

        <p className="mt-6 text-xs leading-relaxed text-ink-muted">
          Avaliações públicas publicadas por pacientes no Google. Trechos reproduzidos sem alteração.
        </p>
      </div>
    </section>
  );
}
