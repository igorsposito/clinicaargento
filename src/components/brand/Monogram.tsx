import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { logoBoxes } from "./logo-paths";

/**
 * Monograma caligráfico "A" da marca, para detalhes discretos.
 * Decorativo (aria-hidden). Usa currentColor; com `metal`, o dourado metálico.
 */
export function Monogram({ className, metal = false }: { className?: string; metal?: boolean }) {
  const style = metal ? ({ "--mono-fill": "url(#argento-ouro-metal)" } as CSSProperties) : undefined;
  return (
    <svg
      viewBox={logoBoxes.mono.viewBox}
      aria-hidden
      focusable="false"
      className={cn("block h-auto", className)}
      style={style}
    >
      <use href="#argento-mono" />
    </svg>
  );
}
