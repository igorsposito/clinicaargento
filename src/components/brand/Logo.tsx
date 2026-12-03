import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { logoBoxes } from "./logo-paths";

type Props = {
  /**
   * "stacked": composição original (monograma sobre "CLÍNICA ARGENTO").
   * "horizontal": monograma ao lado do texto, para o header.
   */
  layout?: "stacked" | "horizontal";
  className?: string;
  /** Texto acessível. Passe null quando a logo estiver dentro de um link já rotulado. */
  label?: string | null;
};

const { mono, word, full, placement } = logoBoxes;

// Composição horizontal: texto em ~50% da altura do monograma, centralizado na vertical
const H_SCALE = (mono.height * 0.62) / word.height;
const H_GAP = 56;
const hWord = { w: word.width * H_SCALE, h: word.height * H_SCALE };
const horizontal = {
  width: Math.round(mono.width + H_GAP + hWord.w),
  height: Math.round(mono.height),
  word: { x: mono.width + H_GAP, y: (mono.height - hWord.h) / 2 + mono.height * 0.04 },
};

/**
 * Logo vetorial da Clínica Argento (convertida de VETOR.pdf).
 * Usa currentColor: defina a cor com classes de texto (ex.: text-navy-900, text-white).
 * Requer <BrandSprite /> na página (já incluído no layout).
 */
export function Logo({ layout = "stacked", className, label = site.name }: Props) {
  const a11y = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  if (layout === "horizontal") {
    return (
      <svg
        viewBox={`0 0 ${horizontal.width} ${horizontal.height}`}
        className={cn("block h-11 w-auto", className)}
        {...a11y}
      >
        <use href="#argento-mono" x={0} y={0} width={mono.width} height={mono.height} />
        <use
          href="#argento-word"
          x={horizontal.word.x}
          y={horizontal.word.y}
          width={hWord.w}
          height={hWord.h}
        />
      </svg>
    );
  }

  return (
    <svg viewBox={full.viewBox} className={cn("block h-24 w-auto", className)} {...a11y}>
      <use
        href="#argento-mono"
        x={placement.mono.x}
        y={placement.mono.y}
        width={mono.width}
        height={mono.height}
      />
      <use
        href="#argento-word"
        x={placement.word.x}
        y={placement.word.y}
        width={word.width}
        height={word.height}
      />
    </svg>
  );
}
