import Image from "next/image";
import { galeria } from "@/config/galeria";
import { jpegSize } from "@/lib/image-size";

/** Alturas da faixa (px). Mantenha em sincronia com as classes h-[...] abaixo. */
const ALTURA = { mobile: 260, tablet: 340, desktop: 420 };

function sizesPara(ratio: number) {
  const w = (h: number) => `${Math.ceil(h * ratio)}px`;
  return `(min-width: 1024px) ${w(ALTURA.desktop)}, (min-width: 768px) ${w(ALTURA.tablet)}, ${w(ALTURA.mobile)}`;
}

/**
 * Galeria contínua só com fotos, de ponta a ponta da tela.
 * A lista é duplicada e animada em CSS (translateX 0 → -50%) para um loop sem emenda.
 * Com prefers-reduced-motion, a animação para e a faixa vira rolagem horizontal.
 */
export function GaleriaMarquee() {
  const fotos = galeria
    .map((f) => ({ ...f, size: jpegSize(f.arquivo) }))
    .filter((f): f is typeof f & { size: { width: number; height: number } } => f.size !== null);

  if (fotos.length === 0) return null;

  const lista = (copia: boolean) =>
    fotos.map((f) => (
      <Image
        key={`${copia ? "b" : "a"}-${f.arquivo}`}
        src={f.arquivo}
        alt={copia ? "" : f.alt}
        width={f.size.width}
        height={f.size.height}
        sizes={sizesPara(f.size.width / f.size.height)}
        loading="lazy"
        draggable={false}
        className="block h-full w-auto max-w-none shrink-0 select-none"
      />
    ));

  return (
    <section aria-label="Fotos da Clínica Argento" className="marquee w-full overflow-hidden bg-navy-950">
      <div className="marquee-track flex h-[260px] w-max md:h-[340px] lg:h-[420px]">
        <div className="flex h-full shrink-0">{lista(false)}</div>
        <div className="marquee-copia flex h-full shrink-0" aria-hidden="true">
          {lista(true)}
        </div>
      </div>
    </section>
  );
}
